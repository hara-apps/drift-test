(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Hf="modulepreload",Vf=function(n,e){return new URL(n,e).href},Oc={},Hr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=o(t.map(d=>{if(d=Vf(d,i),d in Oc)return;Oc[d]=!0;const h=d.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(i)for(let u=a.length-1;u>=0;u--){const _=a[u];if(_.href===d&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Hf,h||(p.as="script"),p.crossOrigin="",p.href=d,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((u,_)=>{p.addEventListener("load",u),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};const yc="187",Wf=0,Bc=1,Xf=2,Kr=1,qf=2,Vr=3,Fs=0,Wn=1,ts=2,fr=0,Jr=1,Gc=2,Hc=3,Vc=4,$f=5,lr=100,Yf=101,Kf=102,Jf=103,jf=104,Zf=200,Qf=201,eh=202,th=203,Dd=204,zd=205,nh=206,ih=207,sh=208,rh=209,oh=210,ah=211,lh=212,ch=213,uh=214,bl=0,yl=1,Ml=2,to=3,wl=4,Sl=5,El=6,Tl=7,Mc=0,dh=1,fh=2,Hi=0,Nd=1,Ud=2,Fd=3,Od=4,Bd=5,Gd=6,Hd=7,Vd=300,mr=301,no=302,Ea=303,Ta=304,gr=1e3,ss=1001,Al=1002,Cn=1003,hh=1004,uo=1005,Yn=1006,Aa=1007,rs=1008,$n=1009,Wd=1010,Xd=1011,io=1012,wc=1013,Ai=1014,ni=1015,Ri=1016,Sc=1017,Ec=1018,xr=1020,qd=35902,$d=35899,Yd=1021,Kd=1022,ii=1023,ys=1026,_s=1027,Tc=1028,va=1029,Os=1030,Ac=1031,Rc=1033,$o=33776,Yo=33777,Ko=33778,Jo=33779,Rl=35840,Cl=35841,Pl=35842,kl=35843,Ll=36196,Il=37492,Dl=37496,zl=37488,Nl=37489,aa=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,Gl=37811,Hl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,$l=37817,Yl=37818,Kl=37819,Jl=37820,jl=37821,Zl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,la=36285,ic=36286,ph=3200,ca=0,mh=1,yi="",Nn="srgb",ua="srgb-linear",da="linear",Qt="srgb",Ra=7680,gh=519,xh=512,vh=513,_h=514,Jd=515,bh=516,yh=517,jd=518,Zd=519,Mh=35044,Wc="300 es",Si=2e3,so=2001;function wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sh(){const n=fa("canvas");return n.style.display="block",n}const Xc={};function qc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Qd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function At(...n){n=Qd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Kt(...n){n=Qd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jo(...n){const e=n.join(" ");e in Xc||(Xc[e]=!0,At(...n))}function Eh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Th={[bl]:bl,[Ml]:El,[wl]:wl,[to]:Sl,[yl]:yl,[El]:Ml,[Tl]:Tl,[Sl]:to};class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ca=Math.PI/180,ha=180/Math.PI;function oo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function Ah(n,e){return(n%e+e)%e}function Pa(n,e,t){return(1-t)*n+t*e}function Rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(n,e){if(e.constructor===Float32Array)return n;const t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ph(n,e){if(e.constructor===Float32Array)return n;const t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class ft{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class An{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],o=i[s+1],d=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],u=r[a+2],_=r[a+3];if(h!==_||c!==f||o!==p||d!==u){let g=c*f+o*p+d*u+h*_;g<0&&(f=-f,p=-p,u=-u,_=-_,g=-g);let m=1-l;if(g<.9995){const M=Math.acos(g),C=Math.sin(M);m=Math.sin(m*M)/C,l=Math.sin(l*M)/C,c=c*m+f*l,o=o*m+p*l,d=d*m+u*l,h=h*m+_*l}else{c=c*m+f*l,o=o*m+p*l,d=d*m+u*l,h=h*m+_*l;const M=1/Math.sqrt(c*c+o*o+d*d+h*h);c*=M,o*=M,d*=M,h*=M}}e[t]=c,e[t+1]=o,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const l=i[s],c=i[s+1],o=i[s+2],d=i[s+3],h=r[a],f=r[a+1],p=r[a+2],u=r[a+3];return e[t]=l*u+d*h+c*p-o*f,e[t+1]=c*u+d*f+o*h-l*p,e[t+2]=o*u+d*p+l*f-c*h,e[t+3]=d*u-l*h-c*f-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),d=l(s/2),h=l(r/2),f=c(i/2),p=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=f*d*h+o*p*u,this._y=o*p*h-f*d*u,this._z=o*d*u+f*p*h,this._w=o*d*h-f*p*u;break;case"YXZ":this._x=f*d*h+o*p*u,this._y=o*p*h-f*d*u,this._z=o*d*u-f*p*h,this._w=o*d*h+f*p*u;break;case"ZXY":this._x=f*d*h-o*p*u,this._y=o*p*h+f*d*u,this._z=o*d*u+f*p*h,this._w=o*d*h-f*p*u;break;case"ZYX":this._x=f*d*h-o*p*u,this._y=o*p*h+f*d*u,this._z=o*d*u-f*p*h,this._w=o*d*h+f*p*u;break;case"YZX":this._x=f*d*h+o*p*u,this._y=o*p*h+f*d*u,this._z=o*d*u-f*p*h,this._w=o*d*h-f*p*u;break;case"XZY":this._x=f*d*h-o*p*u,this._y=o*p*h-f*d*u,this._z=o*d*u+f*p*h,this._w=o*d*h+f*p*u;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],d=t[6],h=t[10],f=i+l+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(i>l&&i>h){const p=2*Math.sqrt(1+i-l-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>h){const p=2*Math.sqrt(1+l-i-h);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-i-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,d=t._w;return this._x=i*d+a*l+s*o-r*c,this._y=s*d+a*c+r*l-i*o,this._z=r*d+a*o+i*c-s*l,this._w=a*d-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){const o=Math.acos(l),d=Math.sin(o);c=Math.sin(c*o)/d,t=Math.sin(t*o)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),d=2*(l*t-r*s),h=2*(r*i-a*t);return this.x=t+c*o+a*h-l*d,this.y=i+c*d+l*o-r*h,this.z=s+c*h+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new le,$c=new An;class It{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o)}set(e,t,i,s,r,a,l,c,o){const d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],d=i[4],h=i[7],f=i[2],p=i[5],u=i[8],_=s[0],g=s[3],m=s[6],M=s[1],C=s[4],v=s[7],S=s[2],E=s[5],b=s[8];return r[0]=a*_+l*M+c*S,r[3]=a*g+l*C+c*E,r[6]=a*m+l*v+c*b,r[1]=o*_+d*M+h*S,r[4]=o*g+d*C+h*E,r[7]=o*m+d*v+h*b,r[2]=f*_+p*M+u*S,r[5]=f*g+p*C+u*E,r[8]=f*m+p*v+u*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8];return t*a*d-t*l*o-i*r*d+i*l*c+s*r*o-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],h=d*a-l*o,f=l*c-d*r,p=o*r-a*c,u=t*h+i*f+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/u;return e[0]=h*_,e[1]=(s*o-d*i)*_,e[2]=(l*i-s*a)*_,e[3]=f*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=p*_,e[7]=(i*c-o*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){const c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(La.makeScale(e,t)),this}rotate(e){return jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(La.makeRotation(-e)),this}translate(e,t){return jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const La=new It,Yc=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){const n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:e,whitePoint:i,transfer:da,toXYZ:Yc,fromXYZ:Kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:Qt,toXYZ:Yc,fromXYZ:Kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}const Gt=kh();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ws;class Lh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=fa("canvas")),Ws.width=e.width,Ws.height=e.height;const s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(os(t[i]/255)*255):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ih=0;class Pc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}let Dh=0;const Da=new le;class kn extends Gs{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,i=ss,s=ss,r=Yn,a=rs,l=ii,c=$n,o=kn.DEFAULT_ANISOTROPY,d=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=oo(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){At(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){At(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Vd;kn.DEFAULT_ANISOTROPY=1;class on{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,o=c[0],d=c[4],h=c[8],f=c[1],p=c[5],u=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(o+1)/2,v=(p+1)/2,S=(m+1)/2,E=(d+f)/4,b=(h+_)/4,A=(u+g)/4;return C>v&&C>S?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=E/i,r=b/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=b/r,s=A/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-u)*(g-u)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(g-u)/M,this.y=(h-_)/M,this.z=(f-d)/M,this.w=Math.acos((o+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zh extends Gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ef extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nh extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Xt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,c,o,d,h,f,p,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o,d,h,f,p,u,_,g)}set(e,t,i,s,r,a,l,c,o,d,h,f,p,u,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=d,m[10]=h,m[14]=f,m[3]=p,m[7]=u,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*h,u=l*d,_=l*h;t[0]=c*d,t[4]=-c*h,t[8]=o,t[1]=p+u*o,t[5]=f-_*o,t[9]=-l*c,t[2]=_-f*o,t[6]=u+p*o,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,p=c*h,u=o*d,_=o*h;t[0]=f+_*l,t[4]=u*l-p,t[8]=a*o,t[1]=a*h,t[5]=a*d,t[9]=-l,t[2]=p*l-u,t[6]=_+f*l,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,p=c*h,u=o*d,_=o*h;t[0]=f-_*l,t[4]=-a*h,t[8]=u+p*l,t[1]=p+u*l,t[5]=a*d,t[9]=_-f*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,p=a*h,u=l*d,_=l*h;t[0]=c*d,t[4]=u*o-p,t[8]=f*o+_,t[1]=c*h,t[5]=_*o+f,t[9]=p*o-u,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*o,u=l*c,_=l*o;t[0]=c*d,t[4]=_-f*h,t[8]=u*h+p,t[1]=h,t[5]=a*d,t[9]=-l*d,t[2]=-o*d,t[6]=p*h+u,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*c,p=a*o,u=l*c,_=l*o;t[0]=c*d,t[4]=-h,t[8]=o*d,t[1]=f*h+_,t[5]=a*d,t[9]=p*h-u,t[2]=u*h-p,t[6]=l*d,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uh,e,Fh)}lookAt(e,t,i){const s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ds.crossVectors(i,Zn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ds.crossVectors(i,Zn)),ds.normalize(),fo.crossVectors(Zn,ds),s[0]=ds.x,s[4]=fo.x,s[8]=Zn.x,s[1]=ds.y,s[5]=fo.y,s[9]=Zn.y,s[2]=ds.z,s[6]=fo.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],d=i[1],h=i[5],f=i[9],p=i[13],u=i[2],_=i[6],g=i[10],m=i[14],M=i[3],C=i[7],v=i[11],S=i[15],E=s[0],b=s[4],A=s[8],L=s[12],I=s[1],F=s[5],D=s[9],K=s[13],U=s[2],$=s[6],oe=s[10],Q=s[14],Ce=s[3],te=s[7],be=s[11],_e=s[15];return r[0]=a*E+l*I+c*U+o*Ce,r[4]=a*b+l*F+c*$+o*te,r[8]=a*A+l*D+c*oe+o*be,r[12]=a*L+l*K+c*Q+o*_e,r[1]=d*E+h*I+f*U+p*Ce,r[5]=d*b+h*F+f*$+p*te,r[9]=d*A+h*D+f*oe+p*be,r[13]=d*L+h*K+f*Q+p*_e,r[2]=u*E+_*I+g*U+m*Ce,r[6]=u*b+_*F+g*$+m*te,r[10]=u*A+_*D+g*oe+m*be,r[14]=u*L+_*K+g*Q+m*_e,r[3]=M*E+C*I+v*U+S*Ce,r[7]=M*b+C*F+v*$+S*te,r[11]=M*A+C*D+v*oe+S*be,r[15]=M*L+C*K+v*Q+S*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],d=e[2],h=e[6],f=e[10],p=e[14],u=e[3],_=e[7],g=e[11],m=e[15],M=c*p-o*f,C=l*p-o*h,v=l*f-c*h,S=a*p-o*d,E=a*f-c*d,b=a*h-l*d;return t*(_*M-g*C+m*v)-i*(u*M-g*S+m*E)+s*(u*C-_*S+m*b)-r*(u*v-_*E+g*b)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],d=e[10];return t*(a*d-l*o)-i*(r*d-l*c)+s*(r*o-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],h=e[9],f=e[10],p=e[11],u=e[12],_=e[13],g=e[14],m=e[15],M=t*l-i*a,C=t*c-s*a,v=t*o-r*a,S=i*c-s*l,E=i*o-r*l,b=s*o-r*c,A=d*_-h*u,L=d*g-f*u,I=d*m-p*u,F=h*g-f*_,D=h*m-p*_,K=f*m-p*g,U=M*K-C*D+v*F+S*I-E*L+b*A;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/U;return e[0]=(l*K-c*D+o*F)*$,e[1]=(s*D-i*K-r*F)*$,e[2]=(_*b-g*E+m*S)*$,e[3]=(f*E-h*b-p*S)*$,e[4]=(c*I-a*K-o*L)*$,e[5]=(t*K-s*I+r*L)*$,e[6]=(g*v-u*b-m*C)*$,e[7]=(d*b-f*v+p*C)*$,e[8]=(a*D-l*I+o*A)*$,e[9]=(i*I-t*D-r*A)*$,e[10]=(u*E-_*v+m*M)*$,e[11]=(h*v-d*E-p*M)*$,e[12]=(l*L-a*F-c*A)*$,e[13]=(t*F-i*L+s*A)*$,e[14]=(_*C-u*S-g*M)*$,e[15]=(d*S-h*C+f*M)*$,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,d=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,d*l+i,d*c-s*a,0,o*c-s*l,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,d=a+a,h=l+l,f=r*o,p=r*d,u=r*h,_=a*d,g=a*h,m=l*h,M=c*o,C=c*d,v=c*h,S=i.x,E=i.y,b=i.z;return s[0]=(1-(_+m))*S,s[1]=(p+v)*S,s[2]=(u-C)*S,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(u+C)*b,s[9]=(g-M)*b,s[10]=(1-(f+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length();const l=Xs.set(s[4],s[5],s[6]).length(),c=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);const o=1/a,d=1/l,h=1/c;return di.elements[0]*=o,di.elements[1]*=o,di.elements[2]*=o,di.elements[4]*=d,di.elements[5]*=d,di.elements[6]*=d,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,t.setFromRotationMatrix(di),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,a,l=Si,c=!1){const o=this.elements,d=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let u,_;if(c)u=r/(a-r),_=a*r/(a-r);else if(l===Si)u=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===so)u=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=h,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=_,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Si,c=!1){const o=this.elements,d=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let u,_;if(c)u=1/(a-r),_=a/(a-r);else if(l===Si)u=-2/(a-r),_=-(a+r)/(a-r);else if(l===so)u=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=h,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=u,o[14]=_,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Xs=new le,di=new Xt,Uh=new le(0,0,0),Fh=new le(1,1,1),ds=new le,fo=new le,Zn=new le,Jc=new Xt,jc=new An;class Un{constructor(e=0,t=0,i=0,s=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Oh=0;const Zc=new le,qs=new An,$i=new Xt,ho=new le,Ar=new le,Bh=new le,Gh=new An,Qc=new le(1,0,0),eu=new le(0,1,0),tu=new le(0,0,1),nu={type:"added"},Hh={type:"removed"},$s={type:"childadded",child:null},za={type:"childremoved",child:null};class xn extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new le,t=new Un,i=new An,s=new le(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new It}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ho.copy(e):ho.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ar,ho,this.up):$i.lookAt(ho,Ar,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),qs.setFromRotationMatrix($i),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),$s.child=e,this.dispatchEvent($s),$s.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hh),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Bh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let o=0,d=c.length;o<d;o++){const h=c[o];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),o=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),u=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function a(l){const c=[];for(const o in l){const d=l[o];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new le(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Is extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vh={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),m=this._getHandJoint(o,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,u=.005;o.inputState.pinching&&f>p+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=p-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Vh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Is;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},po={h:0,s:0,l:0};function Ua(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Mt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Gt.workingColorSpace){if(e=Ah(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ua(a,r,e+1/3),this.g=Ua(a,r,e),this.b=Ua(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&At("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:At("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);At("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){const i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):At("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Gt.workingToColorSpace(In.copy(this),e),Math.round(Bt(In.r*255,0,255))*65536+Math.round(Bt(In.g*255,0,255))*256+Math.round(Bt(In.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(In.copy(this),t);const i=In.r,s=In.g,r=In.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let c,o;const d=(l+a)/2;if(l===a)c=0,o=0;else{const h=a-l;switch(o=d<=.5?h/(a+l):h/(2-a-l),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=o,e.l=d,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Nn){Gt.workingToColorSpace(In.copy(this),e);const t=In.r,i=In.g,s=In.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(po);const i=Pa(fs.h,po.h,t),s=Pa(fs.s,po.s,t),r=Pa(fs.l,po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Mt;Mt.NAMES=nf;class kc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(e),this.density=t}clone(){return new kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sf extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fi=new le,Yi=new le,Fa=new le,Ki=new le,Ys=new le,Ks=new le,iu=new le,Oa=new le,Ba=new le,Ga=new le,Ha=new on,Va=new on,Wa=new on;class Mi{constructor(e=new le,t=new le,i=new le){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Yi.subVectors(i,t),Fa.subVectors(e,t);const a=fi.dot(fi),l=fi.dot(Yi),c=fi.dot(Fa),o=Yi.dot(Yi),d=Yi.dot(Fa),h=a*o-l*l;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(o*c-l*d)*f,u=(a*d-l*c)*f;return r.set(1-p-u,u,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(a,Ki.y),c.addScaledVector(l,Ki.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ha.setScalar(0),Va.setScalar(0),Wa.setScalar(0),Ha.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,i),Wa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ha,r.x),a.addScaledVector(Va,r.y),a.addScaledVector(Wa,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Yi.subVectors(e,t),fi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),fi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Mi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,l;Ys.subVectors(s,i),Ks.subVectors(r,i),Oa.subVectors(e,i);const c=Ys.dot(Oa),o=Ks.dot(Oa);if(c<=0&&o<=0)return t.copy(i);Ba.subVectors(e,s);const d=Ys.dot(Ba),h=Ks.dot(Ba);if(d>=0&&h<=d)return t.copy(s);const f=c*h-d*o;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(Ys,a);Ga.subVectors(e,r);const p=Ys.dot(Ga),u=Ks.dot(Ga);if(u>=0&&p<=u)return t.copy(r);const _=p*o-c*u;if(_<=0&&o>=0&&u<=0)return l=o/(o-u),t.copy(i).addScaledVector(Ks,l);const g=d*u-p*h;if(g<=0&&h-d>=0&&p-u>=0)return iu.subVectors(r,s),l=(h-d)/(h-d+(p-u)),t.copy(s).addScaledVector(iu,l);const m=1/(g+_+f);return a=_*m,l=f*m,t.copy(i).addScaledVector(Ys,a).addScaledVector(Ks,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),go.subVectors(this.max,Rr),Js.subVectors(e.a,Rr),js.subVectors(e.b,Rr),Zs.subVectors(e.c,Rr),hs.subVectors(js,Js),ps.subVectors(Zs,js),Ss.subVectors(Js,Zs);let t=[0,-hs.z,hs.y,0,-ps.z,ps.y,0,-Ss.z,Ss.y,hs.z,0,-hs.x,ps.z,0,-ps.x,Ss.z,0,-Ss.x,-hs.y,hs.x,0,-ps.y,ps.x,0,-Ss.y,Ss.x,0];return!Xa(t,Js,js,Zs,go)||(t=[1,0,0,0,1,0,0,0,1],!Xa(t,Js,js,Zs,go))?!1:(xo.crossVectors(hs,ps),t=[xo.x,xo.y,xo.z],Xa(t,Js,js,Zs,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new le,new le,new le,new le,new le,new le,new le,new le],hi=new le,mo=new Ti,Js=new le,js=new le,Zs=new le,hs=new le,ps=new le,Ss=new le,Rr=new le,go=new le,xo=new le,Es=new le;function Xa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);const l=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=e.dot(Es),o=t.dot(Es),d=i.dot(Es);if(Math.max(-Math.max(c,o,d),Math.min(c,o,d))>l)return!1}return!0}const mn=new le,vo=new ft;let Wh=0;class bn extends Gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mh,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.array)}}class rf extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class of extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class zt extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Xh=new Ti,Cr=new le,qa=new le;class as{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);const t=Cr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(qa)),this.expandByPoint(Cr.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qh=0;const si=new Xt,$a=new xn,Qs=new le,Qn=new Ti,Pr=new Ti,Sn=new le;class gn extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?of:rf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new It().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Pr.setFromBufferAttribute(l),this.morphTargetsRelative?(Sn.addVectors(Qn.min,Pr.min),Qn.expandByPoint(Sn),Sn.addVectors(Qn.max,Pr.max),Qn.expandByPoint(Sn)):(Qn.expandByPoint(Pr.min),Qn.expandByPoint(Pr.max))}Qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],c=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)Sn.fromBufferAttribute(l,o),c&&(Qs.fromBufferAttribute(e,o),Sn.add(Qs)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[],o=new Uint8Array(i.count);for(let L=0;L<i.count;L++)l[L]=new le,c[L]=new le;const d=new le,h=new le,f=new le,p=new ft,u=new ft,_=new ft,g=new le,m=new le;function M(L,I,F){o[L]=o[I]=o[F]=1,d.fromBufferAttribute(i,L),h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,F),p.fromBufferAttribute(r,L),u.fromBufferAttribute(r,I),_.fromBufferAttribute(r,F),h.sub(d),f.sub(d),u.sub(p),_.sub(p);const D=1/(u.x*_.y-_.x*u.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(D),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(D),l[L].add(g),l[I].add(g),l[F].add(g),c[L].add(m),c[I].add(m),c[F].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,I=C.length;L<I;++L){const F=C[L],D=F.start,K=F.count;for(let U=D,$=D+K;U<$;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const v=new le,S=new le,E=new le,b=new le;function A(L){E.fromBufferAttribute(s,L),b.copy(E);const I=l[L];v.copy(I),v.sub(E.multiplyScalar(E.dot(I))).normalize(),S.crossVectors(b,I);const D=S.dot(c[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,D)}for(let L=0,I=i.count;L<I;++L)o[L]&&A(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new le,r=new le,a=new le,l=new le,c=new le,o=new le,d=new le,h=new le;if(e)for(let f=0,p=e.count;f<p;f+=3){const u=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),l.fromBufferAttribute(i,u),c.fromBufferAttribute(i,_),o.fromBufferAttribute(i,g),l.add(d),c.add(d),o.add(d),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(l,c){const o=l.array,d=l.itemSize,h=l.normalized,f=new o.constructor(c.length*d);let p=0,u=0;for(let _=0,g=c.length;_<g;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*d;for(let m=0;m<d;m++)f[u++]=o[p++]}return new bn(f,d,h)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],o=e(c,i);t.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const c=[],o=r[l];for(let d=0,h=o.length;d<h;d++){const f=o[d],p=e(f,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const o=i[c];e.data.attributes[c]=o.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const o=this.morphAttributes[c],d=[];for(let h=0,f=o.length;h<f;h++){const p=o[h];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const o in s){const d=s[o];this.setAttribute(o,d.clone(t))}const r=e.morphAttributes;for(const o in r){const d=[],h=r[o];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,d=a.length;o<d;o++){const h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ya=new le,$h=new le,Yh=new It;class vs{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ya.subVectors(i,t).cross($h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ya),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Yh.getNormalMatrix(e),s=this.coplanarPoint(Ya).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Kh=0;class Mr extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=Jr,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=zd,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){At(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){At(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ji=new le,Ka=new le,_o=new le,bo=new le;class Jh{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ka.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),bo.copy(this.origin).sub(Ka);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),l=bo.dot(this.direction),c=-bo.dot(_o),o=bo.lengthSq(),d=Math.abs(1-a*a);let h,f,p,u;if(d>0)if(h=a*c-l,f=a*l-c,u=r*d,h>=0)if(f>=-u)if(f<=u){const _=1/d;h*=_,f*=_,p=h*(h+a*f+2*l)+f*(a*h+f+2*c)+o}else f=r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*c)+o;else f=-r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*c)+o;else f<=-u?(h=Math.max(0,-(-a*r+l)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+o):f<=u?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+o):(h=Math.max(0,-(a*r+l)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+o);else f=a>0?-r:r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ka).addScaledVector(_o,f),p}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);const i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c;const o=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return o>=0?(i=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(i=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,l=this.direction,c=l.x,o=l.y,d=l.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,u=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,C=i.z-a.z,v=Math.abs(c),S=Math.abs(o),E=Math.abs(d);let b,A,L,I,F,D,K,U,$,oe,Q,Ce;if(v>=S&&v>=E?(L=c,D=h,$=u,Ce=m,c>=0?(b=o,A=d,I=f,F=p,K=_,U=g,oe=M,Q=C):(b=d,A=o,I=p,F=f,K=g,U=_,oe=C,Q=M)):S>=E?(L=o,D=f,$=_,Ce=M,o>=0?(b=d,A=c,I=p,F=h,K=g,U=u,oe=C,Q=m):(b=c,A=d,I=h,F=p,K=u,U=g,oe=m,Q=C)):(L=d,D=p,$=g,Ce=C,d>=0?(b=c,A=o,I=h,F=f,K=u,U=_,oe=m,Q=M):(b=o,A=c,I=f,F=h,K=_,U=u,oe=M,Q=m)),L===0)return null;const te=b/L,be=A/L,_e=1/L,Le=I-te*D,Oe=F-be*D,ie=K-te*$,ze=U-be*$,Fe=oe-te*Ce,Xe=Q-be*Ce,Ge=Fe*ze-Xe*ie,je=Le*Xe-Oe*Fe,mt=ie*Oe-ze*Le;if(s){if(Ge<0||je<0||mt<0)return null}else if((Ge<0||je<0||mt<0)&&(Ge>0||je>0||mt>0))return null;const Ye=Ge+je+mt;if(Ye===0)return null;const xt=_e*(Ge*D+je*$+mt*Ce);return(Ye>0?xt<0:xt>0)?null:this.at(xt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bs extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const su=new Xt,Ts=new Jh,yo=new as,ru=new le,Mo=new le,wo=new le,So=new le,Ja=new le,Eo=new le,ou=new le,To=new le;class Pt extends xn{constructor(e=new gn,t=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Eo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){const d=l[c],h=r[c];d!==0&&(Ja.fromBufferAttribute(h,e),a?Eo.addScaledVector(Ja,d):Eo.addScaledVector(Ja.sub(t),d))}t.add(Eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(yo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(yo,ru)===null||Ts.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(su.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(su),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,_=f.length;u<_;u++){const g=f[u],m=a[g.materialIndex],M=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,S=C;v<S;v+=3){const E=l.getX(v),b=l.getX(v+1),A=l.getX(v+2);s=Ao(this,m,e,i,o,d,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const M=l.getX(g),C=l.getX(g+1),v=l.getX(g+2);s=Ao(this,a,e,i,o,d,h,M,C,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,_=f.length;u<_;u++){const g=f[u],m=a[g.materialIndex],M=Math.max(g.start,p.start),C=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,S=C;v<S;v+=3){const E=v,b=v+1,A=v+2;s=Ao(this,m,e,i,o,d,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const M=g,C=g+1,v=g+2;s=Ao(this,a,e,i,o,d,h,M,C,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function jh(n,e,t,i,s,r,a,l){let c;if(e.side===Wn?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===Fs,l),c===null)return null;To.copy(l),To.applyMatrix4(n.matrixWorld);const o=t.ray.origin.distanceTo(To);return o<t.near||o>t.far?null:{distance:o,point:To.clone(),object:n}}function Ao(n,e,t,i,s,r,a,l,c,o){n.getVertexPosition(l,Mo),n.getVertexPosition(c,wo),n.getVertexPosition(o,So);const d=jh(n,e,t,i,Mo,wo,So,ou);if(d){const h=new le;Mi.getBarycoord(ou,Mo,wo,So,h),s&&(d.uv=Mi.getInterpolatedAttribute(s,l,c,o,h,new ft)),r&&(d.uv1=Mi.getInterpolatedAttribute(r,l,c,o,h,new ft)),a&&(d.normal=Mi.getInterpolatedAttribute(a,l,c,o,h,new le),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:l,b:c,c:o,normal:new le,materialIndex:0};Mi.getNormal(Mo,wo,So,f.normal),d.face=f,d.barycoord=h}return d}class pr extends kn{constructor(e=null,t=1,i=1,s,r,a,l,c,o=Cn,d=Cn,h,f){super(null,a,l,c,o,d,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class au extends bn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new Xt,lu=new Xt,Ro=[],cu=new Ti,Zh=new Xt,kr=new Pt,Lr=new as;class mi extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new au(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),cu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Lr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),lu.multiplyMatrices(i,er),kr.matrixWorld=lu,kr.raycast(e,Ro);for(let a=0,l=Ro.length;a<l;a++){const c=Ro[a];c.instanceId=r,c.object=this,t.push(c)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Tc,ni));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<i.length;o++)a+=i[o];const l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const As=new as,Qh=new ft(.5,.5),Co=new le;class vr{constructor(e=new vs,t=new vs,i=new vs,s=new vs,r=new vs,a=new vs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],d=r[4],h=r[5],f=r[6],p=r[7],u=r[8],_=r[9],g=r[10],m=r[11],M=r[12],C=r[13],v=r[14],S=r[15];if(s[0].setComponents(o-a,p-d,m-u,S-M).normalize(),s[1].setComponents(o+a,p+d,m+u,S+M).normalize(),s[2].setComponents(o+l,p+h,m+_,S+C).normalize(),s[3].setComponents(o-l,p-h,m-_,S-C).normalize(),i)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(o-c,p-f,m-g,S-v).normalize();else if(s[4].setComponents(o-c,p-f,m-g,S-v).normalize(),t===Si)s[5].setComponents(o+c,p+f,m+g,S+v).normalize();else if(t===so)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);const t=Qh.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const uu=new Xt;class _a{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vr),i[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new _a().copy(this)}}function ja(n,e){return n-e}function ep(n,e){return n.z-e.z}function tp(n,e){return e.z-n.z}class np{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const l=r[this.index];a.push(l),this.index++,l.start=e,l.count=t,l.z=i,l.index=s}reset(){this.list.length=0,this.index=0}}const Xn=new Xt,ip=new Mt(1,1,1),sp=new vr,rp=new _a,Po=new Ti,Rs=new as,Za=new le,du=new le,fu=new le,op=new le,Qa=new np,Dn=new Pt,ko=[];function ap(n,e,t=0){const i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Ci(n,e){if(n.constructor!==e.constructor){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{const t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}class lp extends Pt{constructor(e,t,i=t*2,s){super(new gn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),i=new pr(t,e,e,ii,ni);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),i=new pr(t,e,e,va,Ai);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),i=new pr(t,e,e,ii,ni);i.colorSpace=Gt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){const t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const a=e.getAttribute(r),{array:l,itemSize:c,normalized:o}=a,d=new l.constructor(i*c),h=new bn(d,c,o);t.setAttribute(r,h)}if(e.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new bn(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Xn),this.getBoundingBoxAt(r,Po).applyMatrix4(Xn),e.union(Po)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Xn),this.getBoundingSphereAt(r,Rs).applyMatrix4(Xn),e.union(Rs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ja),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;Xn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(ip.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ja),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),l=this._geometryInfo[e];if(s&&a.count>l.reservedIndexCount||t.attributes.position.count>l.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=l.vertexStart,o=l.reservedVertexCount;l.vertexCount=t.getAttribute("position").count;for(const d in i.attributes){const h=t.getAttribute(d),f=i.getAttribute(d);ap(h,f,c);const p=h.itemSize;for(let u=h.count,_=o;u<_;u++){const g=c+u;for(let m=0;m<p;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(c*p,o*p)}if(s){const d=l.indexStart,h=l.reservedIndexCount;l.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(d+f,c+a.getX(f));for(let f=a.count,p=h;f<p;f++)r.setX(d+f,c);r.needsUpdate=!0,r.addUpdateRange(d,l.reservedIndexCount)}return l.start=s?l.indexStart:l.vertexStart,l.count=s?l.indexCount:l.vertexCount,l.boundingBox=null,t.boundingBox!==null&&(l.boundingBox=t.boundingBox.clone()),l.boundingSphere=null,t.boundingSphere!==null&&(l.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const i=this._geometryInfo,s=i.map((a,l)=>l).sort((a,l)=>i[a].vertexStart-i[l].vertexStart),r=this.geometry;for(let a=0,l=i.length;a<l;a++){const c=s[a],o=i[c];if(o.active!==!1){if(r.index!==null){if(o.indexStart!==t){const{indexStart:d,vertexStart:h,reservedIndexCount:f}=o,p=r.index,u=p.array,_=e-h;for(let g=d;g<d+f;g++)u[g]=u[g]+_;p.array.copyWithin(t,d,d+f),p.addUpdateRange(t,f),p.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){const{vertexStart:d,reservedVertexCount:h}=o,f=r.attributes;for(const p in f){const u=f[p],{array:_,itemSize:g}=u;_.copyWithin(e*g,d*g,(d+h)*g),u.addUpdateRange(e*g,h*g),u.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=r.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new Ti,a=i.index,l=i.attributes.position;for(let c=s.start,o=s.start+s.count;c<o;c++){let d=c;a&&(d=a.getX(d)),r.expandByPoint(Za.fromBufferAttribute(l,d))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new as;this.getBoundingBoxAt(e,Po),Po.getCenter(r.center);const a=i.index,l=i.attributes.position;let c=0;for(let o=s.start,d=s.start+s.count;o<d;o++){let h=o;a&&(h=a.getX(h)),Za.fromBufferAttribute(l,h),c=Math.max(c,r.center.distanceToSquared(Za))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){const t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(ja);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);Ci(this._multiDrawCounts,s),Ci(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const a=new Int32Array(e),l=new Int32Array(e),c=new Int32Array(e);Ci(this._mergedDrawCounts,a),Ci(this._mergedDrawStarts,l),Ci(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=l,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;const o=this._indirectTexture,d=this._matricesTexture,h=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ci(o.image.data,this._indirectTexture.image.data),d.dispose(),this._initMatricesTexture(),Ci(d.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),Ci(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const i=[...this._geometryInfo].filter(l=>l.active);if(Math.max(...i.map(l=>l.vertexStart+l.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new gn,this._initializeGeometry(r));const a=this.geometry;r.index&&Ci(r.index.array,a.index.array);for(const l in r.attributes)Ci(r.attributes[l].array,a.attributes[l].array);this._visibilityChanged=!0}raycast(e,t){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Dn.material=this.material,Dn.geometry.index=a.index,Dn.geometry.attributes=a.attributes,Dn.geometry.boundingBox===null&&(Dn.geometry.boundingBox=new Ti),Dn.geometry.boundingSphere===null&&(Dn.geometry.boundingSphere=new as);for(let l=0,c=i.length;l<c;l++){if(!i[l].visible||!i[l].active)continue;const o=i[l].geometryIndex,d=s[o];Dn.geometry.setDrawRange(d.start,d.count),this.getMatrixAt(l,Dn.matrixWorld).premultiply(r),this.getBoundingBoxAt(o,Dn.geometry.boundingBox),this.getBoundingSphereAt(o,Dn.geometry.boundingSphere),Dn.raycast(e,ko);for(let h=0,f=ko.length;h<f;h++){const p=ko[h];p.object=this,p.batchId=l,t.push(p)}ko.length=0}Dn.material=null,Dn.geometry.index=null,Dn.geometry.attributes={},Dn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let a=r===null?1:r.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,a=t.attributes.position.count>65535?4:2);const c=this._instanceInfo,o=this._multiDrawStarts,d=this._multiDrawCounts,h=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,u=this._geometryInfo,_=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,M=e.isArrayCamera?rp:sp;_&&(e.isArrayCamera?M.setFromArrayCamera(e):(Xn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(Xn,e.coordinateSystem,e.reversedDepth)));let C=0,v=0;if(this.sortObjects){Xn.copy(this.matrixWorld).invert(),du.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Xn),fu.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Xn);for(let b=0,A=c.length;b<A;b++)if(c[b].visible&&c[b].active){const L=c[b].geometryIndex;this.getMatrixAt(b,Xn),this.getBoundingSphereAt(L,Rs).applyMatrix4(Xn);let I=!1;if(_&&(I=!M.intersectsSphere(Rs)),!I){const F=u[L],D=op.subVectors(Rs.center,du).dot(fu);Qa.push(F.start,F.count,D,b)}}const S=Qa.list,E=this.customSort;E===null?S.sort(i.transparent?tp:ep):E.call(this,S,e);for(let b=0,A=S.length;b<A;b++){const L=S[b],I=L.start*a*l,F=L.count*l;s==="merged"?v>0&&h[v-1]===I&&f[v-1]===F?p[v-1]++:(h[v]=I,f[v]=F,p[v]=1,v++):(o[C]=I,d[C]=F),m[C]=L.index,C++}Qa.reset()}else for(let S=0,E=c.length;S<E;S++)if(c[S].visible&&c[S].active){const b=c[S].geometryIndex;let A=!1;if(_&&(this.getMatrixAt(S,Xn),this.getBoundingSphereAt(b,Rs).applyMatrix4(Xn),A=!M.intersectsSphere(Rs)),!A){const L=u[b],I=L.start*a*l,F=L.count*l;s==="merged"?v>0&&h[v-1]===I&&f[v-1]===F?p[v-1]++:(h[v]=I,f[v]=F,p[v]=1,v++):(o[C]=I,d[C]=F),m[C]=S,C++}}g.needsUpdate=!0,this._multiDrawCount=C,this._mergedDrawCount=v,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}}class af extends kn{constructor(e=[],t=mr,i,s,r,a,l,c,o,d){super(e,t,i,s,r,a,l,c,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zo extends kn{constructor(e,t,i,s,r,a,l,c,o){super(e,t,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _r extends kn{constructor(e,t,i=Ai,s,r,a,l=Cn,c=Cn,o,d=ys,h=1){if(d!==ys&&d!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,l,c,d,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lf extends _r{constructor(e,t=Ai,i=mr,s,r,a=Cn,l=Cn,c,o=ys){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,l,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cf extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yt extends gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],o=[],d=[],h=[];let f=0,p=0;u("z","y","x",-1,-1,i,t,e,a,r,0),u("z","y","x",1,-1,i,t,-e,a,r,1),u("x","z","y",1,1,e,i,t,s,a,2),u("x","z","y",1,-1,e,i,-t,s,a,3),u("x","y","z",1,-1,e,t,i,s,r,4),u("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(h,2));function u(_,g,m,M,C,v,S,E,b,A,L){const I=v/b,F=S/A,D=v/2,K=S/2,U=E/2,$=b+1,oe=A+1;let Q=0,Ce=0;const te=new le;for(let be=0;be<oe;be++){const _e=be*F-K;for(let Le=0;Le<$;Le++){const Oe=Le*I-D;te[_]=Oe*M,te[g]=_e*C,te[m]=U,o.push(te.x,te.y,te.z),te[_]=0,te[g]=0,te[m]=E>0?1:-1,d.push(te.x,te.y,te.z),h.push(Le/b),h.push(1-be/A),Q+=1}}for(let be=0;be<A;be++)for(let _e=0;_e<b;_e++){const Le=f+_e+$*be,Oe=f+_e+$*(be+1),ie=f+(_e+1)+$*(be+1),ze=f+(_e+1)+$*be;c.push(Le,Oe,ze),c.push(Oe,ie,ze),Ce+=6}l.addGroup(p,Ce,L),p+=Ce,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Lc extends gn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],c=[],o=[],d=t/2,h=Math.PI/2*e,f=t,p=2*h+f,u=i*2+r,_=s+1,g=new le,m=new le;for(let M=0;M<=u;M++){let C=0,v=0,S=0,E=0;if(M<=i){const L=M/i,I=L*Math.PI/2;v=-d-e*Math.cos(I),S=e*Math.sin(I),E=-e*Math.cos(I),C=L*h}else if(M<=i+r){const L=(M-i)/r;v=-d+L*t,S=e,E=0,C=h+L*f}else{const L=(M-i-r)/i,I=L*Math.PI/2;v=d+e*Math.sin(I),S=e*Math.cos(I),E=e*Math.sin(I),C=h+f+L*h}const b=Math.max(0,Math.min(1,C/p));let A=0;M===0?A=.5/s:M===u&&(A=-.5/s);for(let L=0;L<=s;L++){const I=L/s,F=I*Math.PI*2,D=Math.sin(F),K=Math.cos(F);m.x=-S*K,m.y=v,m.z=S*D,l.push(m.x,m.y,m.z),g.set(-S*K,E,S*D),g.normalize(),c.push(g.x,g.y,g.z),o.push(I+A,b)}if(M>0){const L=(M-1)*_;for(let I=0;I<s;I++){const F=L+I,D=L+I+1,K=M*_+I,U=M*_+I+1;a.push(F,D,K),a.push(D,U,K)}}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ni extends gn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const o=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],f=[],p=[];let u=0;const _=[],g=i/2;let m=0;M(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function M(){const v=new le,S=new le;let E=0;const b=(t-e)/i;for(let A=0;A<=r;A++){const L=[],I=A/r,F=I*(t-e)+e;for(let D=0;D<=s;D++){const K=D/s,U=K*c+l,$=Math.sin(U),oe=Math.cos(U);S.x=F*$,S.y=-I*i+g,S.z=F*oe,h.push(S.x,S.y,S.z),v.set($,b,oe).normalize(),f.push(v.x,v.y,v.z),p.push(K,1-I),L.push(u++)}_.push(L)}for(let A=0;A<s;A++)for(let L=0;L<r;L++){const I=_[L][A],F=_[L+1][A],D=_[L+1][A+1],K=_[L][A+1];(e>0||L!==0)&&(d.push(I,F,K),E+=3),(t>0||L!==r-1)&&(d.push(F,D,K),E+=3)}o.addGroup(m,E,0),m+=E}function C(v){const S=u,E=new ft,b=new le;let A=0;const L=v===!0?e:t,I=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*I,0),f.push(0,I,0),p.push(.5,.5),u++;const F=u;for(let D=0;D<=s;D++){const U=D/s*c+l,$=Math.cos(U),oe=Math.sin(U);b.x=L*oe,b.y=g*I,b.z=L*$,h.push(b.x,b.y,b.z),f.push(0,I,0),E.x=$*.5+.5,E.y=oe*.5*I+.5,p.push(E.x,E.y),u++}for(let D=0;D<s;D++){const K=S+D,U=F+D;v===!0?d.push(U,U+1,K):d.push(U+1,U,K),A+=3}o.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const d=i[s],f=i[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new ft:new le);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new le,s=[],r=[],a=[],l=new le,c=new Xt;for(let p=0;p<=e;p++){const u=p/e;s[p]=this.getTangentAt(u,new le)}r[0]=new le,a[0]=new le;let o=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=o&&(o=d,i.set(1,0,0)),h<=o&&(o=h,i.set(0,1,0)),f<=o&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const u=Math.acos(Bt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,u))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Bt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class uf extends ls{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new ft){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=o-this.aY;c=f*d-p*h+this.aX,o=f*h+p*d+this.aY}return i.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cp extends uf{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let n=0,e=0,t=0,i=0;function s(r,a,l,c){n=r,e=l,t=-3*r+3*a-2*l-c,i=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,d,h){let f=(a-r)/o-(l-r)/(o+d)+(l-a)/d,p=(l-a)/d-(c-a)/(d+h)+(c-l)/h;f*=d,p*=d,s(a,l,f,p)},calc:function(r){const a=r*r,l=a*r;return n+e*r+t*a+i*l}}}const hu=new le,pu=new le,el=new Ic,tl=new Ic,nl=new Ic;class df extends ls{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new le){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,d;this.closed||l>0?o=s[(l-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),o=pu);const h=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=hu),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(o.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),el.initNonuniformCatmullRom(o.x,h.x,f.x,d.x,u,_,g),tl.initNonuniformCatmullRom(o.y,h.y,f.y,d.y,u,_,g),nl.initNonuniformCatmullRom(o.z,h.z,f.z,d.z,u,_,g)}else this.curveType==="catmullrom"&&(el.initCatmullRom(o.x,h.x,f.x,d.x,this.tension),tl.initCatmullRom(o.y,h.y,f.y,d.y,this.tension),nl.initCatmullRom(o.z,h.z,f.z,d.z,this.tension));return i.set(el.calc(c),tl.calc(c),nl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mu(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*l+r*n+t}function up(n,e){const t=1-n;return t*t*e}function dp(n,e){return 2*(1-n)*n*e}function fp(n,e){return n*n*e}function jr(n,e,t,i){return up(n,e)+dp(n,t)+fp(n,i)}function hp(n,e){const t=1-n;return t*t*t*e}function pp(n,e){const t=1-n;return 3*t*t*n*e}function mp(n,e){return 3*(1-n)*n*n*e}function gp(n,e){return n*n*n*e}function Zr(n,e,t,i,s){return hp(n,e)+pp(n,t)+mp(n,i)+gp(n,s)}class xp extends ls{constructor(e=new ft,t=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ft){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Zr(e,s.x,r.x,a.x,l.x),Zr(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vp extends ls{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Zr(e,s.x,r.x,a.x,l.x),Zr(e,s.y,r.y,a.y,l.y),Zr(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _p extends ls{constructor(e=new ft,t=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ft){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ft){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bp extends ls{constructor(e=new le,t=new le){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yp extends ls{constructor(e=new ft,t=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ft){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends ls{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y),jr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ft){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(mu(l,c.x,o.x,d.x,h.x),mu(l,c.y,o.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ft().fromArray(s))}return this}}var wp=Object.freeze({__proto__:null,ArcCurve:cp,CatmullRomCurve3:df,CubicBezierCurve:xp,CubicBezierCurve3:vp,EllipseCurve:uf,LineCurve:_p,LineCurve3:bp,QuadraticBezierCurve:yp,QuadraticBezierCurve3:ff,SplineCurve:Mp});class ns extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),o=l+1,d=c+1,h=e/l,f=t/c,p=[],u=[],_=[],g=[];for(let m=0;m<d;m++){const M=m*f-a;for(let C=0;C<o;C++){const v=C*h-r;u.push(v,-M,0),_.push(0,0,1),g.push(C/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<l;M++){const C=M+o*m,v=M+o*(m+1),S=M+1+o*(m+1),E=M+1+o*m;p.push(C,v,E),p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class es extends gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let o=0;const d=[],h=new le,f=new le,p=[],u=[],_=[],g=[];for(let m=0;m<=i;m++){const M=[],C=m/i,v=a+C*l,S=e*Math.cos(v),E=Math.sqrt(e*e-S*S);let b=0;m===0&&a===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){const L=A/t,I=s+L*r;h.x=-E*Math.cos(I),h.y=S,h.z=E*Math.sin(I),u.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(L+b,1-C),M.push(o++)}d.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const C=d[m][M+1],v=d[m][M],S=d[m+1][M],E=d[m+1][M+1];(m!==0||a>0)&&p.push(C,v,E),(m!==i-1||c<Math.PI)&&p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dc extends gn{constructor(e=new ff(new le(-1,-1,0),new le(-1,1,0),new le(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const l=new le,c=new le,o=new ft;let d=new le;const h=[],f=[],p=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function _(){for(let C=0;C<t;C++)g(C);g(r===!1?t:0),M(),m()}function g(C){d=e.getPointAt(C/t,d);const v=a.normals[C],S=a.binormals[C];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,A=Math.sin(b),L=-Math.cos(b);c.x=L*v.x+A*S.x,c.y=L*v.y+A*S.y,c.z=L*v.z+A*S.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=d.x+i*c.x,l.y=d.y+i*c.y,l.z=d.z+i*c.z,h.push(l.x,l.y,l.z)}}function m(){for(let C=1;C<=t;C++)for(let v=1;v<=s;v++){const S=(s+1)*(C-1)+(v-1),E=(s+1)*C+(v-1),b=(s+1)*C+v,A=(s+1)*(C-1)+v;u.push(S,E,A),u.push(E,b,A)}}function M(){for(let C=0;C<=t;C++)for(let v=0;v<=s;v++)o.x=C/t,o.y=v/s,p.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Dc(new wp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function br(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(gu(s))s.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gu(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=br(n[t]);for(const s in i)e[s]=i[s]}return e}function gu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}const Ep={clone:br,merge:Gn};var Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ms extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new le().fromArray(s.value);break;case"v4":this.uniforms[i].value=new on().fromArray(s.value);break;case"m3":this.uniforms[i].value=new It().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rp extends Ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _n extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cp extends Mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pp extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kp extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zc extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Lp extends zc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const il=new Xt,xu=new le,vu=new le;class pf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===so||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lo=new le,Io=new An,Pi=new le;class mf extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,Io,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Io,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lo,Io,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Io,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ms=new le,_u=new ft,bu=new ft;class ei extends mf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,_u,bu),t.subVectors(bu,_u)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ip extends pf{constructor(){super(new ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ha*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class gf extends zc{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ip}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Dp extends pf{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}}class xf extends zc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vf extends mf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const tr=-90,nr=1;class sc extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ei(tr,nr,e,t);s.layers=this.layers,this.add(s);const r=new ei(tr,nr,e,t);r.layers=this.layers,this.add(r);const a=new ei(tr,nr,e,t);a.layers=this.layers,this.add(a);const l=new ei(tr,nr,e,t);l.layers=this.layers,this.add(l);const c=new ei(tr,nr,e,t);c.layers=this.layers,this.add(c);const o=new ei(tr,nr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(const o of t)this.remove(o);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,o,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class zp extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function yu(n,e,t,i){const s=Np(i);switch(t){case Yd:return n*e;case Tc:return n*e/s.components*s.byteLength;case va:return n*e/s.components*s.byteLength;case Os:return n*e*2/s.components*s.byteLength;case Ac:return n*e*2/s.components*s.byteLength;case Kd:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Rc:return n*e*4/s.components*s.byteLength;case $o:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:case kl:return Math.max(n,16)*Math.max(e,8)/4;case Rl:case Pl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Il:case zl:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:case aa:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case la:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(n){switch(n){case $n:case Wd:return{byteLength:1,components:1};case io:case Xd:case Ri:return{byteLength:2,components:1};case Sc:case Ec:return{byteLength:2,components:4};case Ai:case wc:case ni:return{byteLength:4,components:1};case qd:case $d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);function _f(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Up(n){const e=new WeakMap;function t(l,c){const o=l.array,d=l.usage,h=o.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,o,d),l.onUploadCallback();let p;if(o instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=n.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=n.SHORT;else if(o instanceof Uint32Array)p=n.UNSIGNED_INT;else if(o instanceof Int32Array)p=n.INT;else if(o instanceof Int8Array)p=n.BYTE;else if(o instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,o){const d=c.array,h=c.updateRanges;if(n.bindBuffer(o,l),h.length===0)n.bufferSubData(o,0,d);else{h.sort((p,u)=>p.start-u.start);let f=0;for(let p=1;p<h.length;p++){const u=h[f],_=h[p];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,u=h.length;p<u;p++){const _=h[p];n.bufferSubData(o,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,og=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:Gp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:$p,begin_vertex:Yp,beginnormal_vertex:Kp,bsdfs:Jp,iridescence_fragment:jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:h0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:b0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:w0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:E0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:k0,lights_phong_fragment:L0,lights_phong_pars_fragment:I0,lights_physical_fragment:D0,lights_physical_pars_fragment:z0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:$0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:K0,morphinstance_vertex:J0,morphcolor_vertex:j0,morphnormal_vertex:Z0,morphtarget_pars_vertex:Q0,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:hm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:bm,shadowmap_vertex:ym,shadowmask_pars_fragment:Mm,skinbase_vertex:wm,skinning_pars_vertex:Sm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:km,transmission_pars_fragment:Lm,uv_pars_fragment:Im,uv_pars_vertex:Dm,uv_vertex:zm,worldpos_vertex:Nm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:Gm,cube_frag:Hm,depth_vert:Vm,depth_frag:Wm,distance_vert:Xm,distance_frag:qm,equirect_vert:$m,equirect_frag:Ym,linedashed_vert:Km,linedashed_frag:Jm,meshbasic_vert:jm,meshbasic_frag:Zm,meshlambert_vert:Qm,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:og,meshphysical_vert:ag,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:hg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},rt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Fi={basic:{uniforms:Gn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Gn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Gn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Gn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Gn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Gn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Gn([rt.points,rt.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Gn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Gn([rt.common,rt.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Gn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Gn([rt.sprite,rt.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Gn([rt.common,rt.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Gn([rt.lights,rt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Fi.physical={uniforms:Gn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const Do={r:0,b:0,g:0},xg=new Xt,bf=new It;bf.set(-1,0,0,0,1,0,0,0,1);function vg(n,e,t,i,s,r){const a=new Mt(0);let l=s===!0?0:1,c,o,d=null,h=0,f=null;function p(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){const v=M.backgroundBlurriness>0;C=e.get(C,v)}return C}function u(M){let C=!1;const v=p(M);v===null?g(a,l):v&&v.isColor&&(g(v,1),C=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,C){const v=p(C);v&&v.isCubeTexture?(o===void 0&&(o=new Pt(new Yt(1,1,1),new Ms({name:"BackgroundCubeMaterial",uniforms:br(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(S,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(C.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(bf),o.material.toneMapped=Gt.getTransfer(v.colorSpace)!==Qt,(d!==v||h!==v.version||f!==n.toneMapping)&&(o.material.needsUpdate=!0,d=v,h=v.version,f=n.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Pt(new ns(2,2),new Ms({name:"BackgroundMaterial",uniforms:br(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(v.colorSpace)!==Qt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,C){M.getRGB(Do,hf(n)),t.buffers.color.setClear(Do.r,Do.g,Do.b,C,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),l=C,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:u,addToRenderList:_,dispose:m}}function _g(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function l(F,D,K,U,$){let oe=!1;const Q=h(F,U,K,D);r!==Q&&(r=Q,o(r.object)),oe=p(F,U,K,$),oe&&u(F,U,K,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,v(F,D,K,U),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return n.createVertexArray()}function o(F){return n.bindVertexArray(F)}function d(F){return n.deleteVertexArray(F)}function h(F,D,K,U){const $=U.wireframe===!0;let oe=i[D.id];oe===void 0&&(oe={},i[D.id]=oe);const Q=F.isInstancedMesh===!0?F.id:0;let Ce=oe[Q];Ce===void 0&&(Ce={},oe[Q]=Ce);let te=Ce[K.id];te===void 0&&(te={},Ce[K.id]=te);let be=te[$];return be===void 0&&(be=f(c()),te[$]=be),be}function f(F){const D=[],K=[],U=[];for(let $=0;$<t;$++)D[$]=0,K[$]=0,U[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:K,attributeDivisors:U,object:F,attributes:{},index:null}}function p(F,D,K,U){const $=r.attributes,oe=D.attributes;let Q=0;const Ce=K.getAttributes();for(const te in Ce)if(Ce[te].location>=0){const _e=$[te];let Le=oe[te];if(Le===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(Le=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(Le=F.instanceColor)),_e===void 0||_e.attribute!==Le||Le&&_e.data!==Le.data)return!0;Q++}return r.attributesNum!==Q||r.index!==U}function u(F,D,K,U){const $={},oe=D.attributes;let Q=0;const Ce=K.getAttributes();for(const te in Ce)if(Ce[te].location>=0){let _e=oe[te];_e===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(_e=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(_e=F.instanceColor));const Le={};Le.attribute=_e,_e&&_e.data&&(Le.data=_e.data),$[te]=Le,Q++}r.attributes=$,r.attributesNum=Q,r.index=U}function _(){const F=r.newAttributes;for(let D=0,K=F.length;D<K;D++)F[D]=0}function g(F){m(F,0)}function m(F,D){const K=r.newAttributes,U=r.enabledAttributes,$=r.attributeDivisors;K[F]=1,U[F]===0&&(n.enableVertexAttribArray(F),U[F]=1),$[F]!==D&&(n.vertexAttribDivisor(F,D),$[F]=D)}function M(){const F=r.newAttributes,D=r.enabledAttributes;for(let K=0,U=D.length;K<U;K++)D[K]!==F[K]&&(n.disableVertexAttribArray(K),D[K]=0)}function C(F,D,K,U,$,oe,Q){Q===!0?n.vertexAttribIPointer(F,D,K,$,oe):n.vertexAttribPointer(F,D,K,U,$,oe)}function v(F,D,K,U){_();const $=U.attributes,oe=K.getAttributes(),Q=D.defaultAttributeValues;for(const Ce in oe){const te=oe[Ce];if(te.location>=0){let be=$[Ce];if(be===void 0&&(Ce==="instanceMatrix"&&F.instanceMatrix&&(be=F.instanceMatrix),Ce==="instanceColor"&&F.instanceColor&&(be=F.instanceColor)),be!==void 0){const _e=be.normalized,Le=be.itemSize,Oe=e.get(be);if(Oe===void 0)continue;const ie=Oe.buffer,ze=Oe.type,Fe=Oe.bytesPerElement,Xe=ze===n.INT||ze===n.UNSIGNED_INT||be.gpuType===wc;if(be.isInterleavedBufferAttribute){const Ge=be.data,je=Ge.isInterleavedBuffer===!0?Ge.stride:Ge.itemSize,mt=be.offset;if(Ge.isInstancedInterleavedBuffer||Ge.isInstancedBufferAttribute){for(let Ye=0;Ye<te.locationSize;Ye++)m(te.location+Ye,Ge.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ge.meshPerAttribute*Ge.count)}else for(let Ye=0;Ye<te.locationSize;Ye++)g(te.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Ye=0;Ye<te.locationSize;Ye++)C(te.location+Ye,Le/te.locationSize,ze,_e,je*Fe,(mt+Le/te.locationSize*Ye)*Fe,Xe)}else{if(be.isInstancedBufferAttribute){for(let Ge=0;Ge<te.locationSize;Ge++)m(te.location+Ge,be.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ge=0;Ge<te.locationSize;Ge++)g(te.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Ge=0;Ge<te.locationSize;Ge++)C(te.location+Ge,Le/te.locationSize,ze,_e,Le*Fe,Le/te.locationSize*Ge*Fe,Xe)}}else if(Q!==void 0){const _e=Q[Ce];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(te.location,_e);break;case 3:n.vertexAttrib3fv(te.location,_e);break;case 4:n.vertexAttrib4fv(te.location,_e);break;default:n.vertexAttrib1fv(te.location,_e)}}}}M()}function S(){L();for(const F in i){const D=i[F];for(const K in D){const U=D[K];for(const $ in U){const oe=U[$];for(const Q in oe)d(oe[Q].object),delete oe[Q];delete U[$]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;const D=i[F.id];for(const K in D){const U=D[K];for(const $ in U){const oe=U[$];for(const Q in oe)d(oe[Q].object),delete oe[Q];delete U[$]}}delete i[F.id]}function b(F){for(const D in i){const K=i[D];for(const U in K){const $=K[U];if($[F.id]===void 0)continue;const oe=$[F.id];for(const Q in oe)d(oe[Q].object),delete oe[Q];delete $[F.id]}}}function A(F){for(const D in i){const K=i[D],U=F.isInstancedMesh===!0?F.id:0,$=K[U];if($!==void 0){for(const oe in $){const Q=$[oe];for(const Ce in Q)d(Q[Ce].object),delete Q[Ce];delete $[oe]}delete K[U],Object.keys(K).length===0&&delete i[D]}}}function L(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function bg(n,e,t){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),t.update(o,i,1)}function a(c,o,d){d!==0&&(n.drawArraysInstanced(i,c,o,d),t.update(o,i,d))}function l(c,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,d);let f=0;for(let p=0;p<d;p++)f+=o[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function yg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==ii&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){const A=b===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==$n&&b!==ni&&!A&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const d=c(o);d!==o&&(At("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:v,maxSamples:S,samples:E}}function Mg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new vs,l=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const u=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||u===null||u.length===0||r&&!g)r?d(null):o();else{const M=r?0:i,C=M*4;let v=m.clippingState||null;c.value=v,v=d(u,f,C,p);for(let S=0;S!==C;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,p,u){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,u!==!0||g===null){const m=p+_*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,v=p;C!==_;++C,v+=4)a.copy(h[C]).applyMatrix4(M,l),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class Nc extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new af(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Ms({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:fr});r.uniforms.tEquirect.value=t;const a=new Pt(s,r),l=t.minFilter;return t.minFilter===rs&&(t.minFilter=Yn),new sc(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Mu=256,wg=3,Sg=20,yf=256,Mf=16,Eg=3,Tg=new le,Ag=new Mt;class ro{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sc(1,10,null),this._boxMesh=new Pt(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:l=Tg}=r,c=this._renderer;this._setSize(a);const o=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Ag));const g=new sc(i,s,d);return g.position.copy(l),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=u,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mu,Rh(e))}_fromTexture(e,t){e.mapping===mr||e.mapping===no?this._setSize(e.image.length===0?Mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=wu(e,!1,!1),i=Math.log2(e)-wg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mr||e.mapping===no?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mf);for(let a=0;a<=i;a++){const l=ro.lodToRoughness(a,i);if(a>i-Eg)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(yf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function wu(n,e,t){return new Nc(n,{minFilter:rs,generateMipmaps:e,type:Ri,colorSpace:ua,depthBuffer:t})}function ao(n,e,t){return new Ms({name:n,uniforms:e,vertexShader:Ut.cube_vert,fragmentShader:t,side:Wn,blending:fr,depthTest:!1,depthWrite:!1})}function Rg(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function Cg(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mf}},`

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
	`)}function Pg(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function Su(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Ea||p===Ta)if(e.has(f)){const u=e.get(f).texture;return l(u,f.mapping)}else{const u=f.image;if(u&&u.height>0){const _=new Nc(u.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",o),l(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,u=p===Ea||p===Ta,_=p===mr||p===no;if(u||_){let g=t.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ro(n)),g=u?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const M=f.image;return u&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new ro(n)),g=u?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function l(f,p){return p===Ea?f.mapping=mr:p===Ta&&(f.mapping=no),f}function c(f){let p=0;const u=6;for(let _=0;_<u;_++)f[_]!==void 0&&p++;return p===u}function o(f){const p=f.target;p.removeEventListener("dispose",o);const u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function d(f){const p=f.target;p.removeEventListener("dispose",d);const u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Lg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&jo("WebGLRenderer: "+i+" extension not supported."),s}}}function Ig(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);const _=r.get(u);_&&(e.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(u){const _=u.attributes;for(const g in _)e.update(_[g],n.ARRAY_BUFFER)}function h(u){const _=u.index,g=u.attributes.position;let m=0;if(g===void 0)return;const M=_!==null?_.array.length:g.array.length/3-1,C=g.count>=65535?of:rf,v=new C(Math.ceil(M/3)*6,1),S=v.array;if(_!==null){const b=_.array;m=_.version;for(let A=0,L=0;A<M;A+=3){const I=b[A+0],F=b[A+1],D=b[A+2];S[L++]=I,S[L++]=F,S[L++]=F,S[L++]=D,S[L++]=D,S[L++]=I}}else{m=g.version;for(let b=0,A=0;b<M;b+=3){const L=b+0,I=b+1,F=b+2;S[A++]=L,S[A++]=I,S[A++]=I,S[A++]=F,S[A++]=F,S[A++]=L}}v.version=m;const E=r.get(u);E&&e.remove(E),r.set(u,v)}function f(u){const _=r.get(u);if(_){const g=u.index;g!==null&&_.version<g.version&&h(u)}else h(u);return r.get(u)}function p(){for(const u in s){const _=s[u].deref();_!==void 0&&c(_)}}return{get:o,update:d,getWireframeAttribute:f,dispose:p}}function Dg(n,e,t){let i;function s(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function o(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function d(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let _=0;for(let g=0;g<p;g++)_+=f[g];t.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=d}function zg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ng(n,e,t){const i=new WeakMap,s=new on;function r(a,l,c){const o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(l);if(f===void 0||f.count!==h){let L=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const p=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let C=0;p===!0&&(C=1),u===!0&&(C=2),_===!0&&(C=3);let v=l.attributes.position.count*C,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*S*4*h),b=new ef(E,v,S,h);b.type=ni,b.needsUpdate=!0;const A=C*4;for(let I=0;I<h;I++){const F=g[I],D=m[I],K=M[I],U=v*S*4*I;for(let $=0;$<F.count;$++){const oe=$*A;p===!0&&(s.fromBufferAttribute(F,$),E[U+oe+0]=s.x,E[U+oe+1]=s.y,E[U+oe+2]=s.z,E[U+oe+3]=0),u===!0&&(s.fromBufferAttribute(D,$),E[U+oe+4]=s.x,E[U+oe+5]=s.y,E[U+oe+6]=s.z,E[U+oe+7]=0),_===!0&&(s.fromBufferAttribute(K,$),E[U+oe+8]=s.x,E[U+oe+9]=s.y,E[U+oe+10]=s.z,E[U+oe+11]=K.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new ft(v,S)},i.set(l,f),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<o.length;_++)p+=o[_];const u=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ug(n,e,t,i,s){let r=new WeakMap;function a(o){const d=s.render.frame,h=o.geometry,f=e.get(o,h);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==d&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){const p=o.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function l(){r=new WeakMap}function c(o){const d=o.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}const Fg={[Nd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[Od]:"ACES_FILMIC_TONE_MAPPING",[Gd]:"AGX_TONE_MAPPING",[Hd]:"NEUTRAL_TONE_MAPPING",[Bd]:"CUSTOM_TONE_MAPPING"};function Og(n,e,t,i,s,r){const a=new Kn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,o=null;const d=new gn;d.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new zt([0,2,0,0,2,0],2));const h=new Rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pt(d,h),p=new vf(-1,1,1,-1,0,1);let u=null,_=null,g=!1,m,M=null,C=[],v=!1;this.setSize=function(S,E){a.setSize(S,E),l!==null&&l.setSize(S,E),c!==null&&c.setSize(S,E);for(let b=0;b<C.length;b++){const A=C[b];A.setSize&&A.setSize(S,E)}},this.setEffects=function(S){C=S,v=C.length>0&&C[0].isRenderPass===!0;const E=a.width,b=a.height;C.length>0&&l===null&&(l=new Kn(E,b,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),c=new Kn(E,b,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&C.some(L=>L.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&o===null&&(o=new _r(E,b),r===!0&&(o.format=_s,o.type=xr)),a.dispose(),a.depthTexture=A?o:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let L=0;L<C.length;L++){const I=C[L];I.setSize&&I.setSize(E,b),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(S,E){if(g||S.toneMapping===Hi&&C.length===0)return!1;if(M=E,E!==null){const b=E.width,A=E.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Hi,!0},this.hasRenderPass=function(){return v},this.end=function(S,E){S.toneMapping=m,g=!0;let b=a,A=l;for(let L=0;L<C.length;L++){const I=C[L];I.enabled!==!1&&(I.render(S,A,b,E),I.needsSwap!==!1&&(b=A,A=A===l?c:l))}if(u!==S.outputColorSpace||_!==S.toneMapping){u=S.outputColorSpace,_=S.toneMapping,h.defines={},Gt.getTransfer(u)===Qt&&(h.defines.SRGB_TRANSFER="");const L=Fg[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(M),S.render(f,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const wf=new kn,Sf=new _r(1,1),Ef=new lf(1),Tf=new ef,Af=new Nh,Rf=new af,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function wr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ba(n,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function Hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function Vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function Wg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Mn(t,i)}}function Xg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),Mn(t,i)}}function qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),Mn(t,i)}}function $g(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function Jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function jg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function ya(n){return n.version===0&&(n.compareFunction=Zd,n.needsUpdate=!0),n}function tx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ya(Sf):r=wf,t.setTexture2D(e||r,s)}function nx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Af,s)}function ix(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ya(Ef):r=Rf,t.setTextureCube(e||r,s)}function sx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tf,s)}function rx(n){switch(n){case 5126:return Bg;case 35664:return Gg;case 35665:return Hg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return $g;case 35667:case 35671:return Yg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Zg;case 36295:return Qg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(n,e){n.uniform1fv(this.addr,e)}function ax(n,e){const t=wr(e,this.size,2);n.uniform2fv(this.addr,t)}function lx(n,e){const t=wr(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){const t=wr(e,this.size,4);n.uniform4fv(this.addr,t)}function ux(n,e){const t=wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dx(n,e){const t=wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fx(n,e){const t=wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hx(n,e){n.uniform1iv(this.addr,e)}function px(n,e){n.uniform2iv(this.addr,e)}function mx(n,e){n.uniform3iv(this.addr,e)}function gx(n,e){n.uniform4iv(this.addr,e)}function xx(n,e){n.uniform1uiv(this.addr,e)}function vx(n,e){n.uniform2uiv(this.addr,e)}function _x(n,e){n.uniform3uiv(this.addr,e)}function bx(n,e){n.uniform4uiv(this.addr,e)}function yx(n,e,t){const i=this.cache,s=e.length,r=ba(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ya(Sf):a=wf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Mx(n,e,t){const i=this.cache,s=e.length,r=ba(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function wx(n,e,t){const i=this.cache,s=e.length,r=ba(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ya(Ef):a=Rf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Sx(n,e,t){const i=this.cache,s=e.length,r=ba(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function Ex(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return hx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Sx}}class Tx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}}class Ax{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ex(t.type)}}class Rx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function ku(n,e){n.seq.push(e),n.map[e.id]=e}function Cx(n,e,t){const i=n.name,s=i.length;for(sl.lastIndex=0;;){const r=sl.exec(i),a=sl.lastIndex;let l=r[1];const c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){ku(t,o===void 0?new Tx(l,n,e):new Ax(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new Rx(l),ku(t,h)),t=h}}}class Qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);Cx(l,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Lu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Px=37297;let kx=0;function Lx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const Iu=new It;function Ix(n){Gt._getMatrix(Iu,Gt.workingColorSpace,n);const e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(n)){case da:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Du(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Lx(n.getShaderSource(e),l)}else return r}function Dx(n,e){const t=Ix(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zx={[Nd]:"Linear",[Ud]:"Reinhard",[Fd]:"Cineon",[Od]:"ACESFilmic",[Gd]:"AgX",[Hd]:"Neutral",[Bd]:"Custom"};function Nx(n,e){const t=zx[e];return t===void 0?(At("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zo=new le;function Ux(){Gt.getLuminanceCoefficients(zo);const n=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Ox(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Wr(n){return n!==""}function zu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(n){return n.replace(Gx,Hx)}function Hx(n,e){const t=Ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rc(t)}const Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(Vx,Wx)}function Wx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Xx={[Kr]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function qx(n){return Xx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $x={[no]:"ENVMAP_MODE_REFRACTION"};function Yx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$x[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kx={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[fh]:"ENVMAP_BLENDING_ADD"};function Jx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[n.combine]||"ENVMAP_BLENDING_NONE"}function jx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=qx(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Yx(t),h=Jx(t),f=Fx(t),p=Ox(r),u=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(_=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Ut.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,Dx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=rc(a),a=zu(a,t),a=Nu(a,t),l=rc(l),l=zu(l,t),l=Nu(l,t),a=Uu(a),l=Uu(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=m+_+a,C=m+g+l,v=Lu(s,s.VERTEX_SHADER,M),S=Lu(s,s.FRAGMENT_SHADER,C);s.attachShader(u,v),s.attachShader(u,S),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function E(I){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(u)||"",D=s.getShaderInfoLog(v)||"",K=s.getShaderInfoLog(S)||"",U=F.trim(),$=D.trim(),oe=K.trim();let Q=!0,Ce=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,v,S);else{const te=Du(s,v,"vertex"),be=Du(s,S,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+te+`
`+be)}else U!==""?At("WebGLProgram: Program Info Log:",U):($===""||oe==="")&&(Ce=!1);Ce&&(I.diagnostics={runnable:Q,programLog:U,vertexShader:{log:$,prefix:_},fragmentShader:{log:oe,prefix:g}})}s.deleteShader(v),s.deleteShader(S),b=new Qo(s,u),A=Bx(s,u)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(u,Px)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kx++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=S,this}let Zx=0;class Qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new e1(e),t.set(e,i)),i}}class e1{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}}function t1(n){return n===Os||n===aa||n===la}function n1(n,e,t,i,s,r){const a=new tf,l=new Qx,c=new Set,o=[],d=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function u(b,A,L,I,F,D){const K=I.fog,U=F.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Q=e.get(b.envMap||$,oe),Ce=f[b.type];let te=i.precision;b.precision!==null&&(te=i.getMaxPrecision(b.precision),te!==b.precision&&At("WebGLProgram.getParameters:",b.precision,"not supported, using",te,"instead."));const be=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_e=be!==void 0?be.length:0;let Le=0;U.morphAttributes.position!==void 0&&(Le=1),U.morphAttributes.normal!==void 0&&(Le=2),U.morphAttributes.color!==void 0&&(Le=3);let Oe,ie,ze,Fe;if(Ce){const Re=Fi[Ce];Oe=Re.vertexShader,ie=Re.fragmentShader}else{Oe=b.vertexShader,ie=b.fragmentShader;const Re=l.getVertexShaderStage(b),et=l.getFragmentShaderStage(b);l.update(b,Re,et),ze=Re.id,Fe=et.id}const Xe=n.getRenderTarget(),Ge=n.state.buffers.depth.getReversed(),je=F.isInstancedMesh===!0,mt=F.isBatchedMesh===!0,Ye=!!b.map,xt=!!b.matcap,ht=!!Q,at=ht&&Q.isPMREMTexture===!0,St=!!b.aoMap,vt=!!b.lightMap,Nt=!!b.bumpMap&&b.wireframe===!1,Tt=!!b.normalMap,nn=!!b.displacementMap,We=!!b.emissiveMap,Ke=!!b.metalnessMap,ut=!!b.roughnessMap,dt=b.anisotropy>0,se=b.clearcoat>0,Ot=b.diffuseRoughness>0,pt=b.dispersion>0,lt=b.retroreflectivity>0,qe=b.iridescence>0,Rt=b.sheen>0,H=b.transmission>0,J=dt&&!!b.anisotropyMap,k=se&&!!b.clearcoatMap,P=se&&!!b.clearcoatNormalMap,q=se&&!!b.clearcoatRoughnessMap,Me=Ot&&!!b.diffuseRoughnessMap,he=qe&&!!b.iridescenceMap,Pe=qe&&!!b.iridescenceThicknessMap,Ne=Rt&&!!b.sheenColorMap,Se=Rt&&!!b.sheenRoughnessMap,ke=!!b.specularMap,R=!!b.specularColorMap,T=!!b.specularIntensityMap,B=H&&!!b.transmissionMap,Y=H&&!!b.thicknessMap,Z=!!b.gradientMap,ge=!!b.alphaMap,me=b.alphaTest>0,ue=!!b.alphaHash,Te=!!b.extensions;let Ae=Hi;b.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(Ae=n.toneMapping);const He=at?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,$e={shaderID:Ce,shaderType:b.type,shaderName:b.name,vertexShader:Oe,fragmentShader:ie,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:te,batching:mt,batchingColor:mt&&F._colorsTexture!==null,instancing:je,instancingColor:je&&F.instanceColor!==null,instancingMorph:je&&F.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ye,matcap:xt,envMap:ht,envMapMode:ht&&Q.mapping,envMapPMREM:at,envMapMaxLod:at?He.length-1:null,envMapSize:at?He[0].width:null,aoMap:St,lightMap:vt,bumpMap:Nt,normalMap:Tt,displacementMap:nn,emissiveMap:We,normalMapObjectSpace:Tt&&b.normalMapType===mh,normalMapTangentSpace:Tt&&b.normalMapType===ca,packedNormalMap:Tt&&b.normalMapType===ca&&t1(b.normalMap.format),metalnessMap:Ke,roughnessMap:ut,anisotropy:dt,anisotropyMap:J,clearcoat:se,clearcoatMap:k,clearcoatNormalMap:P,clearcoatRoughnessMap:q,diffuseRoughness:Ot,diffuseRoughnessMap:Me,dispersion:pt,retroreflection:lt,iridescence:qe,iridescenceMap:he,iridescenceThicknessMap:Pe,sheen:Rt,sheenColorMap:Ne,sheenRoughnessMap:Se,specularMap:ke,specularColorMap:R,specularIntensityMap:T,transmission:H,transmissionMap:B,thicknessMap:Y,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Jr&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:me,alphaHash:ue,combine:b.combine,mapUv:Ye&&p(b.map.channel),aoMapUv:St&&p(b.aoMap.channel),lightMapUv:vt&&p(b.lightMap.channel),bumpMapUv:Nt&&p(b.bumpMap.channel),normalMapUv:Tt&&p(b.normalMap.channel),displacementMapUv:nn&&p(b.displacementMap.channel),emissiveMapUv:We&&p(b.emissiveMap.channel),metalnessMapUv:Ke&&p(b.metalnessMap.channel),roughnessMapUv:ut&&p(b.roughnessMap.channel),anisotropyMapUv:J&&p(b.anisotropyMap.channel),clearcoatMapUv:k&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(b.sheenRoughnessMap.channel),specularMapUv:ke&&p(b.specularMap.channel),specularColorMapUv:R&&p(b.specularColorMap.channel),specularIntensityMapUv:T&&p(b.specularIntensityMap.channel),transmissionMapUv:B&&p(b.transmissionMap.channel),thicknessMapUv:Y&&p(b.thicknessMap.channel),alphaMapUv:ge&&p(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Tt||dt),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Ye||ge),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&Tt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ge,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Le,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ye&&b.map.isVideoTexture===!0&&Gt.getTransfer(b.map.colorSpace)===Qt,decodeVideoTextureEmissive:We&&b.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(b.emissiveMap.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ts,flipSided:b.side===Wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function _(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)A.push(L),A.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(g(A,b),m(A,b),A.push(n.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function g(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapPMREM),b.push(A.envMapMaxLod),b.push(A.envMapSize),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.diffuseRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.numSunLights),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numSunLightShadows),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.numLightProbeGrids),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function m(b,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function M(b){const A=f[b.type];let L;if(A){const I=Fi[A];L=Ep.clone(I.uniforms)}else L=b.uniforms;return L}function C(b,A){let L=d.get(A);return L!==void 0?++L.usedTimes:(L=new jx(n,A,b,s),o.push(L),d.set(A,L)),L}function v(b){if(--b.usedTimes===0){const A=o.indexOf(b);o[A]=o[o.length-1],o.pop(),d.delete(b.cacheKey),b.destroy()}}function S(b){l.remove(b)}function E(){l.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:M,acquireProgram:C,releaseProgram:v,releaseShaderCache:S,programs:o,dispose:E}}function i1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function s1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ou(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,u,_,g,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:p,material:u,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=u,M.materialVariant=a(f),M.groupOrder=_,M.renderOrder=f.renderOrder,M.z=g,M.group=m),e++,M}function c(f,p,u,_,g,m,M){M.reversedDepth===!0&&(g=-g);const C=l(f,p,u,_,g,m);u.transmission>0?i.push(C):u.transparent===!0?s.push(C):t.push(C)}function o(f,p,u,_,g,m){const M=l(f,p,u,_,g,m);u.transmission>0?i.unshift(M):u.transparent===!0?s.unshift(M):t.unshift(M)}function d(f,p){t.length>1&&t.sort(f||s1),i.length>1&&i.sort(p||Ou),s.length>1&&s.sort(p||Ou)}function h(){for(let f=e,p=n.length;f<p;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:h,sort:d}}function r1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Bu,n.set(i,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function o1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Mt};break;case"SpotLight":t={position:new le,direction:new le,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new le,halfWidth:new le,halfHeight:new le};break}return n[e.id]=t,t}}}function a1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let l1=0;function c1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function u1(n){const e=new o1,t=a1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new le);const s=new le,r=new Xt,a=new Xt;function l(o){let d=0,h=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,u=0,_=0,g=0,m=0,M=0,C=0,v=0,S=0,E=0,b=0,A=0,L=0,I=0;o.sort(c1);for(let D=0,K=o.length;D<K;D++){const U=o[D],$=U.color,oe=U.intensity,Q=U.distance;let Ce=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Os?Ce=U.shadow.map.texture:Ce=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=$.r*oe,h+=$.g*oe,f+=$.b*oe;else if(U.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(U.sh.coefficients[te],oe);I++}else if(U.isSunLight){const te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const be=U.shadow,_e=t.get(U);_e.shadowIntensity=be.intensity,_e.shadowBias=be.bias,_e.shadowNormalBias=be.normalBias,_e.shadowRadius=be.radius,_e.shadowMapSize.copy(be.mapSize).multiply(be.getFrameExtents()),i.sunShadow[u]=_e,i.sunShadowMap[u]=Ce;const Le=be.getViewportCount();for(let Oe=0;Oe<Le;Oe++)i.sunShadowMatrix[_+Oe]=be.getMatrix(Oe),i.sunShadowCascade[_+Oe]=be._cascadeData[Oe];_+=Le,u++}i.sun[p]=te,p++}else if(U.isDirectionalLight){const te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const be=U.shadow,_e=t.get(U);_e.shadowIntensity=be.intensity,_e.shadowBias=be.bias,_e.shadowNormalBias=be.normalBias,_e.shadowRadius=be.radius,_e.shadowMapSize=be.mapSize,i.directionalShadow[g]=_e,i.directionalShadowMap[g]=Ce,i.directionalShadowMatrix[g]=U.shadow.matrix,S++}i.directional[g]=te,g++}else if(U.isSpotLight){const te=e.get(U);te.position.setFromMatrixPosition(U.matrixWorld),te.color.copy($).multiplyScalar(oe),te.distance=Q,te.coneCos=Math.cos(U.angle),te.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),te.decay=U.decay,i.spot[M]=te;const be=U.shadow;if(U.map&&(i.spotLightMap[A]=U.map,A++,be.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[M]=be.matrix,U.castShadow){const _e=t.get(U);_e.shadowIntensity=be.intensity,_e.shadowBias=be.bias,_e.shadowNormalBias=be.normalBias,_e.shadowRadius=be.radius,_e.shadowMapSize=be.mapSize,i.spotShadow[M]=_e,i.spotShadowMap[M]=Ce,b++}M++}else if(U.isRectAreaLight){const te=e.get(U);te.color.copy($).multiplyScalar(oe),te.halfWidth.set(U.width*.5,0,0),te.halfHeight.set(0,U.height*.5,0),i.rectArea[C]=te,C++}else if(U.isPointLight){const te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),te.distance=U.distance,te.decay=U.decay,U.castShadow){const be=U.shadow,_e=t.get(U);_e.shadowIntensity=be.intensity,_e.shadowBias=be.bias,_e.shadowNormalBias=be.normalBias,_e.shadowRadius=be.radius,_e.shadowMapSize=be.mapSize,_e.shadowCameraNear=be.camera.near,_e.shadowCameraFar=be.camera.far,i.pointShadow[m]=_e,i.pointShadowMap[m]=Ce,i.pointShadowMatrix[m]=U.shadow.matrix,E++}i.point[m]=te,m++}else if(U.isHemisphereLight){const te=e.get(U);te.skyColor.copy(U.color).multiplyScalar(oe),te.groundColor.copy(U.groundColor).multiplyScalar(oe),i.hemi[v]=te,v++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const F=i.hash;(F.sunLength!==p||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==M||F.rectAreaLength!==C||F.hemiLength!==v||F.numSunShadows!==u||F.numDirectionalShadows!==S||F.numPointShadows!==E||F.numSpotShadows!==b||F.numSpotMaps!==A||F.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=C,i.point.length=m,i.hemi.length=v,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+A-L,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,F.sunLength=p,F.directionalLength=g,F.pointLength=m,F.spotLength=M,F.rectAreaLength=C,F.hemiLength=v,F.numSunShadows=u,F.numDirectionalShadows=S,F.numPointShadows=E,F.numSpotShadows=b,F.numSpotMaps=A,F.numLightProbes=I,i.version=l1++)}function c(o,d){let h=0,f=0,p=0,u=0,_=0,g=0;const m=d.matrixWorldInverse;for(let M=0,C=o.length;M<C;M++){const v=o[M];if(v.isSunLight){const S=i.sun[h];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),h++}else if(v.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(v.isSpotLight){const S=i.spot[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Gu(n){const e=new u1(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function o(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function d1(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new Gu(n),e.set(s,[l])):r>=a.length?(l=new Gu(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`,p1=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],m1=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],Hu=new Xt,Ir=new le,rl=new le;function g1(n,e,t){let i=new vr;const s=new ft,r=new ft,a=new on,l=new Pp,c=new kp,o={},d=t.maxTextureSize,h={[Fs]:Wn,[Wn]:Fs,[ts]:ts},f=new Ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:f1,fragmentShader:h1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const u=new gn;u.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pt(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(E,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===qf&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);const L=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),D=n.state;D.setBlending(fr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const K=m!==this.type;K&&b.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach($=>$.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,$=E.length;U<$;U++){const oe=E[U],Q=oe.shadow;if(Q===void 0){At("WebGLShadowMap:",oe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const Ce=Q.getFrameExtents();s.multiply(Ce),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ce.x),s.x=r.x*Ce.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ce.y),s.y=r.y*Ce.y,Q.mapSize.y=r.y));const te=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=te,Q.map===null||K===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Vr){if(oe.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Kn(s.x,s.y,{format:Os,type:Ri,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),Q.map.texture.name=oe.name+".shadowMap",Q.map.depthTexture=new _r(s.x,s.y,ni),Q.map.depthTexture.name=oe.name+".shadowMapDepth",Q.map.depthTexture.format=ys,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Cn,Q.map.depthTexture.magFilter=Cn}else oe.isPointLight?(Q.map=new Nc(s.x),Q.map.depthTexture=new lf(s.x,Ai)):(Q.map=new Kn(s.x,s.y),Q.map.depthTexture=new _r(s.x,s.y,Ai)),Q.map.depthTexture.name=oe.name+".shadowMap",Q.map.depthTexture.format=ys,this.type===Kr?(Q.map.depthTexture.compareFunction=te?jd:Jd,Q.map.depthTexture.minFilter=Yn,Q.map.depthTexture.magFilter=Yn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Cn,Q.map.depthTexture.magFilter=Cn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);const be=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();oe.isPointLight!==!0&&Q.updateMatrices(oe,A);const _e=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:A.layers;for(let Le=0;Le<be;Le++){const Oe=Q.getCamera(Le);if(oe.isPointLight){const ie=Q.camera,ze=Q.matrix,Fe=oe.distance||ie.far;Fe!==ie.far&&(ie.far=Fe,ie.updateProjectionMatrix()),Ir.setFromMatrixPosition(oe.matrixWorld),ie.position.copy(Ir),rl.copy(ie.position),rl.add(p1[Le]),ie.up.copy(m1[Le]),ie.lookAt(rl),ie.updateMatrixWorld(),ze.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Hu.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Hu,ie.coordinateSystem,ie.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(Q.map),n.clear());const ie=Q.getViewport(Le);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),D.viewport(a)}i=Q.getFrustum(Le),v(b,A,Oe,oe,_e,this.type)}Q.isPointLightShadow!==!0&&this.type===Vr&&M(Q,A),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,I,F)};function M(E,b){const A=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Kn(s.x,s.y,{format:Os,type:Ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(b,null,A,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(b,null,A,p,_,null)}function C(E,b,A,L){let I=null;const F=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)I=F;else if(I=A.isPointLight===!0?c:l,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const D=I.uuid,K=b.uuid;let U=o[D];U===void 0&&(U={},o[D]=U);let $=U[K];$===void 0&&($=I.clone(),U[K]=$,b.addEventListener("dispose",S)),I=$}if(I.visible=b.visible,I.wireframe=b.wireframe,L===Vr?I.side=b.shadowSide!==null?b.shadowSide:b.side:I.side=b.shadowSide!==null?b.shadowSide:h[b.side],I.alphaMap=b.alphaMap,I.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,I.map=b.map,I.clipShadows=b.clipShadows,I.clippingPlanes=b.clippingPlanes,I.clipIntersection=b.clipIntersection,I.displacementMap=b.displacementMap,I.displacementScale=b.displacementScale,I.displacementBias=b.displacementBias,I.wireframeLinewidth=b.wireframeLinewidth,I.linewidth=b.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const D=n.properties.get(I);D.light=A}return I}function v(E,b,A,L,I,F){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Vr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const U=e.update(E),$=E.material;if(Array.isArray($)){const oe=U.groups;for(let Q=0,Ce=oe.length;Q<Ce;Q++){const te=oe[Q],be=$[te.materialIndex];if(be&&be.visible){const _e=C(E,be,L,F);E.onBeforeShadow(n,E,b,A,U,_e,te),n.renderBufferDirect(A,null,U,_e,E,te),E.onAfterShadow(n,E,b,A,U,_e,te)}}}else if($.visible){const oe=C(E,$,L,F);E.onBeforeShadow(n,E,b,A,U,oe,null),n.renderBufferDirect(A,null,U,oe,E,null),E.onAfterShadow(n,E,b,A,U,oe,null)}}const K=E.children;for(let U=0,$=K.length;U<$;U++)v(K[U],b,A,L,I,F)}function S(E){E.target.removeEventListener("dispose",S);for(const A in o){const L=o[A],I=E.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function x1(n,e){function t(){let T=!1;const B=new on;let Y=null;const Z=new on(0,0,0,0);return{setMask:function(ge){Y!==ge&&!T&&(n.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){T=ge},setClear:function(ge,me,ue,Te,Ae){Ae===!0&&(ge*=Te,me*=Te,ue*=Te),B.set(ge,me,ue,Te),Z.equals(B)===!1&&(n.clearColor(ge,me,ue,Te),Z.copy(B))},reset:function(){T=!1,Y=null,Z.set(-1,0,0,0)}}}function i(){let T=!1,B=!1,Y=null,Z=null,ge=null;return{setReversed:function(me){if(B!==me){const ue=e.get("EXT_clip_control");me?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),B=me;const Te=ge;ge=null,this.setClear(Te)}},getReversed:function(){return B},setTest:function(me){me?Ge(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(me){Y!==me&&!T&&(n.depthMask(me),Y=me)},setFunc:function(me){if(B&&(me=Th[me]),Z!==me){switch(me){case bl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case wl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=me}},setLocked:function(me){T=me},setClear:function(me){ge!==me&&(ge=me,B&&(me=1-me),n.clearDepth(me))},reset:function(){T=!1,Y=null,Z=null,ge=null,B=!1}}}function s(){let T=!1,B=null,Y=null,Z=null,ge=null,me=null,ue=null,Te=null,Ae=null;return{setTest:function(He){T||(He?Ge(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(He){B!==He&&!T&&(n.stencilMask(He),B=He)},setFunc:function(He,$e,Re){(Y!==He||Z!==$e||ge!==Re)&&(n.stencilFunc(He,$e,Re),Y=He,Z=$e,ge=Re)},setOp:function(He,$e,Re){(me!==He||ue!==$e||Te!==Re)&&(n.stencilOp(He,$e,Re),me=He,ue=$e,Te=Re)},setLocked:function(He){T=He},setClear:function(He){Ae!==He&&(n.clearStencil(He),Ae=He)},reset:function(){T=!1,B=null,Y=null,Z=null,ge=null,me=null,ue=null,Te=null,Ae=null}}}const r=new t,a=new i,l=new s;let c={};const o=new WeakMap;let d={},h={},f={},p=new WeakMap,u=[],_=null,g=!1,m=null,M=null,C=null,v=null,S=null,E=null,b=null,A=new Mt(0,0,0),L=0,I=!1,F=null,D=null,K=null,U=null,$=null;const oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,Ce=0;const te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(Ce=parseFloat(/^WebGL (\d)/.exec(te)[1]),Q=Ce>=1):te.indexOf("OpenGL ES")!==-1&&(Ce=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Q=Ce>=2);let be=null,_e={};const Le=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ie=new on().fromArray(Le),ze=new on().fromArray(Oe);function Fe(T,B,Y,Z){const ge=new Uint8Array(4),me=n.createTexture();n.bindTexture(T,me),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<Y;ue++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(B+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return me}const Xe={};Xe[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ge(n.DEPTH_TEST),a.setFunc(to),Nt(!1),Tt(Bc),Ge(n.CULL_FACE),St(fr);function Ge(T){d[T]!==!0&&(n.enable(T),d[T]=!0)}function je(T){d[T]!==!1&&(n.disable(T),d[T]=!1)}function mt(T,B){return f[T]!==B?(n.bindFramebuffer(T,B),f[T]=B,T===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=B),T===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=B),!0):!1}function Ye(T,B){let Y=u,Z=!1;if(T){Y=p.get(B),Y===void 0&&(Y=[],p.set(B,Y));const ge=T.textures;if(Y.length!==ge.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let me=0,ue=ge.length;me<ue;me++)Y[me]=n.COLOR_ATTACHMENT0+me;Y.length=ge.length,Z=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Z=!0);Z&&n.drawBuffers(Y)}function xt(T){return _!==T?(n.useProgram(T),_=T,!0):!1}const ht={[lr]:n.FUNC_ADD,[Yf]:n.FUNC_SUBTRACT,[Kf]:n.FUNC_REVERSE_SUBTRACT};ht[Jf]=n.MIN,ht[jf]=n.MAX;const at={[Zf]:n.ZERO,[Qf]:n.ONE,[eh]:n.SRC_COLOR,[Dd]:n.SRC_ALPHA,[oh]:n.SRC_ALPHA_SATURATE,[sh]:n.DST_COLOR,[nh]:n.DST_ALPHA,[th]:n.ONE_MINUS_SRC_COLOR,[zd]:n.ONE_MINUS_SRC_ALPHA,[rh]:n.ONE_MINUS_DST_COLOR,[ih]:n.ONE_MINUS_DST_ALPHA,[ah]:n.CONSTANT_COLOR,[lh]:n.ONE_MINUS_CONSTANT_COLOR,[ch]:n.CONSTANT_ALPHA,[uh]:n.ONE_MINUS_CONSTANT_ALPHA};function St(T,B,Y,Z,ge,me,ue,Te,Ae,He){if(T===fr){g===!0&&(je(n.BLEND),g=!1);return}if(g===!1&&(Ge(n.BLEND),g=!0),T!==$f){if(T!==m||He!==I){if((M!==lr||S!==lr)&&(n.blendEquation(n.FUNC_ADD),M=lr,S=lr),He)switch(T){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",T);break}else switch(T){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",T);break}C=null,v=null,E=null,b=null,A.set(0,0,0),L=0,m=T,I=He}return}ge=ge||B,me=me||Y,ue=ue||Z,(B!==M||ge!==S)&&(n.blendEquationSeparate(ht[B],ht[ge]),M=B,S=ge),(Y!==C||Z!==v||me!==E||ue!==b)&&(n.blendFuncSeparate(at[Y],at[Z],at[me],at[ue]),C=Y,v=Z,E=me,b=ue),(Te.equals(A)===!1||Ae!==L)&&(n.blendColor(Te.r,Te.g,Te.b,Ae),A.copy(Te),L=Ae),m=T,I=!1}function vt(T,B){T.side===ts?je(n.CULL_FACE):Ge(n.CULL_FACE);let Y=T.side===Wn;B&&(Y=!Y),Nt(Y),T.blending===Jr&&T.transparent===!1?St(fr):St(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);const Z=T.stencilWrite;l.setTest(Z),Z&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),We(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Ge(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(T){F!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),F=T)}function Tt(T){T!==Wf?(Ge(n.CULL_FACE),T!==D&&(T===Bc?n.cullFace(n.BACK):T===Xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),D=T}function nn(T){T!==K&&(Q&&n.lineWidth(T),K=T)}function We(T,B,Y){T?(Ge(n.POLYGON_OFFSET_FILL),(U!==B||$!==Y)&&(U=B,$=Y,a.getReversed()&&(B=-B,Y=-Y),n.polygonOffset(B,Y))):je(n.POLYGON_OFFSET_FILL)}function Ke(T){T?Ge(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function ut(T){T===void 0&&(T=n.TEXTURE0+oe-1),be!==T&&(n.activeTexture(T),be=T)}function dt(T,B,Y){Y===void 0&&(be===null?Y=n.TEXTURE0+oe-1:Y=be);let Z=_e[Y];Z===void 0&&(Z={type:void 0,texture:void 0},_e[Y]=Z),(Z.type!==T||Z.texture!==B)&&(be!==Y&&(n.activeTexture(Y),be=Y),n.bindTexture(T,B||Xe[T]),Z.type=T,Z.texture=B)}function se(){const T=_e[be];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(T){Kt("WebGLState:",T)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(T){Kt("WebGLState:",T)}}function lt(){try{n.texSubImage2D(...arguments)}catch(T){Kt("WebGLState:",T)}}function qe(){try{n.texSubImage3D(...arguments)}catch(T){Kt("WebGLState:",T)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){Kt("WebGLState:",T)}}function H(){try{n.compressedTexSubImage3D(...arguments)}catch(T){Kt("WebGLState:",T)}}function J(){try{n.texStorage2D(...arguments)}catch(T){Kt("WebGLState:",T)}}function k(){try{n.texStorage3D(...arguments)}catch(T){Kt("WebGLState:",T)}}function P(){try{n.texImage2D(...arguments)}catch(T){Kt("WebGLState:",T)}}function q(){try{n.texImage3D(...arguments)}catch(T){Kt("WebGLState:",T)}}function Me(T){return h[T]!==void 0?h[T]:n.getParameter(T)}function he(T,B){h[T]!==B&&(n.pixelStorei(T,B),h[T]=B)}function Pe(T){ie.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),ie.copy(T))}function Ne(T){ze.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),ze.copy(T))}function Se(T,B){let Y=o.get(B);Y===void 0&&(Y=new WeakMap,o.set(B,Y));let Z=Y.get(T);Z===void 0&&(Z=n.getUniformBlockIndex(B,T.name),n.uniformBlockBinding(B,Z,Z),Y.set(T,Z))}function ke(T,B,Y){const ge=o.get(B).get(T);c[ge]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,Y),c[ge]=Y)}function R(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},be=null,_e={},f={},c={},p=new WeakMap,u=[],_=null,g=!1,m=null,M=null,C=null,v=null,S=null,E=null,b=null,A=new Mt(0,0,0),L=0,I=!1,F=null,D=null,K=null,U=null,$=null,ie.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ge,disable:je,bindFramebuffer:mt,drawBuffers:Ye,useProgram:xt,setBlending:St,setMaterial:vt,setFlipSided:Nt,setCullFace:Tt,setLineWidth:nn,setPolygonOffset:We,setScissorTest:Ke,activeTexture:ut,bindTexture:dt,unbindTexture:se,compressedTexImage2D:Ot,compressedTexImage3D:pt,texImage2D:P,texImage3D:q,pixelStorei:he,getParameter:Me,updateUBOMapping:Se,uniformBlockBinding:ke,texStorage2D:J,texStorage3D:k,texSubImage2D:lt,texSubImage3D:qe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:H,scissor:Pe,viewport:Ne,reset:R}}function v1(n,e,t,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new ft,d=new WeakMap,h=new Set;let f;const p=new WeakMap,u=new Set,_=new FinalizationRegistry(k=>u.delete(k));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,P){return g?new OffscreenCanvas(k,P):fa("canvas")}function M(k,P,q){let Me=1;const he=J(k);if((he.width>q||he.height>q)&&(Me=q/Math.max(he.width,he.height)),Me<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Pe=Math.floor(Me*he.width),Ne=Math.floor(Me*he.height);f===void 0&&(f=m(Pe,Ne));const Se=P?m(Pe,Ne):f;return Se.width=Pe,Se.height=Ne,Se.getContext("2d").drawImage(k,0,0,Pe,Ne),At("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Pe+"x"+Ne+")."),Se}else return"data"in k&&At("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),k;return k}function C(k){return k.generateMipmaps}function v(k){n.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(k,P,q,Me,he,Pe=!1){if(k!==null){if(n[k]!==void 0)return n[k];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ne;Me&&(Ne=e.get("EXT_texture_norm16"),Ne||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Se=P;if(P===n.RED&&(q===n.FLOAT&&(Se=n.R32F),q===n.HALF_FLOAT&&(Se=n.R16F),q===n.UNSIGNED_BYTE&&(Se=n.R8),q===n.UNSIGNED_SHORT&&Ne&&(Se=Ne.R16_EXT),q===n.SHORT&&Ne&&(Se=Ne.R16_SNORM_EXT)),P===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Se=n.R8UI),q===n.UNSIGNED_SHORT&&(Se=n.R16UI),q===n.UNSIGNED_INT&&(Se=n.R32UI),q===n.BYTE&&(Se=n.R8I),q===n.SHORT&&(Se=n.R16I),q===n.INT&&(Se=n.R32I)),P===n.RG&&(q===n.FLOAT&&(Se=n.RG32F),q===n.HALF_FLOAT&&(Se=n.RG16F),q===n.UNSIGNED_BYTE&&(Se=n.RG8),q===n.UNSIGNED_SHORT&&Ne&&(Se=Ne.RG16_EXT),q===n.SHORT&&Ne&&(Se=Ne.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Se=n.RG8UI),q===n.UNSIGNED_SHORT&&(Se=n.RG16UI),q===n.UNSIGNED_INT&&(Se=n.RG32UI),q===n.BYTE&&(Se=n.RG8I),q===n.SHORT&&(Se=n.RG16I),q===n.INT&&(Se=n.RG32I)),P===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Se=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Se=n.RGB16UI),q===n.UNSIGNED_INT&&(Se=n.RGB32UI),q===n.BYTE&&(Se=n.RGB8I),q===n.SHORT&&(Se=n.RGB16I),q===n.INT&&(Se=n.RGB32I)),P===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Se=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Se=n.RGBA16UI),q===n.UNSIGNED_INT&&(Se=n.RGBA32UI),q===n.BYTE&&(Se=n.RGBA8I),q===n.SHORT&&(Se=n.RGBA16I),q===n.INT&&(Se=n.RGBA32I)),P===n.RGB&&(q===n.UNSIGNED_SHORT&&Ne&&(Se=Ne.RGB16_EXT),q===n.SHORT&&Ne&&(Se=Ne.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Se=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Se=n.R11F_G11F_B10F)),P===n.RGBA){const ke=Pe?da:Gt.getTransfer(he);q===n.FLOAT&&(Se=n.RGBA32F),q===n.HALF_FLOAT&&(Se=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Se=ke===Qt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Ne&&(Se=Ne.RGBA16_EXT),q===n.SHORT&&Ne&&(Se=Ne.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Se=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Se=n.RGB5_A1)}return(Se===n.R16F||Se===n.R32F||Se===n.RG16F||Se===n.RG32F||Se===n.RGBA16F||Se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function b(k,P){let q;return k?P===null||P===Ai||P===xr?q=n.DEPTH24_STENCIL8:P===ni?q=n.DEPTH32F_STENCIL8:P===io&&(q=n.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ai||P===xr?q=n.DEPTH_COMPONENT24:P===ni?q=n.DEPTH_COMPONENT32F:P===io&&(q=n.DEPTH_COMPONENT16),q}function A(k,P){return C(k)===!0||k.isFramebufferTexture&&k.minFilter!==Cn&&k.minFilter!==Yn?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function L(k){const P=new WeakRef(k);i.get(k).__ref=P,u.add(P),_.register(k,P,P)}function I(k){const P=i.get(k).__ref;P!==void 0&&(u.delete(P),_.unregister(P))}function F(k){K(k.target)}function D(k){U(k.target)}function K(k){k.removeEventListener("dispose",F),I(k),oe(k),k.isVideoTexture&&d.delete(k),k.isHTMLTexture&&h.delete(k)}function U(k){k.removeEventListener("dispose",D),I(k),Ce(k)}function $(){for(const k of u){const P=k.deref();P!==void 0&&(P.isRenderTarget===!0?U(P):K(P))}u.clear(),h.clear()}function oe(k){const P=i.get(k);if(P.__webglInit===void 0)return;const q=k.source,Me=p.get(q);if(Me){const he=Me[P.__cacheKey];he.usedTimes--,he.usedTimes===0&&Q(k),Object.keys(Me).length===0&&p.delete(q)}i.remove(k)}function Q(k){const P=i.get(k);n.deleteTexture(P.__webglTexture);const q=k.source,Me=p.get(q);delete Me[P.__cacheKey],a.memory.textures--}function Ce(k){const P=i.get(k);P.__depthDisposeCallback&&P.__depthDisposeCallback();const q=k.depthTexture;if(q&&q.renderTarget===k&&K(q),k.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(P.__webglFramebuffer[he]))for(let Pe=0;Pe<P.__webglFramebuffer[he].length;Pe++)n.deleteFramebuffer(P.__webglFramebuffer[he][Pe]);else n.deleteFramebuffer(P.__webglFramebuffer[he]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[he])}else{if(Array.isArray(P.__webglFramebuffer))for(let he=0;he<P.__webglFramebuffer.length;he++)n.deleteFramebuffer(P.__webglFramebuffer[he]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let he=0;he<P.__webglColorRenderbuffer.length;he++)P.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[he]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const Me=k.textures;for(let he=0,Pe=Me.length;he<Pe;he++){const Ne=i.get(Me[he]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),a.memory.textures--),i.remove(Me[he])}i.remove(k)}let te=0;function be(){te=0}function _e(){return te}function Le(k){te=k}function Oe(){const k=te;return k>=s.maxTextures&&At("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,k}function ie(k){const P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.mipmapsAutoUpdate),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function ze(k,P){const q=i.get(k);if(k.isVideoTexture&&Rt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&q.__version!==k.version){const Me=k.image;if(Me===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,k,P);return}}else k.isExternalTexture&&(q.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+P)}function Fe(k,P){const q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&q.__version!==k.version){vt(q,k,P);return}else k.isExternalTexture&&(q.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+P)}function Xe(k,P){const q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&q.__version!==k.version){vt(q,k,P);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+P)}function Ge(k,P){const q=i.get(k);if(k.version>0&&q.__version!==k.version){Nt(q,k,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+P)}const je={[gr]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},mt={[Cn]:n.NEAREST,[hh]:n.NEAREST_MIPMAP_NEAREST,[uo]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Ye={[xh]:n.NEVER,[Zd]:n.ALWAYS,[vh]:n.LESS,[Jd]:n.LEQUAL,[_h]:n.EQUAL,[jd]:n.GEQUAL,[bh]:n.GREATER,[yh]:n.NOTEQUAL};function xt(k,P){if(P.type===ni&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Yn||P.magFilter===Aa||P.magFilter===uo||P.magFilter===rs||P.minFilter===Yn||P.minFilter===Aa||P.minFilter===uo||P.minFilter===rs)&&At("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,je[P.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,je[P.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,je[P.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,mt[P.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,mt[P.minFilter]),P.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Ye[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Cn||P.minFilter!==uo&&P.minFilter!==rs||P.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ht(k,P){let q=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",F),L(P));const Me=P.source;let he=p.get(Me);he===void 0&&(he={},p.set(Me,he));const Pe=ie(P);if(Pe!==k.__cacheKey){he[Pe]===void 0&&(he[Pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),he[Pe].usedTimes++;const Ne=he[k.__cacheKey];Ne!==void 0&&(he[k.__cacheKey].usedTimes--,Ne.usedTimes===0&&Q(P)),k.__cacheKey=Pe,k.__webglTexture=he[Pe].texture}return q}function at(k,P,q){return Math.floor(Math.floor(k/q)/P)}function St(k,P,q,Me){const Pe=k.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,q,Me,P.data);else{Pe.sort((T,B)=>T.start-B.start);let Ne=0;for(let T=1;T<Pe.length;T++){const B=Pe[Ne],Y=Pe[T],Z=B.start+B.count,ge=at(Y.start,P.width,4),me=at(B.start,P.width,4);Y.start<=Z+1&&ge===me&&at(Y.start+Y.count-1,P.width,4)===ge?B.count=Math.max(B.count,Y.start+Y.count-B.start):(++Ne,Pe[Ne]=Y)}Pe.length=Ne+1;const Se=t.getParameter(n.UNPACK_ROW_LENGTH),ke=t.getParameter(n.UNPACK_SKIP_PIXELS),R=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let T=0,B=Pe.length;T<B;T++){const Y=Pe[T],Z=Math.floor(Y.start/4),ge=Math.ceil(Y.count/4),me=Z%P.width,ue=Math.floor(Z/P.width),Te=ge,Ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,me,ue,Te,Ae,q,Me,P.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(n.UNPACK_SKIP_ROWS,R)}}function vt(k,P,q){let Me=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Me=n.TEXTURE_3D);const he=ht(k,P),Pe=P.source;t.bindTexture(Me,k.__webglTexture,n.TEXTURE0+q);const Ne=i.get(Pe);if(Pe.version!==Ne.__version||he===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){const Ae=Gt.getPrimaries(Gt.workingColorSpace),He=P.colorSpace===yi?null:Gt.getPrimaries(P.colorSpace),$e=P.colorSpace===yi||Ae===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ke=M(P.image,!1,s.maxTextureSize);ke=H(P,ke);const R=r.convert(P.format,P.colorSpace),T=r.convert(P.type);let B=E(P.internalFormat,R,T,P.normalized,P.colorSpace,P.isVideoTexture);xt(Me,P);let Y;const Z=P.mipmaps,ge=P.isVideoTexture!==!0,me=Ne.__version===void 0||he===!0,ue=Pe.dataReady,Te=A(P,ke);if(P.isDepthTexture)B=b(P.format===_s,P.type),me&&(ge?t.texStorage2D(n.TEXTURE_2D,1,B,ke.width,ke.height):t.texImage2D(n.TEXTURE_2D,0,B,ke.width,ke.height,0,R,T,null));else if(P.isDataTexture)if(Z.length>0){ge&&me&&t.texStorage2D(n.TEXTURE_2D,Te,B,Z[0].width,Z[0].height);for(let Ae=0,He=Z.length;Ae<He;Ae++)Y=Z[Ae],ge?ue&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Y.width,Y.height,R,T,Y.data):t.texImage2D(n.TEXTURE_2D,Ae,B,Y.width,Y.height,0,R,T,Y.data);P.generateMipmaps=!1}else ge?(me&&t.texStorage2D(n.TEXTURE_2D,Te,B,ke.width,ke.height),ue&&St(P,ke,R,T)):t.texImage2D(n.TEXTURE_2D,0,B,ke.width,ke.height,0,R,T,ke.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ge&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,B,Z[0].width,Z[0].height,ke.depth);for(let Ae=0,He=Z.length;Ae<He;Ae++)if(Y=Z[Ae],P.format!==ii)if(R!==null)if(ge){if(ue)if(P.layerUpdates.size>0){const $e=yu(Y.width,Y.height,P.format,P.type);for(const Re of P.layerUpdates){const et=Y.data.subarray(Re*$e/Y.data.BYTES_PER_ELEMENT,(Re+1)*$e/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,Re,Y.width,Y.height,1,R,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,Y.width,Y.height,ke.depth,R,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,B,Y.width,Y.height,ke.depth,0,Y.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,Y.width,Y.height,ke.depth,R,T,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,B,Y.width,Y.height,ke.depth,0,R,T,Y.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ge&&me&&t.texStorage2D(n.TEXTURE_2D,Te,B,Z[0].width,Z[0].height);for(let Ae=0,He=Z.length;Ae<He;Ae++)Y=Z[Ae],P.format!==ii?R!==null?ge?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,Y.width,Y.height,R,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,B,Y.width,Y.height,0,Y.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ue&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Y.width,Y.height,R,T,Y.data):t.texImage2D(n.TEXTURE_2D,Ae,B,Y.width,Y.height,0,R,T,Y.data)}else if(P.isDataArrayTexture)if(ge){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,B,ke.width,ke.height,ke.depth),ue)if(P.layerUpdates.size>0){const Ae=yu(ke.width,ke.height,P.format,P.type);for(const He of P.layerUpdates){const $e=ke.data.subarray(He*Ae/ke.data.BYTES_PER_ELEMENT,(He+1)*Ae/ke.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,ke.width,ke.height,1,R,T,$e)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ke.width,ke.height,ke.depth,R,T,ke.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,B,ke.width,ke.height,ke.depth,0,R,T,ke.data);else if(P.isData3DTexture)ge?(me&&t.texStorage3D(n.TEXTURE_3D,Te,B,ke.width,ke.height,ke.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ke.width,ke.height,ke.depth,R,T,ke.data)):t.texImage3D(n.TEXTURE_3D,0,B,ke.width,ke.height,ke.depth,0,R,T,ke.data);else if(P.isFramebufferTexture){if(me)if(ge)t.texStorage2D(n.TEXTURE_2D,Te,B,ke.width,ke.height);else{let Ae=ke.width,He=ke.height;for(let $e=0;$e<Te;$e++)t.texImage2D(n.TEXTURE_2D,$e,B,Ae,He,0,R,T,null),Ae>>=1,He>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){const Ae=n.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),ke.parentNode!==Ae){Ae.appendChild(ke),h.add(P),Ae.onpaint=He=>{const $e=He.changedElements;for(const Re of h)$e.includes(Re.image)&&(Re.needsUpdate=!0)},Ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ke);else{const $e=n.RGBA,Re=n.RGBA,et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Re,et,ke)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ge&&me){const Ae=J(Z[0]);t.texStorage2D(n.TEXTURE_2D,Te,B,Ae.width,Ae.height)}for(let Ae=0,He=Z.length;Ae<He;Ae++)Y=Z[Ae],ge?ue&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,R,T,Y):t.texImage2D(n.TEXTURE_2D,Ae,B,R,T,Y);P.generateMipmaps=!1}else if(ge){if(me){const Ae=J(ke);t.texStorage2D(n.TEXTURE_2D,Te,B,Ae.width,Ae.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,R,T,ke)}else t.texImage2D(n.TEXTURE_2D,0,B,R,T,ke);C(P)&&P.mipmapsAutoUpdate===!0&&v(Me),Ne.__version=Pe.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function Nt(k,P,q){if(P.image.length!==6)return;const Me=ht(k,P),he=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+q);const Pe=i.get(he);if(he.version!==Pe.__version||Me===!0){t.activeTexture(n.TEXTURE0+q);const Ne=Gt.getPrimaries(Gt.workingColorSpace),Se=P.colorSpace===yi?null:Gt.getPrimaries(P.colorSpace),ke=P.colorSpace===yi||Ne===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const R=P.isCompressedTexture||P.image[0].isCompressedTexture,T=P.image[0]&&P.image[0].isDataTexture,B=[];for(let Re=0;Re<6;Re++)!R&&!T?B[Re]=M(P.image[Re],!0,s.maxCubemapSize):B[Re]=T?P.image[Re].image:P.image[Re],B[Re]=H(P,B[Re]);const Y=B[0],Z=r.convert(P.format,P.colorSpace),ge=r.convert(P.type);let me=E(P.internalFormat,Z,ge,P.normalized,P.colorSpace);const ue=P.isVideoTexture!==!0,Te=Pe.__version===void 0||Me===!0,Ae=he.dataReady;let He=A(P,Y);xt(n.TEXTURE_CUBE_MAP,P);let $e;if(P.isDepthTexture){if(me=b(P.format===_s,P.type),Te)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,me,Y.width,Y.height,0,Z,ge,null)}else if(R){ue&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,me,Y.width,Y.height);for(let Re=0;Re<6;Re++){$e=B[Re].mipmaps;for(let et=0;et<$e.length;et++){const _t=$e[et];P.format!==ii?Z!==null?ue?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,0,0,_t.width,_t.height,Z,_t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,me,_t.width,_t.height,0,_t.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,0,0,_t.width,_t.height,Z,ge,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,me,_t.width,_t.height,0,Z,ge,_t.data)}}}else{if($e=P.mipmaps,ue&&Te){$e.length>0&&He++;const Re=J(B[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,me,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(T){ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,B[Re].width,B[Re].height,Z,ge,B[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,me,B[Re].width,B[Re].height,0,Z,ge,B[Re].data);for(let et=0;et<$e.length;et++){const tt=$e[et].image[Re].image;ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,0,0,tt.width,tt.height,Z,ge,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,me,tt.width,tt.height,0,Z,ge,tt.data)}}else{ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Z,ge,B[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,me,Z,ge,B[Re]);for(let et=0;et<$e.length;et++){const _t=$e[et];ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,0,0,Z,ge,_t.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,me,Z,ge,_t.image[Re])}}}C(P)&&P.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Pe.__version=he.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function Tt(k,P,q,Me,he,Pe){const Ne=r.convert(q.format,q.colorSpace),Se=r.convert(q.type),ke=E(q.internalFormat,Ne,Se,q.normalized,q.colorSpace),R=i.get(P),T=i.get(q);if(T.__renderTarget=P,!R.__hasExternalTextures){const B=Math.max(1,P.width>>Pe),Y=Math.max(1,P.height>>Pe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Pe,ke,B,Y,P.depth,0,Ne,Se,null):t.texImage2D(he,Pe,ke,B,Y,0,Ne,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),qe(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,he,T.__webglTexture,0,lt(P)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,he,T.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(k,P,q){if(n.bindRenderbuffer(n.RENDERBUFFER,k),P.depthBuffer){const Me=P.depthTexture,he=Me&&Me.isDepthTexture?Me.type:null,Pe=b(P.stencilBuffer,he),Ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;qe(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(P),Pe,P.width,P.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(P),Pe,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,k)}else{const Me=P.textures;for(let he=0;he<Me.length;he++){const Pe=Me[he],Ne=r.convert(Pe.format,Pe.colorSpace),Se=r.convert(Pe.type),ke=E(Pe.internalFormat,Ne,Se,Pe.normalized,Pe.colorSpace);qe(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(P),ke,P.width,P.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(P),ke,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ke,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(k,P,q){const Me=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(P.depthTexture);he.__renderTarget=P;const Pe=Me?P.depthTexture.image[0]:P.depthTexture.image;(!he.__webglTexture||Pe.width!==P.width||Pe.height!==P.height)&&(Pe.width=P.width,Pe.height=P.height,P.depthTexture.needsUpdate=!0),Me?Ge(P.depthTexture,0):ze(P.depthTexture,0);const Ne=he.__webglTexture,Se=lt(P),ke=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,R=P.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===ys)qe(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,ke,Ne,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,R,ke,Ne,0);else if(P.depthTexture.format===_s)qe(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,ke,Ne,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,R,ke,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(k){const P=i.get(k),q=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){const Me=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Me){const he=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Me.removeEventListener("dispose",he)};Me.addEventListener("dispose",he),P.__depthDisposeCallback=he}P.__boundDepthTexture=Me}if(k.depthTexture&&!P.__autoAllocateDepthBuffer)if(q)for(let Me=0;Me<6;Me++)We(P.__webglFramebuffer[Me],k,Me);else k.texture.mipmaps.length>0?We(P.__webglFramebuffer[0],k,0):We(P.__webglFramebuffer,k,0);else if(q){P.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Me]),P.__webglDepthbuffer[Me]===void 0)P.__webglDepthbuffer[Me]=n.createRenderbuffer(),nn(P.__webglDepthbuffer[Me],k,!1);else{const he=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=P.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),nn(P.__webglDepthbuffer,k,!1);else{const he=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(k,P,q){const Me=i.get(k);P!==void 0&&Tt(Me.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ke(k)}function dt(k){const P=k.texture,q=i.get(k),Me=i.get(P);k.addEventListener("dispose",D),L(k);const he=k.textures,Pe=k.isWebGLCubeRenderTarget===!0,Ne=he.length>1;if(Ne||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=P.version,a.memory.textures++),Pe){q.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(P.mipmaps.length>0){q.__webglFramebuffer[Se]=[];for(let ke=0;ke<P.mipmaps.length;ke++)q.__webglFramebuffer[Se][ke]=n.createFramebuffer()}else q.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(P.mipmaps.length>0){q.__webglFramebuffer=[];for(let Se=0;Se<P.mipmaps.length;Se++)q.__webglFramebuffer[Se]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let Se=0,ke=he.length;Se<ke;Se++){const R=i.get(he[Se]);R.__webglTexture===void 0&&(R.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&qe(k)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Se=0;Se<he.length;Se++){const ke=he[Se];q.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Se]);const R=r.convert(ke.format,ke.colorSpace),T=r.convert(ke.type),B=E(ke.internalFormat,R,T,ke.normalized,ke.colorSpace,k.isXRRenderTarget===!0),Y=lt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,B,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,q.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),nn(q.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),xt(n.TEXTURE_CUBE_MAP,P);for(let Se=0;Se<6;Se++)if(P.mipmaps.length>0)for(let ke=0;ke<P.mipmaps.length;ke++)Tt(q.__webglFramebuffer[Se][ke],k,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke);else Tt(q.__webglFramebuffer[Se],k,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);C(P)?v(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let Se=0,ke=he.length;Se<ke;Se++){const R=he[Se],T=i.get(R);let B=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(B=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,T.__webglTexture),xt(B,R),Tt(q.__webglFramebuffer,k,R,n.COLOR_ATTACHMENT0+Se,B,0),C(R)&&v(B)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Se=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,Me.__webglTexture),xt(Se,P),P.mipmaps.length>0)for(let ke=0;ke<P.mipmaps.length;ke++)Tt(q.__webglFramebuffer[ke],k,P,n.COLOR_ATTACHMENT0,Se,ke);else Tt(q.__webglFramebuffer,k,P,n.COLOR_ATTACHMENT0,Se,0);C(P)?v(Se):P.mipmaps.length>0&&n.texParameteri(Se,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Ke(k)}function se(k){const P=k.textures;for(let q=0,Me=P.length;q<Me;q++){const he=P[q];if(C(he)&&he.mipmapsAutoUpdate===!0){const Pe=S(k),Ne=i.get(he).__webglTexture;t.bindTexture(Pe,Ne),v(Pe),t.unbindTexture()}}}const Ot=[];function pt(k){if(k.samples>0){if(qe(k)===!1){const P=k.textures,q=k.width,Me=k.height;let he=n.COLOR_BUFFER_BIT;const Pe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(k),Se=P.length>1;if(Se)for(let R=0;R<P.length;R++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let R=0;R<P.length;R++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[R]);const T=i.get(P[R]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0)}n.blitFramebuffer(0,0,q,Me,0,0,q,Me,he,n.NEAREST),c===!0&&(Ot.length=0,Ot.push(n.COLOR_ATTACHMENT0+R),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ot.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let R=0;R<P.length;R++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[R]);const T=i.get(P[R]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,T,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){const P=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function lt(k){return Math.min(s.maxSamples,k.samples)}function qe(k){const P=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Rt(k){const P=a.render.frame;d.get(k)!==P&&(d.set(k,P),k.update())}function H(k,P){const q=k.colorSpace,Me=k.format,he=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||q!==ua&&q!==yi&&(Gt.getTransfer(q)===Qt?(Me!==ii||he!==$n)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",q)),P}function J(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(o.width=k.naturalWidth||k.width,o.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(o.width=k.displayWidth,o.height=k.displayHeight):(o.width=k.width,o.height=k.height),o}this.allocateTextureUnit=Oe,this.resetTextureUnits=be,this.getTextureUnits=_e,this.setTextureUnits=Le,this.setTexture2D=ze,this.setTexture2DArray=Fe,this.setTexture3D=Xe,this.setTextureCube=Ge,this.rebindTextures=ut,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=qe,this.dispose=$}function _1(n,e){function t(i,s=yi){let r;const a=Gt.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===Sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wd)return n.BYTE;if(i===Xd)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===Yd)return n.ALPHA;if(i===Kd)return n.RGB;if(i===ii)return n.RGBA;if(i===ys)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Tc)return n.RED;if(i===va)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===$o||i===Yo||i===Ko||i===Jo)if(a===Qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Pl||i===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Il||i===Dl||i===zl||i===Nl||i===aa||i===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Il)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zl)return r.COMPRESSED_R11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fl||i===Ol||i===Bl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Kl||i===Jl||i===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Ql||i===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===la||i===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`;class M1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ms({vertexShader:b1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w1 extends Gs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,l="local-floor",c=1,o=null,d=null,h=null,f=null,p=null,u=null;const _=typeof XRWebGLBinding<"u",g=new M1,m={},M=t.getContextAttributes();let C=null,v=null;const S=[],E=[],b=new ft;let A=null,L=null;const I=new ei;I.viewport=new on;const F=new ei;F.viewport=new on;const D=[I,F],K=new zp;let U=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ze=S[ie];return ze===void 0&&(ze=new Na,S[ie]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(ie){let ze=S[ie];return ze===void 0&&(ze=new Na,S[ie]=ze),ze.getGripSpace()},this.getHand=function(ie){let ze=S[ie];return ze===void 0&&(ze=new Na,S[ie]=ze),ze.getHandSpace()};function oe(ie){const ze=E.indexOf(ie.inputSource);if(ze===-1)return;const Fe=S[ze];Fe!==void 0&&(Fe.update(ie.inputSource,ie.frame,o||a),Fe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Q(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Ce);for(let ie=0;ie<S.length;ie++){const ze=E[ie];ze!==null&&(E[ie]=null,S[ie].disconnect(ze))}U=null,$=null,g.reset();for(const ie in m)delete m[ie];if(e.setRenderTarget(C),p=null,f=null,h=null,s=null,v=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),L!==null){const ie=L.camera;ie.fov=L.fov,ie.zoom=L.zoom,ie.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){l=ie,i.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(ie){o=ie},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Ce),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Xe=null,Ge=null;M.depth&&(Ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=M.stencil?_s:ys,Xe=M.stencil?xr:Ai);const je={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Kn(f.textureWidth,f.textureHeight,{format:ii,type:$n,depthTexture:new _r(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Kn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ce(ie){for(let ze=0;ze<ie.removed.length;ze++){const Fe=ie.removed[ze],Xe=E.indexOf(Fe);Xe>=0&&(E[Xe]=null,S[Xe].disconnect(Fe))}for(let ze=0;ze<ie.added.length;ze++){const Fe=ie.added[ze];let Xe=E.indexOf(Fe);if(Xe===-1){for(let je=0;je<S.length;je++)if(je>=E.length){E.push(Fe),Xe=je;break}else if(E[je]===null){E[je]=Fe,Xe=je;break}if(Xe===-1)break}const Ge=S[Xe];Ge&&Ge.connect(Fe)}}function te(ie,ze){ze===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ze.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ze=ie.near,Fe=ie.far;g.texture!==null&&(g.depthNear>0&&(ze=g.depthNear),g.depthFar>0&&(Fe=g.depthFar)),K.near=F.near=I.near=ze,K.far=F.far=I.far=Fe,(U!==K.near||$!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),U=K.near,$=K.far),K.layers.mask=ie.layers.mask|6,I.layers.mask=K.layers.mask&-5,F.layers.mask=K.layers.mask&-3;const Xe=ie.parent,Ge=K.cameras;te(K,Xe);for(let je=0;je<Ge.length;je++)te(Ge[je],Xe);K.projectionMatrix.copy(I.projectionMatrix),K.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&ie.isPerspectiveCamera&&(L={camera:ie,fov:ie.fov,zoom:ie.zoom}),be(ie,K,Xe)};function be(ie,ze,Fe){Fe===null?ie.matrix.copy(ze.matrixWorld):(ie.matrix.copy(Fe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ze.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ze.projectionMatrix),ie.projectionMatrixInverse.copy(ze.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ha*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(ie){return m[ie]};let _e=null;function Le(ie,ze){if(d=ze.getViewerPose(o||a),u=ze,d!==null){const Fe=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Xe=!1;Fe.length!==K.cameras.length&&(K.cameras.length=0,Xe=!0);for(let Ye=0;Ye<Fe.length;Ye++){const xt=Fe[Ye];let ht=null;if(p!==null)ht=p.getViewport(xt);else{const St=h.getViewSubImage(f,xt);ht=St.viewport,Ye===0&&(e.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(v))}let at=D[Ye];at===void 0&&(at=new ei,at.layers.enable(Ye),at.viewport=new on,D[Ye]=at),at.matrix.fromArray(xt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(xt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ht.x,ht.y,ht.width,ht.height),Ye===0&&(K.matrix.copy(at.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Xe===!0&&K.cameras.push(at)}const Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Ye=h.getDepthInformation(Fe[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,s.renderState)}if(Ge&&Ge.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Ye=0;Ye<Fe.length;Ye++){const xt=Fe[Ye].camera;if(xt){let ht=m[xt];ht||(ht=new cf,m[xt]=ht);const at=h.getCameraImage(xt);ht.sourceTexture=at}}}}for(let Fe=0;Fe<S.length;Fe++){const Xe=E[Fe],Ge=S[Fe];Xe!==null&&Ge!==void 0&&Ge.update(Xe,ze,o||a)}_e&&_e(ie,ze),ze.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ze}),u=null}const Oe=new _f;Oe.setAnimationLoop(Le),this.setAnimationLoop=function(ie){_e=ie},this.dispose=function(){}}}const S1=new Xt,Cf=new It;Cf.set(-1,0,0,0,1,0,0,0,1);function E1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,hf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,C,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,M,C):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),C=M.envMap,v=M.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(v)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T1(n,e,t,i){let s={},r={};function a(M,C){const v=C.program;i.uniformBlockBinding(M,v,s[M.id])}function l(M,C){let v=s[M.id];v===void 0&&(u(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",g));const S=C.program;i.updateUBOMapping(M,S);const E=e.render.frame;r[M.id]!==E&&(o(M),r[M.id]=E)}function c(M){const C=n.createBuffer(),v=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function o(M){const C=s[M.id],v=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,b=v.length;E<b;E++){const A=v[E];if(Array.isArray(A))for(let L=0,I=A.length;L<I;L++)d(A[L],E,L,S);else d(A,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,C,v,S){if(f(M,C,v,S)===!0){const E=M.__offset,b=M.value;if(Array.isArray(b)){let A=0;for(let L=0;L<b.length;L++){const I=b[L],F=_(I,!0);h(I,M.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function h(M,C,v){typeof M=="number"||typeof M=="boolean"?C[v]=M:M.isMatrix3?(C[v]=M.elements[0],C[v+1]=M.elements[1],C[v+2]=M.elements[2],C[v+3]=0,C[v+4]=M.elements[3],C[v+5]=M.elements[4],C[v+6]=M.elements[5],C[v+7]=0,C[v+8]=M.elements[6],C[v+9]=M.elements[7],C[v+10]=M.elements[8],C[v+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-v),v):M.toArray(C,v)}function f(M,C,v,S){const E=M.value,b=C+"_"+v;if(Array.isArray(E)){S[b]===void 0&&(S[b]=[]);const A=S[b];let L=!1;for(let I=0;I<E.length;I++)p(E[I],A,I)===!0&&(L=!0);return L}return p(E,S,b)}function p(M,C,v){if(C[v]===void 0)return typeof M=="number"||typeof M=="boolean"?C[v]=M:ArrayBuffer.isView(M)?C[v]=M.slice():C[v]=M.clone(),!0;{const S=C[v];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return C[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function u(M){const C=M.uniforms;let v=0;const S=16;for(let b=0,A=C.length;b<A;b++){const L=Array.isArray(C[b])?C[b]:[C[b]];for(let I=0,F=L.length;I<F;I++){const D=L[I],K=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(C[b])||Array.isArray(D.value);let $=v;for(let Q=0,Ce=K.length;Q<Ce;Q++){const te=K[Q],be=_(te,U),_e=v%S,Le=_e%be.boundary,Oe=_e+Le;v+=Le,Oe!==0&&S-Oe<be.storage&&(v+=S-Oe),Q===0&&($=v),v+=be.storage}const oe=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new oe((v-$)/Float32Array.BYTES_PER_ELEMENT),D.__offset=$}}const E=v%S;return E>0&&(v+=S-E),M.__size=v,M.__cache={},this}function _(M,C){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):At("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){const C=M.target;C.removeEventListener("dispose",g),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:m}}const A1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function R1(){return ki===null&&(ki=new pr(A1,16,16,Os,Ri),ki.name="DFG_LUT",ki.minFilter=Yn,ki.magFilter=Yn,ki.wrapS=ss,ki.wrapT=ss,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class C1{constructor(e={}){const{canvas:t=Sh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=$n}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const _=p,g=new Set([Rc,Ac,va]),m=new Set([$n,Ai,io,xr,Sc,Ec]),M=new Uint32Array(4),C=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let S=null,E=null;const b=[],A=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let F=!1,D=null,K=null,U=null,$=null;this._outputColorSpace=Nn;let oe=0,Q=0,Ce=null,te=-1,be=null;const _e=new on,Le=new on;let Oe=null;const ie=new Mt(0);let ze=0,Fe=t.width,Xe=t.height,Ge=1,je=null,mt=null;const Ye=new on(0,0,Fe,Xe),xt=new on(0,0,Fe,Xe);let ht=!1;const at=new vr,St=new _a;let vt=!1,Nt=!1;const Tt=new Xt,nn=new le,We=new on,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function dt(){return Ce===null?Ge:1}let se=i;function Ot(N,ae){return t.getContext(N,ae)}let pt,lt,qe,Rt,H,J,k,P,q,Me,he,Pe,Ne,Se,ke,R,T,B,Y,Z,ge,me,ue;try{const N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yc}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Re,!1),se===null){const ae="webgl2";if(se=Ot(ae,N),se===null)throw Ot(ae)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(N){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Kt("WebGLRenderer: "+N.message),N}function Te(){pt=new Lg(se),pt.init(),ge=new _1(se,pt),lt=new yg(se,pt,e,ge),qe=new x1(se,pt),lt.reversedDepthBuffer&&f&&qe.buffers.depth.setReversed(!0),K=se.createFramebuffer(),U=se.createFramebuffer(),$=se.createFramebuffer(),Rt=new zg(se),H=new i1,J=new v1(se,pt,qe,H,lt,ge,Rt),k=new kg(I),P=new Up(se),me=new _g(se,P),q=new Ig(se,P,Rt,me),Me=new Ug(se,q,P,me,Rt),B=new Ng(se,lt,J),ke=new Mg(H),he=new n1(I,k,pt,lt,me,ke),Pe=new E1(I,H),Ne=new r1,Se=new d1(pt),T=new vg(I,k,qe,Me,u,c),R=new g1(I,Me,lt),ue=new T1(se,Rt,lt,qe),Y=new bg(se,pt,Rt),Z=new Dg(se,pt,Rt),Rt.programs=he.programs,I.capabilities=lt,I.extensions=pt,I.properties=H,I.renderLists=Ne,I.shadowMap=R,I.state=qe,I.info=Rt}_!==$n&&(L=new Og(_,t.width,t.height,l,s,r));const Ae=new w1(I,se);this.xr=Ae,this.getContext=function(){return se},this.getContextAttributes=function(){return se.getContextAttributes()},this.forceContextLoss=function(){const N=pt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=pt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Ge},this.setPixelRatio=function(N){N!==void 0&&(Ge=N,this.setSize(Fe,Xe,!1))},this.getSize=function(N){return N.set(Fe,Xe)},this.setSize=function(N,ae,Ie=!0){if(Ae.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=N,Xe=ae,t.width=Math.floor(N*Ge),t.height=Math.floor(ae*Ge),Ie===!0&&(t.style.width=N+"px",t.style.height=ae+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,N,ae)},this.getDrawingBufferSize=function(N){return N.set(Fe*Ge,Xe*Ge).floor()},this.setDrawingBufferSize=function(N,ae,Ie){Fe=N,Xe=ae,Ge=Ie,t.width=Math.floor(N*Ie),t.height=Math.floor(ae*Ie),this.setViewport(0,0,N,ae)},this.setEffects=function(N){if(_===$n){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let ae=0;ae<N.length;ae++)if(N[ae].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(_e)},this.getViewport=function(N){return N.copy(Ye)},this.setViewport=function(N,ae,Ie,ye){N.isVector4?Ye.set(N.x,N.y,N.z,N.w):Ye.set(N,ae,Ie,ye),qe.viewport(_e.copy(Ye).multiplyScalar(dt()).round())},this.getScissor=function(N){return N.copy(xt)},this.setScissor=function(N,ae,Ie,ye){N.isVector4?xt.set(N.x,N.y,N.z,N.w):xt.set(N,ae,Ie,ye),qe.scissor(Le.copy(xt).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(N){qe.setScissorTest(ht=N)},this.setOpaqueSort=function(N){je=N},this.setTransparentSort=function(N){mt=N},this.getClearColor=function(N){return N.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(N=!0,ae=!0,Ie=!0){let ye=0;if(N){let Ee=!1;if(Ce!==null){const Ze=Ce.texture.format;Ee=g.has(Ze)}if(Ee){const Ze=Ce.texture.type,x=m.has(Ze),y=T.getClearColor(),z=T.getClearAlpha(),O=y.r,W=y.g,xe=y.b;x?(M[0]=O,M[1]=W,M[2]=xe,M[3]=z,se.clearBufferuiv(se.COLOR,0,M)):(C[0]=O,C[1]=W,C[2]=xe,C[3]=z,se.clearBufferiv(se.COLOR,0,C))}else ye|=se.COLOR_BUFFER_BIT}ae&&(ye|=se.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ie&&(ye|=se.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye!==0&&se.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),D=N},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),T.dispose(),Ne.dispose(),Se.dispose(),J.dispose(),H.dispose(),k.dispose(),Me.dispose(),q.dispose(),me.dispose(),ue.dispose(),he.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",it),Ae.removeEventListener("sessionend",Wt),gt.stop()};function He(N){N.preventDefault(),qc("WebGLRenderer: Context Lost."),F=!0}function $e(){qc("WebGLRenderer: Context Restored."),F=!1;const N=Rt.autoReset,ae=R.enabled,Ie=R.autoUpdate,ye=R.needsUpdate,Ee=R.type;Te(),Rt.autoReset=N,R.enabled=ae,R.autoUpdate=Ie,R.needsUpdate=ye,R.type=Ee}function Re(N){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function et(N){const ae=N.target;ae.removeEventListener("dispose",et),_t(ae)}function _t(N){tt(N),H.remove(N)}function tt(N){const ae=H.get(N).programs;ae!==void 0&&(ae.forEach(function(Ie){he.releaseProgram(Ie)}),N.isShaderMaterial&&he.releaseShaderCache(N))}this.renderBufferDirect=function(N,ae,Ie,ye,Ee,Ze){ae===null&&(ae=Ke);const x=Ee.isMesh&&Ee.matrixWorld.determinantAffine()<0,y=Fn(N,ae,Ie,ye,Ee);qe.setMaterial(ye,x);let z=Ie.index,O=1;if(ye.wireframe===!0){if(z=q.getWireframeAttribute(Ie),z===void 0)return;O=2}const W=Ie.drawRange,xe=Ie.attributes.position;let X=W.start*O,G=(W.start+W.count)*O;Ze!==null&&(X=Math.max(X,Ze.start*O),G=Math.min(G,(Ze.start+Ze.count)*O)),z!==null?(X=Math.max(X,0),G=Math.min(G,z.count)):xe!=null&&(X=Math.max(X,0),G=Math.min(G,xe.count));const we=G-X;if(we<0||we===1/0)return;me.setup(Ee,ye,y,Ie,z);let re,Ve=Y;if(z!==null&&(re=P.get(z),Ve=Z,Ve.setIndex(re)),Ee.isMesh)ye.wireframe===!0?(qe.setLineWidth(ye.wireframeLinewidth*dt()),Ve.setMode(se.LINES)):Ve.setMode(se.TRIANGLES);else if(Ee.isLine){let Je=ye.linewidth;Je===void 0&&(Je=1),qe.setLineWidth(Je*dt()),Ee.isLineSegments?Ve.setMode(se.LINES):Ee.isLineLoop?Ve.setMode(se.LINE_LOOP):Ve.setMode(se.LINE_STRIP)}else Ee.isPoints?Ve.setMode(se.POINTS):Ee.isSprite&&Ve.setMode(se.TRIANGLES);if(Ee.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount);else{const Je=Ee._multiDrawStarts,Ue=Ee._multiDrawCounts,ct=Ee._multiDrawCount,Qe=z?P.get(z).bytesPerElement:1,Dt=H.get(ye).currentProgram.getUniforms();for(let w=0;w<ct;w++)Dt.setValue(se,"_gl_DrawID",w),Ve.render(Je[w]/Qe,Ue[w])}else if(Ee.isInstancedMesh)Ve.renderInstances(X,we,Ee.count);else if(Ie.isInstancedBufferGeometry){const Je=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,Ue=Math.min(Ie.instanceCount,Je);Ve.renderInstances(X,we,Ue)}else Ve.render(X,we)};function jt(N,ae,Ie,ye){D!==null&&N.isNodeMaterial&&D.setObject(ye,N),vt===!0&&ke.setState(N,Ie,!1),N.transparent===!0&&N.side===ts&&N.forceSinglePass===!1?(N.side=Wn,N.needsUpdate=!0,wn(N,ae,ye),N.side=Fs,N.needsUpdate=!0,wn(N,ae,ye),N.side=ts):wn(N,ae,ye)}this.compile=function(N,ae,Ie=null){Ie===null&&(Ie=N),D!==null&&D.renderStart(N,ae,Ie),E=Se.get(Ie),E.init(ae),A.push(E),Ie.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(ae.layers)&&(E.pushLight(Ee),Ee.castShadow&&E.pushShadow(Ee))}),N!==Ie&&N.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(ae.layers)&&(E.pushLight(Ee),Ee.castShadow&&E.pushShadow(Ee))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,vt=ke.init(this.clippingPlanes,Nt),vt===!0&&ke.setGlobalState(this.clippingPlanes,ae),D!==null&&R.render(E.state.shadowsArray,Ie,ae);const ye=new Set;return N.traverse(function(Ee){if(!(Ee.isMesh||Ee.isPoints||Ee.isLine||Ee.isSprite))return;const Ze=Ee.material;if(Ze)if(Array.isArray(Ze))for(let x=0;x<Ze.length;x++){const y=Ze[x];jt(y,Ie,ae,Ee),ye.add(y)}else jt(Ze,Ie,ae,Ee),ye.add(Ze)}),E=A.pop(),D!==null&&D.renderEnd(),ye},this.compileAsync=function(N,ae,Ie=null){const ye=this.compile(N,ae,Ie);return new Promise(Ee=>{function Ze(){if(ye.forEach(function(x){const z=H.get(x).currentProgram;(z===void 0||z.isReady())&&ye.delete(x)}),ye.size===0){Ee(N);return}setTimeout(Ze,10)}pt.get("KHR_parallel_shader_compile")!==null?Ze():setTimeout(Ze,10)})};let qt=null;function en(N){qt&&qt(N)}function it(){gt.stop()}function Wt(){gt.start()}const gt=new _f;gt.setAnimationLoop(en),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(N){qt=N,Ae.setAnimationLoop(N),N===null?gt.stop():gt.start()},Ae.addEventListener("sessionstart",it),Ae.addEventListener("sessionend",Wt),this.render=function(N,ae){if(ae!==void 0&&ae.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(N,ae);const Ie=Ae.enabled===!0&&Ae.isPresenting===!0,ye=L!==null&&(Ce===null||Ie)&&L.begin(I,Ce);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(ae),ae=Ae.getCamera()),N.isScene===!0&&N.onBeforeRender(I,N,ae,Ce),E=Se.get(N,A.length),E.init(ae),E.state.textureUnits=J.getTextureUnits(),A.push(E),Tt.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ae.isArrayCamera?St.setFromArrayCamera(ae):at.setFromProjectionMatrix(Tt,Si,ae.reversedDepth),Nt=this.localClippingEnabled,vt=ke.init(this.clippingPlanes,Nt),S=Ne.get(N,b.length),S.init(),b.push(S),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){const x=I.xr.getDepthSensingMesh();x!==null&&Et(x,ae,-1/0,I.sortObjects)}Et(N,ae,0,I.sortObjects),S.finish(),D!==null&&D.updateLights(E.state.lightsArray),I.sortObjects===!0&&S.sort(je,mt),ut=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,ut&&T.addToRenderList(S,N),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ke.beginShadows();const Ee=E.state.shadowsArray;if(R.render(Ee,N,ae),vt===!0&&ke.endShadows(),(ye&&L.hasRenderPass())===!1){const x=S.opaque,y=S.transmissive;if(E.setupLights(),ae.isArrayCamera){const z=ae.cameras;if(y.length>0)for(let O=0,W=z.length;O<W;O++){const xe=z[O];$t(x,y,N,xe)}ut&&T.render(N);for(let O=0,W=z.length;O<W;O++){const xe=z[O];Zt(S,N,xe,xe.viewport)}}else y.length>0&&$t(x,y,N,ae),ut&&T.render(N),Zt(S,N,ae)}Ce!==null&&Q===0&&(J.updateMultisampleRenderTarget(Ce),J.updateRenderTargetMipmap(Ce)),ye&&L.end(I),N.isScene===!0&&N.onAfterRender(I,N,ae),me.resetDefaultState(),te=-1,be=null,A.pop(),A.length>0?(E=A[A.length-1],J.setTextureUnits(E.state.textureUnits),vt===!0&&ke.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,D!==null&&D.renderEnd()};function Et(N,ae,Ie,ye){if(N.visible===!1)return;if(N.layers.test(ae.layers)){if(N.isGroup)Ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ae);else if(N.isLight)E.pushLight(N),N.castShadow&&E.pushShadow(N);else if(N.isSprite){const x=ae.isArrayCamera?St:at;if(!N.frustumCulled||N.intersectsFrustum(x)){ye&&We.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Tt);const y=Me.update(N),z=N.material;z.visible&&S.push(N,y,z,Ie,We.z,null,ae)}}else if(N.isMesh||N.isLine||N.isPoints){const x=ae.isArrayCamera?St:at;if(!N.frustumCulled||N.intersectsFrustum(x)){const y=Me.update(N),z=N.material;if(ye&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),We.copy(N.boundingSphere.center)):(y.boundingSphere===null&&y.computeBoundingSphere(),We.copy(y.boundingSphere.center)),We.applyMatrix4(N.matrixWorld).applyMatrix4(Tt)),Array.isArray(z)){const O=y.groups;for(let W=0,xe=O.length;W<xe;W++){const X=O[W],G=z[X.materialIndex];G&&G.visible&&S.push(N,y,G,Ie,We.z,X,ae)}}else z.visible&&S.push(N,y,z,Ie,We.z,null,ae)}}}const Ze=N.children;for(let x=0,y=Ze.length;x<y;x++)Et(Ze[x],ae,Ie,ye)}function Zt(N,ae,Ie,ye){const{opaque:Ee,transmissive:Ze,transparent:x}=N;E.setupLightsView(Ie),vt===!0&&ke.setGlobalState(I.clippingPlanes,Ie),ye&&qe.viewport(_e.copy(ye)),Ee.length>0&&hn(Ee,ae,Ie),Ze.length>0&&hn(Ze,ae,Ie),x.length>0&&hn(x,ae,Ie),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function $t(N,ae,Ie,ye){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ye.id]===void 0){const X=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ye.id]=new Kn(1,1,{generateMipmaps:!0,type:X?Ri:$n,minFilter:rs,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}const Ze=E.state.transmissionRenderTarget[ye.id],x=ye.viewport||_e;Ze.setSize(x.z*I.transmissionResolutionScale,x.w*I.transmissionResolutionScale);const y=I.getRenderTarget(),z=I.getActiveCubeFace(),O=I.getActiveMipmapLevel();I.setRenderTarget(Ze),I.getClearColor(ie),ze=I.getClearAlpha(),ze<1&&I.setClearColor(16777215,.5),I.clear(),ut&&T.render(Ie);const W=I.toneMapping;I.toneMapping=Hi;const xe=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),E.setupLightsView(ye),vt===!0&&ke.setGlobalState(I.clippingPlanes,ye),hn(N,Ie,ye),J.updateMultisampleRenderTarget(Ze),J.updateRenderTargetMipmap(Ze),pt.has("WEBGL_multisampled_render_to_texture")===!1){let X=!1;for(let G=0,we=ae.length;G<we;G++){const re=ae[G],{object:Ve,geometry:Je,material:Ue,group:ct}=re;if(Ue.side===ts&&Ve.layers.test(ye.layers)){const Qe=Ue.side;Ue.side=Wn,Ue.needsUpdate=!0,Jn(Ve,Ie,ye,Je,Ue,ct),Ue.side=Qe,Ue.needsUpdate=!0,X=!0}}X===!0&&(J.updateMultisampleRenderTarget(Ze),J.updateRenderTargetMipmap(Ze))}I.setRenderTarget(y,z,O),I.setClearColor(ie,ze),xe!==void 0&&(ye.viewport=xe),I.toneMapping=W}function hn(N,ae,Ie){const ye=ae.isScene===!0?ae.overrideMaterial:null;for(let Ee=0,Ze=N.length;Ee<Ze;Ee++){const x=N[Ee],{object:y,geometry:z,group:O}=x;let W=x.material;W.allowOverride===!0&&ye!==null&&(W=ye),y.layers.test(Ie.layers)&&Jn(y,ae,Ie,z,W,O)}}function Jn(N,ae,Ie,ye,Ee,Ze){D!==null&&Ee.isNodeMaterial&&D.setObject(N,Ee),N.onBeforeRender(I,ae,Ie,ye,Ee,Ze),N.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Ee.onBeforeRender(I,ae,Ie,ye,N,Ze),Ee.transparent===!0&&Ee.side===ts&&Ee.forceSinglePass===!1?(Ee.side=Wn,Ee.needsUpdate=!0,I.renderBufferDirect(Ie,ae,ye,Ee,N,Ze),Ee.side=Fs,Ee.needsUpdate=!0,I.renderBufferDirect(Ie,ae,ye,Ee,N,Ze),Ee.side=ts):I.renderBufferDirect(Ie,ae,ye,Ee,N,Ze),N.onAfterRender(I,ae,Ie,ye,Ee,Ze)}function Wi(N){let ae=0;for(const Ie of N)Ie.texture!==null&&ae++;return ae}function wn(N,ae,Ie){ae.isScene!==!0&&(ae=Ke);const ye=H.get(N),Ee=E.state.lights,Ze=E.state.shadowsArray,x=Ee.state.version,y=he.getParameters(N,Ee.state,Ze,ae,Ie,E.state.lightProbeGridArray),z=he.getProgramCacheKey(y);let O=ye.programs;ye.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?ae.environment:null,ye.fog=ae.fog;const W=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ye.envMap=k.get(N.envMap||ye.environment,W),ye.envMapRotation=ye.environment!==null&&N.envMap===null?ae.environmentRotation:N.envMapRotation,O===void 0&&(N.addEventListener("dispose",et),O=new Map,ye.programs=O,ye.programVariants=new Map);let xe=O.get(z);if(xe!==void 0){if(ye.currentProgram===xe&&ye.lightsStateVersion===x)return ws(N,y),xe}else y.uniforms=he.getUniforms(N),D!==null&&N.isNodeMaterial&&D.build(N,Ie,y),N.onBeforeCompile(y,I),xe=he.acquireProgram(y,z),O.set(z,xe),ye.uniforms=y.uniforms;const X=ye.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(X.clippingPlanes=ke.uniform),ws(N,y),ye.needsLights=Tr(N),ye.lightsStateVersion=x,ye.needsLights&&(X.ambientLightColor.value=Ee.state.ambient,X.lightProbe.value=Ee.state.probe,X.sunLights.value=Ee.state.sun,X.sunLightShadows.value=Ee.state.sunShadow,X.directionalLights.value=Ee.state.directional,X.directionalLightShadows.value=Ee.state.directionalShadow,X.spotLights.value=Ee.state.spot,X.spotLightShadows.value=Ee.state.spotShadow,X.rectAreaLights.value=Ee.state.rectArea,X.ltc_1.value=Ee.state.rectAreaLTC1,X.ltc_2.value=Ee.state.rectAreaLTC2,X.pointLights.value=Ee.state.point,X.pointLightShadows.value=Ee.state.pointShadow,X.hemisphereLights.value=Ee.state.hemi,X.sunShadowMatrix.value=Ee.state.sunShadowMatrix,X.sunShadowCascade.value=Ee.state.sunShadowCascade,X.directionalShadowMatrix.value=Ee.state.directionalShadowMatrix,X.spotLightMatrix.value=Ee.state.spotLightMatrix,X.spotLightMap.value=Ee.state.spotLightMap,X.pointShadowMatrix.value=Ee.state.pointShadowMatrix),ye.numLightProbeGrids=Wi(E.state.lightProbeGridArray),ye.currentProgram=xe,ye.uniformsList=null,xe}function Hs(N,ae,Ie,ye,Ee){const Ze=H.get(N),x=Ze.currentProgram.id+","+ye+","+Ee;let y=Ze.programVariants.get(x);return y===void 0?(y=wn(N,ae,Ie),Ze.programVariants.set(x,y)):(Ze.currentProgram=y,Ze.uniformsList=null,Ze.outputColorSpace=ye,Ze.toneMapping=Ee),y}function Xi(N){if(N.uniformsList===null){const ae=N.currentProgram.getUniforms();N.uniformsList=Qo.seqWithValue(ae.seq,N.uniforms)}return N.uniformsList}function ws(N,ae){const Ie=H.get(N);Ie.outputColorSpace=ae.outputColorSpace,Ie.batching=ae.batching,Ie.batchingColor=ae.batchingColor,Ie.instancing=ae.instancing,Ie.instancingColor=ae.instancingColor,Ie.instancingMorph=ae.instancingMorph,Ie.skinning=ae.skinning,Ie.morphTargets=ae.morphTargets,Ie.morphNormals=ae.morphNormals,Ie.morphColors=ae.morphColors,Ie.morphTargetsCount=ae.morphTargetsCount,Ie.numClippingPlanes=ae.numClippingPlanes,Ie.numIntersection=ae.numClipIntersection,Ie.vertexAlphas=ae.vertexAlphas,Ie.vertexTangents=ae.vertexTangents,Ie.toneMapping=ae.toneMapping}function Fn(N,ae,Ie,ye,Ee){ae.isScene!==!0&&(ae=Ke),J.resetTextureUnits();const Ze=ae.fog,x=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial?ae.environment:null,y=Ce===null?I.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Gt.workingColorSpace,z=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial&&!ye.envMap||ye.isMeshPhongMaterial&&!ye.envMap,O=k.get(ye.envMap||x,z),W=ye.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,xe=!!Ie.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),X=!!Ie.morphAttributes.position,G=!!Ie.morphAttributes.normal,we=!!Ie.morphAttributes.color;let re=Hi;ye.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(re=I.toneMapping);const Ve=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,Je=Ve!==void 0?Ve.length:0,Ue=H.get(ye),ct=E.state.lights;if(vt===!0&&(Nt===!0||N!==be)){const ve=N===be&&ye.id===te;ke.setState(ye,N,ve)}let Qe=!1,Dt=!1;ye.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ct.state.version||Ee.isBatchedMesh&&Ue.batching===!1||!Ee.isBatchedMesh&&Ue.batching===!0||Ee.isBatchedMesh&&Ue.batchingColor===!0&&Ee._colorsTexture===null||Ee.isBatchedMesh&&Ue.batchingColor===!1&&Ee._colorsTexture!==null||Ee.isInstancedMesh&&Ue.instancing===!1||!Ee.isInstancedMesh&&Ue.instancing===!0||Ee.isSkinnedMesh&&Ue.skinning===!1||!Ee.isSkinnedMesh&&Ue.skinning===!0||Ee.isInstancedMesh&&Ue.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Ue.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Ue.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Ue.instancingMorph===!1&&Ee.morphTexture!==null||Ue.envMap!==O||ye.fog===!0&&Ue.fog!==Ze||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ke.numPlanes||Ue.numIntersection!==ke.numIntersection)||Ue.vertexAlphas!==W||Ue.vertexTangents!==xe||Ue.morphTargets!==X||Ue.morphNormals!==G||Ue.morphColors!==we||Ue.morphTargetsCount!==Je||Ue.numLightProbeGrids!==Wi(E.state.lightProbeGridArray)?Qe=!0:(Ue.outputColorSpace!==y||Ue.toneMapping!==re)&&(Dt=!0):(Qe=!0,Ue.__version=ye.version);let w=Ue.currentProgram;(Qe===!0||Dt===!0)&&(w=Dt===!0?Hs(ye,ae,Ee,y,re):wn(ye,ae,Ee),D&&ye.isNodeMaterial&&D.onUpdateProgram(ye,w,Ue));let V=!1,j=!1,de=!1;const ne=w.getUniforms(),ee=Ue.uniforms;if(qe.useProgram(w.program)&&(V=!0,j=!0,de=!0),ye.id!==te&&(te=ye.id,j=!0),V||be!==N){qe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ne.setValue(se,"projectionMatrix",N.projectionMatrix),ne.setValue(se,"viewMatrix",N.matrixWorldInverse);const De=ne.map.cameraPosition;De!==void 0&&De.setValue(se,nn.setFromMatrixPosition(N.matrixWorld)),lt.logarithmicDepthBuffer&&ne.setValue(se,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&ne.setValue(se,"isOrthographic",N.isOrthographicCamera===!0),be!==N&&(be=N,j=!0,de=!0)}if(Ue.needsLights&&(ct.state.sunShadowMap.length>0&&ne.setValue(se,"sunShadowMap",ct.state.sunShadowMap,J),ct.state.directionalShadowMap.length>0&&ne.setValue(se,"directionalShadowMap",ct.state.directionalShadowMap,J),ct.state.spotShadowMap.length>0&&ne.setValue(se,"spotShadowMap",ct.state.spotShadowMap,J),ct.state.pointShadowMap.length>0&&ne.setValue(se,"pointShadowMap",ct.state.pointShadowMap,J)),Ee.isSkinnedMesh){ne.setOptional(se,Ee,"bindMatrix"),ne.setOptional(se,Ee,"bindMatrixInverse");const ve=Ee.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ne.setValue(se,"boneTexture",ve.boneTexture,J))}Ee.isBatchedMesh&&(ne.setOptional(se,Ee,"batchingTexture"),ne.setValue(se,"batchingTexture",Ee._matricesTexture,J),ne.setOptional(se,Ee,"batchingIdTexture"),ne.setValue(se,"batchingIdTexture",Ee._indirectTexture,J),ne.setOptional(se,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&ne.setValue(se,"batchingColorTexture",Ee._colorsTexture,J));const pe=Ie.morphAttributes;if((pe.position!==void 0||pe.normal!==void 0||pe.color!==void 0)&&B.update(Ee,Ie,w),(j||Ue.receiveShadow!==Ee.receiveShadow)&&(Ue.receiveShadow=Ee.receiveShadow,ne.setValue(se,"receiveShadow",Ee.receiveShadow)),(ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial)&&ye.envMap===null&&ae.environment!==null&&(ee.envMapIntensity.value=ae.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=R1()),j){if(ne.setValue(se,"toneMappingExposure",I.toneMappingExposure),Ue.needsLights&&Er(ee,de),Ze&&ye.fog===!0&&Pe.refreshFogUniforms(ee,Ze),Pe.refreshMaterialUniforms(ee,ye,Ge,Xe,E.state.transmissionRenderTarget[N.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const ve=v;let De=0;for(const fe of E.state.lightProbeGridArray)fe.texture!==null&&(ve.textures[De]=fe.texture,ve.min[De]=fe.boundingBox.min,ve.max[De]=fe.boundingBox.max,ve.resolution[De]=fe.resolution,De++);for(const fe in ve)ve[fe].length=De;ee.probesSH.value=ve.textures,ee.probesMin.value=ve.min,ee.probesMax.value=ve.max,ee.probesResolution.value=ve.resolution}Qo.upload(se,Xi(Ue),ee,J)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Qo.upload(se,Xi(Ue),ee,J),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&ne.setValue(se,"center",Ee.center),ne.setValue(se,"modelViewMatrix",Ee.modelViewMatrix),ne.setValue(se,"normalMatrix",Ee.normalMatrix),ne.setValue(se,"modelMatrix",Ee.matrixWorld),ye.uniformsGroups!==void 0){const ve=ye.uniformsGroups;for(let De=0,fe=ve.length;De<fe;De++){const ce=ve[De];ue.update(ce,w),ue.bind(ce,w)}}return w}function Er(N,ae){N.ambientLightColor.needsUpdate=ae,N.lightProbe.needsUpdate=ae,N.sunLights.needsUpdate=ae,N.sunLightShadows.needsUpdate=ae,N.directionalLights.needsUpdate=ae,N.directionalLightShadows.needsUpdate=ae,N.pointLights.needsUpdate=ae,N.pointLightShadows.needsUpdate=ae,N.spotLights.needsUpdate=ae,N.spotLightShadows.needsUpdate=ae,N.rectAreaLights.needsUpdate=ae,N.hemisphereLights.needsUpdate=ae}function Tr(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return Ce},this.setRenderTargetTextures=function(N,ae,Ie){const ye=H.get(N);ye.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),H.get(N.texture).__webglTexture=ae,H.get(N.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Ie,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ae){const Ie=H.get(N);Ie.__webglFramebuffer=ae,Ie.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(N,ae=0,Ie=0){Ce=N,oe=ae,Q=Ie;let ye=null,Ee=!1,Ze=!1;if(N){const y=H.get(N);if(y.__useDefaultFramebuffer!==void 0){qe.bindFramebuffer(se.FRAMEBUFFER,y.__webglFramebuffer),_e.copy(N.viewport),Le.copy(N.scissor),Oe=N.scissorTest,qe.viewport(_e),qe.scissor(Le),qe.setScissorTest(Oe),te=-1;return}else if(y.__webglFramebuffer===void 0)J.setupRenderTarget(N);else if(y.__hasExternalTextures)J.rebindTextures(N,H.get(N.texture).__webglTexture,H.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const W=N.depthTexture;if(y.__boundDepthTexture!==W){if(W!==null&&H.has(W)&&(N.width!==W.image.width||N.height!==W.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(N)}}const z=N.texture;(z.isData3DTexture||z.isDataArrayTexture||z.isCompressedArrayTexture)&&(Ze=!0);const O=H.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(O[ae])?ye=O[ae][Ie]:ye=O[ae],Ee=!0):N.samples>0&&J.useMultisampledRTT(N)===!1?ye=H.get(N).__webglMultisampledFramebuffer:Array.isArray(O)?ye=O[Ie]:ye=O,_e.copy(N.viewport),Le.copy(N.scissor),Oe=N.scissorTest}else _e.copy(Ye).multiplyScalar(Ge).floor(),Le.copy(xt).multiplyScalar(Ge).floor(),Oe=ht;if(Ie!==0&&(ye=K),qe.bindFramebuffer(se.FRAMEBUFFER,ye)&&qe.drawBuffers(N,ye),qe.viewport(_e),qe.scissor(Le),qe.setScissorTest(Oe),Ee){const y=H.get(N.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_CUBE_MAP_POSITIVE_X+ae,y.__webglTexture,Ie)}else if(Ze){const y=ae;for(let z=0;z<N.textures.length;z++){const O=H.get(N.textures[z]);se.framebufferTextureLayer(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0+z,O.__webglTexture,Ie,y)}}else if(N!==null&&Ie!==0){const y=H.get(N.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_2D,y.__webglTexture,Ie)}te=-1};function Vs(N){const ae=H.get(N);return(ae.__readFormat!==N.format||ae.__readType!==N.type)&&(ae.__readFormat=N.format,ae.__readType=N.type,ae.__formatReadable=lt.textureFormatReadable(N.format),ae.__typeReadable=lt.textureTypeReadable(N.type)),ae}this.readRenderTargetPixels=function(N,ae,Ie,ye,Ee,Ze,x,y=0){if(!(N&&N.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let z=H.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&x!==void 0&&(z=z[x],Array.isArray(z)&&(z=z[0])),z){qe.bindFramebuffer(se.FRAMEBUFFER,z);try{const O=N.textures[y],W=O.format,xe=O.type;N.textures.length>1&&se.readBuffer(se.COLOR_ATTACHMENT0+y);const X=Vs(O);if(X.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(X.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=N.width-ye&&Ie>=0&&Ie<=N.height-Ee&&se.readPixels(ae,Ie,ye,Ee,ge.convert(W),ge.convert(xe),Ze)}finally{const O=Ce!==null?H.get(Ce).__webglFramebuffer:null;qe.bindFramebuffer(se.FRAMEBUFFER,O)}}},this.readRenderTargetPixelsAsync=async function(N,ae,Ie,ye,Ee,Ze,x,y=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let z=H.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&x!==void 0&&(z=z[x],Array.isArray(z)&&(z=z[0])),z)if(ae>=0&&ae<=N.width-ye&&Ie>=0&&Ie<=N.height-Ee){qe.bindFramebuffer(se.FRAMEBUFFER,z);const O=N.textures[y],W=O.format,xe=O.type;N.textures.length>1&&se.readBuffer(se.COLOR_ATTACHMENT0+y);const X=Vs(O);if(X.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(X.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const G=se.createBuffer();se.bindBuffer(se.PIXEL_PACK_BUFFER,G),se.bufferData(se.PIXEL_PACK_BUFFER,Ze.byteLength,se.STREAM_READ),se.readPixels(ae,Ie,ye,Ee,ge.convert(W),ge.convert(xe),0),se.bindBuffer(se.PIXEL_PACK_BUFFER,null);const we=Ce!==null?H.get(Ce).__webglFramebuffer:null;qe.bindFramebuffer(se.FRAMEBUFFER,we);const re=se.fenceSync(se.SYNC_GPU_COMMANDS_COMPLETE,0);return se.flush(),await Eh(se,re,4),se.bindBuffer(se.PIXEL_PACK_BUFFER,G),se.getBufferSubData(se.PIXEL_PACK_BUFFER,0,Ze),se.bindBuffer(se.PIXEL_PACK_BUFFER,null),se.deleteBuffer(G),se.deleteSync(re),Ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ae=null,Ie=0){const ye=Math.pow(2,-Ie),Ee=Math.floor(N.image.width*ye),Ze=Math.floor(N.image.height*ye),x=ae!==null?ae.x:0,y=ae!==null?ae.y:0;J.setTexture2D(N,0),se.copyTexSubImage2D(se.TEXTURE_2D,Ie,0,0,x,y,Ee,Ze),qe.unbindTexture()},this.copyTextureToTexture=function(N,ae,Ie=null,ye=null,Ee=0,Ze=0){let x,y,z,O,W,xe,X,G,we;const re=N.isCompressedTexture?N.mipmaps[Ze]:N.image;if(Ie!==null)x=Ie.max.x-Ie.min.x,y=Ie.max.y-Ie.min.y,z=Ie.isBox3?Ie.max.z-Ie.min.z:1,O=Ie.min.x,W=Ie.min.y,xe=Ie.isBox3?Ie.min.z:0;else{const ne=Math.pow(2,-Ee);x=Math.floor(re.width*ne),y=Math.floor(re.height*ne),N.isDataArrayTexture?z=re.depth:N.isData3DTexture?z=Math.floor(re.depth*ne):z=1,O=0,W=0,xe=0}ye!==null?(X=ye.x,G=ye.y,we=ye.z):(X=0,G=0,we=0);const Ve=ge.convert(ae.format),Je=ge.convert(ae.type);let Ue;ae.isData3DTexture?(J.setTexture3D(ae,0),Ue=se.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(J.setTexture2DArray(ae,0),Ue=se.TEXTURE_2D_ARRAY):(J.setTexture2D(ae,0),Ue=se.TEXTURE_2D),qe.activeTexture(se.TEXTURE0),qe.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,ae.flipY),qe.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),qe.pixelStorei(se.UNPACK_ALIGNMENT,ae.unpackAlignment);const ct=qe.getParameter(se.UNPACK_ROW_LENGTH),Qe=qe.getParameter(se.UNPACK_IMAGE_HEIGHT),Dt=qe.getParameter(se.UNPACK_SKIP_PIXELS),w=qe.getParameter(se.UNPACK_SKIP_ROWS),V=qe.getParameter(se.UNPACK_SKIP_IMAGES);qe.pixelStorei(se.UNPACK_ROW_LENGTH,re.width),qe.pixelStorei(se.UNPACK_IMAGE_HEIGHT,re.height),qe.pixelStorei(se.UNPACK_SKIP_PIXELS,O),qe.pixelStorei(se.UNPACK_SKIP_ROWS,W),qe.pixelStorei(se.UNPACK_SKIP_IMAGES,xe);const j=N.isDataArrayTexture||N.isData3DTexture,de=ae.isDataArrayTexture||ae.isData3DTexture;if(N.isDepthTexture){const ne=H.get(N),ee=H.get(ae),pe=H.get(ne.__renderTarget),ve=H.get(ee.__renderTarget);qe.bindFramebuffer(se.READ_FRAMEBUFFER,pe.__webglFramebuffer),qe.bindFramebuffer(se.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let De=0;De<z;De++)j&&(se.framebufferTextureLayer(se.READ_FRAMEBUFFER,se.COLOR_ATTACHMENT0,H.get(N).__webglTexture,Ee,xe+De),se.framebufferTextureLayer(se.DRAW_FRAMEBUFFER,se.COLOR_ATTACHMENT0,H.get(ae).__webglTexture,Ze,we+De)),se.blitFramebuffer(O,W,O+x,W+y,X,G,X+x,G+y,se.DEPTH_BUFFER_BIT,se.NEAREST);qe.bindFramebuffer(se.READ_FRAMEBUFFER,null),qe.bindFramebuffer(se.DRAW_FRAMEBUFFER,null)}else if(Ee!==0||N.isRenderTargetTexture||H.has(N)){const ne=H.get(N),ee=H.get(ae);qe.bindFramebuffer(se.READ_FRAMEBUFFER,U),qe.bindFramebuffer(se.DRAW_FRAMEBUFFER,$);for(let pe=0;pe<z;pe++)j?se.framebufferTextureLayer(se.READ_FRAMEBUFFER,se.COLOR_ATTACHMENT0,ne.__webglTexture,Ee,xe+pe):se.framebufferTexture2D(se.READ_FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_2D,ne.__webglTexture,Ee),de?se.framebufferTextureLayer(se.DRAW_FRAMEBUFFER,se.COLOR_ATTACHMENT0,ee.__webglTexture,Ze,we+pe):se.framebufferTexture2D(se.DRAW_FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_2D,ee.__webglTexture,Ze),Ee!==0?se.blitFramebuffer(O,W,O+x,W+y,X,G,X+x,G+y,se.COLOR_BUFFER_BIT,se.NEAREST):de?se.copyTexSubImage3D(Ue,Ze,X,G,we+pe,O,W,x,y):se.copyTexSubImage2D(Ue,Ze,X,G,O,W,x,y);qe.bindFramebuffer(se.READ_FRAMEBUFFER,null),qe.bindFramebuffer(se.DRAW_FRAMEBUFFER,null)}else de?N.isDataTexture||N.isData3DTexture?se.texSubImage3D(Ue,Ze,X,G,we,x,y,z,Ve,Je,re.data):ae.isCompressedArrayTexture?se.compressedTexSubImage3D(Ue,Ze,X,G,we,x,y,z,Ve,re.data):se.texSubImage3D(Ue,Ze,X,G,we,x,y,z,Ve,Je,re):N.isDataTexture?se.texSubImage2D(se.TEXTURE_2D,Ze,X,G,x,y,Ve,Je,re.data):N.isCompressedTexture?se.compressedTexSubImage2D(se.TEXTURE_2D,Ze,X,G,re.width,re.height,Ve,re.data):se.texSubImage2D(se.TEXTURE_2D,Ze,X,G,x,y,Ve,Je,re);qe.pixelStorei(se.UNPACK_ROW_LENGTH,ct),qe.pixelStorei(se.UNPACK_IMAGE_HEIGHT,Qe),qe.pixelStorei(se.UNPACK_SKIP_PIXELS,Dt),qe.pixelStorei(se.UNPACK_SKIP_ROWS,w),qe.pixelStorei(se.UNPACK_SKIP_IMAGES,V),Ze===0&&ae.generateMipmaps===!0&&ae.mipmapsAutoUpdate===!0&&se.generateMipmap(Ue),qe.unbindTexture()},this.initRenderTarget=function(N){H.get(N).__webglFramebuffer===void 0&&J.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?J.setTextureCube(N,0):N.isData3DTexture?J.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?J.setTexture2DArray(N,0):J.setTexture2D(N,0),qe.unbindTexture()},this.resetState=function(){oe=0,Q=0,Ce=null,qe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}}class P1 extends sf{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Yt;e.deleteAttribute("uv");const t=new _n({side:Wn}),i=new _n,s=new xf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Pt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new mi(e,i,6),l=new xn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const c=new Pt(e,ir(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const o=new Pt(e,ir(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);const d=new Pt(e,ir(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const h=new Pt(e,ir(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new Pt(e,ir(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const p=new Pt(e,ir(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ir(n){return new Cp({color:0,emissive:16777215,emissiveIntensity:n})}function k1(n){let e=n>>>0||2654435769;return function(){e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function sr(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function L1(n,e,t){const i=new Float32Array(t*t);for(let a=0;a<i.length;a++)i[a]=n();const s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=l/e*t,o=a/e*t,d=Math.floor(c),h=Math.floor(o),f=r(c-d),p=r(o-h),u=i[h%t*t+d%t],_=i[h%t*t+(d+1)%t],g=i[(h+1)%t*t+d%t],m=i[(h+1)%t*t+(d+1)%t];s[a*e+l]=(u*(1-f)+_*f)*(1-p)+(g*(1-f)+m*f)*p}return s}function Vu(n,e,t=4,i=5){const s=new Float32Array(e*e);let r=.5,a=0;for(let l=0;l<i;l++){const c=L1(n,e,t<<l);for(let o=0;o<s.length;o++)s[o]+=c[o]*r;a+=r,r*=.5}for(let l=0;l<s.length;l++)s[l]/=a;return s}function ol(n,e,t=!0){return n.colorSpace=e?Nn:yi,t&&(n.wrapS=n.wrapT=gr),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=rs,n.needsUpdate=!0,n}function Dr(n,e,t,{bump:i=2,grime:s=.35}={}){const r=k1(n),a=sr(e),l=sr(e),c=sr(e),o=sr(e),d=a.getContext("2d"),h=l.getContext("2d"),f=c.getContext("2d"),p=o.getContext("2d");h.fillStyle="#808080",h.fillRect(0,0,e,e),t(d,h,f,p,e,r);const u=d.getImageData(0,0,e,e),_=h.getImageData(0,0,e,e),g=f.getImageData(0,0,e,e),m=p.getImageData(0,0,e,e),M=Vu(r,e,4,6),C=Vu(r,e,32,3),v=new Float32Array(e*e);for(let I=0;I<e*e;I++){const F=1-s*Math.max(0,M[I]*1.6-.45);u.data[I*4]*=F,u.data[I*4+1]*=F,u.data[I*4+2]*=F*.98,v[I]=_.data[I*4]/255+(C[I]-.5)*.06,g.data[I*4]=Math.max(0,Math.min(255,g.data[I*4]+(M[I]-.5)*90+(C[I]-.5)*40))}d.putImageData(u,0,0);const S=new Uint8ClampedArray(e*e*4),E=new Uint8ClampedArray(e*e*4),b=(I,F)=>v[(F+e)%e*e+(I+e)%e];for(let I=0;I<e;I++)for(let F=0;F<e;F++){const D=(b(F+1,I)-b(F-1,I))*i*e/512*4,K=(b(F,I+1)-b(F,I-1))*i*e/512*4,U=1/Math.hypot(D,K,1),$=(I*e+F)*4;S[$]=(-D*U*.5+.5)*255,S[$+1]=(K*U*.5+.5)*255,S[$+2]=(U*.5+.5)*255,S[$+3]=255,E[$]=255,E[$+1]=g.data[$],E[$+2]=m.data[$],E[$+3]=255}const A=sr(e),L=sr(e);return A.getContext("2d").putImageData(new ImageData(S,e,e),0,0),L.getContext("2d").putImageData(new ImageData(E,e,e),0,0),{map:ol(new Zo(a),!0),normalMap:ol(new Zo(A),!1),orm:ol(new Zo(L),!1)}}const rn=n=>{const e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function Bs(n,e,t,i,s,r=.2,a=1){n.strokeStyle=s,n.lineCap="round";for(let l=0;l<i;l++){const c=e()*t,o=e()*t,d=e()*Math.PI,h=(.02+e()*r)*t;n.lineWidth=a*(.4+e()),n.globalAlpha=.15+e()*.5,n.beginPath(),n.moveTo(c,o),n.lineTo(c+Math.cos(d)*h,o+Math.sin(d)*h),n.stroke()}n.globalAlpha=1}function oc(n,e,t,i,s){for(let r=0;r<i;r++){const a=e()*t,l=e()*t*.6,c=(.15+e()*.5)*t,o=2+e()*10,d=n.createLinearGradient(0,l,0,l+c);d.addColorStop(0,s),d.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.12+e()*.25,n.fillStyle=d,n.fillRect(a,l,o,c)}n.globalAlpha=1}function I1(n,e,t,i,s,r){n.fillStyle="#8f9690",n.fillRect(0,0,s,s),t.fillStyle=rn(.62),t.fillRect(0,0,s,s),i.fillStyle=rn(.25),i.fillRect(0,0,s,s);const a=s/2;for(let l=0;l<2;l++)for(let c=0;c<2;c++){const o=c*a,d=l*a,h=.88+r()*.2;n.fillStyle=`rgb(${132*h|0},${141*h|0},${136*h|0})`,n.fillRect(o+3,d+3,a-6,a-6);const f=a*.12;e.fillStyle=rn(.56),e.fillRect(o+f,d+f,a-2*f,a-2*f),e.strokeStyle=rn(.36),e.lineWidth=3,e.strokeRect(o+f,d+f,a-2*f,a-2*f),n.strokeStyle="rgba(30,34,36,0.5)",n.lineWidth=2,n.strokeRect(o+f,d+f,a-2*f,a-2*f),e.strokeStyle=rn(.12),e.lineWidth=5,e.strokeRect(o,d,a,a),n.strokeStyle="#1a1d1f",n.lineWidth=4,n.strokeRect(o,d,a,a),t.strokeStyle=rn(.9),t.lineWidth=6,t.strokeRect(o,d,a,a);for(let p=0;p<6;p++)for(const[u,_]of[[o+f*.5+(a-f)*p/6+6,d+f*.5],[o+f*.5+(a-f)*p/6+6,d+a-f*.5],[o+f*.5,d+f*.5+(a-f)*p/6+6],[o+a-f*.5,d+f*.5+(a-f)*p/6+6]])e.fillStyle=rn(.85),e.beginPath(),e.arc(u,_,3.2,0,7),e.fill(),n.fillStyle="rgba(200,205,200,0.5)",n.beginPath(),n.arc(u-.6,_-.6,2.2,0,7),n.fill(),i.fillStyle=rn(.9),i.beginPath(),i.arc(u,_,3.2,0,7),i.fill()}for(let l=0;l<260;l++){const c=r()<.5,o=Math.round(r()*2)*a+(r()-.5)*22,d=r()*s,h=1+r()*5,f=c?o:d,p=c?d:o;n.fillStyle=`rgba(${70+r()*40|0},${72+r()*30|0},${70+r()*30|0},0.9)`,n.beginPath(),n.ellipse(f,p,h,h*(.4+r()),r()*3,0,7),n.fill(),i.fillStyle=rn(1),i.beginPath(),i.arc(f,p,h,0,7),i.fill(),t.fillStyle=rn(.35),t.beginPath(),t.arc(f,p,h,0,7),t.fill()}oc(n,r,s,46,"rgba(40,30,22,0.9)"),oc(t,r,s,30,"rgba(255,255,255,0.8)"),Bs(n,r,s,150,"#cfd3cf",.12,1),Bs(e,r,s,80,"#606060",.12,1.4)}function D1(n,e,t,i,s,r){n.fillStyle="#3a3d40",n.fillRect(0,0,s,s),t.fillStyle=rn(.5),t.fillRect(0,0,s,s),i.fillStyle=rn(.85),i.fillRect(0,0,s,s);const a=s/2;for(let o=0;o<2;o++)for(let d=0;d<2;d++){const h=d*a,f=o*a,p=.8+r()*.35;n.fillStyle=`rgb(${58*p|0},${61*p|0},${64*p|0})`,n.fillRect(h+2,f+2,a-4,a-4);const u=a/14;for(let _=0;_<14;_++)for(let g=0;g<14;g++){const m=h+(_+.5)*u,M=f+(g+.5)*u,C=(_+g)%2?.785:-.785;e.fillStyle=rn(.78),e.beginPath(),e.ellipse(m,M,u*.36,u*.11,C,0,7),e.fill(),n.fillStyle="rgba(120,124,128,0.35)",n.beginPath(),n.ellipse(m-.5,M-.5,u*.34,u*.09,C,0,7),n.fill(),t.fillStyle=rn(.3),t.beginPath(),t.ellipse(m,M,u*.34,u*.1,C,0,7),t.fill()}e.strokeStyle=rn(.1),e.lineWidth=6,e.strokeRect(h,f,a,a),n.strokeStyle="#0c0d0e",n.lineWidth=5,n.strokeRect(h,f,a,a);for(const[_,g]of[[h+14,f+14],[h+a-14,f+14],[h+14,f+a-14],[h+a-14,f+a-14]])e.fillStyle=rn(.25),e.beginPath(),e.arc(_,g,5,0,7),e.fill(),n.fillStyle="#17181a",n.beginPath(),n.arc(_,g,5,0,7),n.fill()}const l=n.createLinearGradient(0,0,s,0);l.addColorStop(.2,"rgba(150,155,160,0)"),l.addColorStop(.5,"rgba(150,155,160,0.16)"),l.addColorStop(.8,"rgba(150,155,160,0)"),n.fillStyle=l,n.fillRect(0,0,s,s);const c=t.createLinearGradient(0,0,s,0);c.addColorStop(.2,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.35)"),c.addColorStop(.8,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(0,0,s,s),Bs(n,r,s,260,"#8d9196",.2,1.2),Bs(t,r,s,200,"#202020",.2,2);for(let o=0;o<26;o++){const d=r()*s,h=r()*s,f=6+r()*34,p=n.createRadialGradient(d,h,0,d,h,f);p.addColorStop(0,"rgba(8,8,10,0.55)"),p.addColorStop(1,"rgba(8,8,10,0)"),n.fillStyle=p,n.fillRect(d-f,h-f,2*f,2*f);const u=t.createRadialGradient(d,h,0,d,h,f);u.addColorStop(0,"rgba(0,0,0,0.6)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(d-f,h-f,2*f,2*f)}}function z1(n,e,t,i,s,r){n.fillStyle="#6c7074",n.fillRect(0,0,s,s),t.fillStyle=rn(.42),t.fillRect(0,0,s,s),i.fillStyle=rn(1),i.fillRect(0,0,s,s);for(let a=0;a<1400;a++){const l=r()*s,c=r()*s,o=20+r()*160,d=90+r()*70|0;n.strokeStyle=`rgba(${d},${d+3},${d+6},0.25)`,n.lineWidth=1,n.beginPath(),n.moveTo(c,l),n.lineTo(c+o,l+(r()-.5)*2),n.stroke()}for(let a=0;a<60;a++){const l=r()*s,c=r()*s,o=8+r()*46,d=n.createRadialGradient(l,c,0,l,c,o);d.addColorStop(0,r()<.5?"rgba(92,52,28,0.5)":"rgba(20,20,24,0.5)"),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l-o,c-o,2*o,2*o);const h=t.createRadialGradient(l,c,0,l,c,o);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(l-o,c-o,2*o,2*o)}Bs(n,r,s,200,"#c2c6ca",.15,1),Bs(e,r,s,120,"#555",.15,1.5)}function N1(n,e,t,i,s,r){n.fillStyle="#e4e4e0",n.fillRect(0,0,s,s),t.fillStyle=rn(.55),t.fillRect(0,0,s,s),i.fillStyle=rn(.1),i.fillRect(0,0,s,s);for(let a=0;a<300;a++){const l=r()*s,c=r()*s,o=.8+r()*r()*r()*9;n.fillStyle=`rgba(${100+r()*50|0},${100+r()*45|0},${104+r()*40|0},0.8)`,n.beginPath(),n.ellipse(l,c,o,o*(.3+r()*.8),r()*3,0,7),n.fill(),i.fillStyle=rn(.5),i.beginPath(),i.arc(l,c,o,0,7),i.fill(),e.fillStyle=rn(.42),e.beginPath(),e.arc(l,c,o,0,7),e.fill(),t.fillStyle=rn(.3),t.beginPath(),t.arc(l,c,o,0,7),t.fill()}oc(n,r,s,30,"rgba(50,38,28,0.8)"),Bs(n,r,s,200,"#70706c",.1,1)}function U1(n,e,t,i,s,r){n.fillStyle="#d8d6d0",n.fillRect(0,0,s,s),t.fillStyle=rn(.92),t.fillRect(0,0,s,s),i.fillStyle=rn(0),i.fillRect(0,0,s,s);for(let a=0;a<s;a+=4)e.fillStyle=rn(.44),e.fillRect(0,a,s,2);for(let a=0;a<s;a+=4)e.fillStyle="rgba(160,160,160,0.5)",e.fillRect(a,0,2,s);for(let a=0;a<40;a++){const l=r()*s,c=6+r()*20,o=e.createLinearGradient(0,l,0,l+c);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.5)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,l,s,c),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,l+c*.6,s,c*.5)}for(let a=0;a<50;a++){const l=r()*s,c=r()*s,o=10+r()*50,d=n.createRadialGradient(l,c,0,l,c,o);d.addColorStop(0,"rgba(40,34,28,0.3)"),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l-o,c-o,2*o,2*o)}}let No=null;function Pf(){return No||(No={panel:Dr(11,1024,I1,{bump:2.4}),floor:Dr(23,1024,D1,{bump:3,grime:.45}),metal:Dr(37,512,z1,{bump:1.2}),paint:Dr(41,512,N1,{bump:1.6}),cloth:Dr(53,256,U1,{bump:2.2,grime:.2})},No)}const Wu={neonViolet:14242287,turquoise:8702925},ea=6,F1={uWake:{value:0},uTime:{value:0},uUzQ:{value:2},uUzOff:{value:0},uAO:{value:.5},uWakeA:{value:new Mt(Wu.turquoise)},uWakeB:{value:new Mt(Wu.neonViolet)}},O1=`
attribute vec3 aFlat; attribute vec3 aFlatN;
varying vec3 vFlat; varying vec3 vFlatN;
`,B1=`
varying vec3 vFlat; varying vec3 vFlatN;
uniform vec4 uFrost[${ea}];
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
  for (int i = 0; i < ${ea}; i++) {
    vec3 d = vFlat - uFrost[i].xyz; float r = uFrost[i].w * (1.0 + 0.4 * uWake) * 1.45;
    m0 = max(m0, 1.0 - dot(d, d) / (r * r));
  }
  if (m0 <= 0.0) return;
  float n1 = uzNoise(p * 2.3), n2 = uzNoise(p * 7.1), n3 = uzNoise(p * 23.0);
  float nz = n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
  float m = 0.0;
  for (int i = 0; i < ${ea}; i++) {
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
`,G1=`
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
`,H1=`
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= uzAO;
reflectedLight.indirectSpecular *= uzAO;
`;function V1(n){Object.assign(n.uniforms,F1,this.userData.room),n.vertexShader=O1+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlat = aFlat; vFlatN = aFlatN;`),n.fragmentShader=B1+n.fragmentShader.replace("#include <normal_fragment_maps>",G1).replace("#include <aomap_fragment>",H1)}function W1(n,e){return{uFrost:{value:Array.from({length:ea},()=>new on(0,-100,0,.001))},uRoomMin:{value:new le(...n)},uRoomMax:{value:new le(...e)}}}function zr(n,e,{color:t=16777215,rough:i=1,metal:s=1,normal:r=1}={}){const a=Pf()[n],l=new _n({map:a.map,normalMap:a.normalMap,roughnessMap:a.orm,metalnessMap:a.orm,color:t,roughness:i,metalness:s,vertexColors:!0});return l.normalScale.set(r,r),l.userData.room=e,l.onBeforeCompile=V1,l.customProgramCacheKey=()=>"uzor2",l}const ac={wall:["panel",16777215],wallDark:["panel",6120555],ceil:["panel",4014663],floor:["floor",16777215],steel:["metal",16777215],steelDark:["metal",4869458],bronze:["metal",12092746],copper:["metal",13662538],weld:["metal",15133938],orange:["paint",13132830],yellow:["paint",13214247],teal:["paint",3112838],white:["paint",14276559],paper:["paint",6118229],red:["paint",9316898],rubber:["cloth",1776671],cloth:["cloth",7305827],clothBlue:["cloth",3952491],clothWarm:["cloth",10123861]};function Di(n,e=1,t=null){const i=new bs({color:new Mt(n).multiplyScalar(e),map:t,toneMapped:!1});return i.userData.unlit=!0,i.userData.noShadow=!0,i}function X1(n){return{panel:zr("panel",n),floor:zr("floor",n,{rough:.85}),metal:zr("metal",n),paint:zr("paint",n),cloth:zr("cloth",n)}}const ai={max:.45,thin:.012,vol:.035,gap:.014,touch:.006,item:.6},Xr=n=>[n.x1-n.x0,n.y1-n.y0,n.z1-n.z0],q1=n=>{const[e,t,i]=Xr(n);return Math.max(e,t,i)<=ai.max&&t>=ai.thin&&Math.min(e,i)>=ai.thin&&e*t*i<=ai.vol};function $1(n,{floors:e=[0]}={}){const i=new Map,s=(m,M)=>m+","+M,r=(m,M)=>{if(!(m.x1-m.x0>60||m.z1-m.z0>200))for(let C=Math.floor((m.x0-.01)/.5);C<=Math.floor((m.x1+.01)/.5);C++)for(let v=Math.floor((m.z0-.01)/.5);v<=Math.floor((m.z1+.01)/.5);v++)M(s(C,v))},a=[];n.forEach((m,M)=>{m._n=M,m._small=q1(m),m.x1-m.x0>60||m.z1-m.z0>200?a.push(m):r(m,C=>(i.get(C)||i.set(C,[]).get(C)).push(m))});const l=m=>{const M=new Set(a);return r(m,C=>{for(const v of i.get(C)||[])M.add(v)}),M.delete(m),M},c=[],o=new Set;for(const m of n){if(!m._small||m.fix||m.loose||m.soft===!1)continue;const M=(m.x0+m.x1)/2,C=(m.y0+m.y1)/2,v=(m.z0+m.z1)/2,S=(m.x1-m.x0)*(m.z1-m.z0);let E=e.some(L=>Math.abs(m.y0-L)<=ai.gap),b=!1,A=!1;for(const L of l(m)){const I=(L.x1-L.x0)*(L.z1-L.z0),F=M>=L.x0-.005&&M<=L.x1+.005&&v>=L.z0-.005&&v<=L.z1+.005;if(F&&!L._small&&C>L.y0&&C<L.y1-.004){b=!0;break}F&&!E&&Math.abs(m.y0-L.y1)<=ai.gap&&(!L._small||I>=S*2.5)&&(E=!0),Math.abs(L.y0-m.y1)<=ai.gap&&I>S*1.5&&L.x0<m.x1&&L.x1>m.x0&&L.z0<m.z1&&L.z1>m.z0&&(A=!0)}b||A||(c.push(m),E&&o.add(m))}const d=new Map(c.map(m=>[m,m])),h=new Map(c.map(m=>[m,{x0:m.x0,x1:m.x1,y0:m.y0,y1:m.y1,z0:m.z0,z1:m.z1}])),f=m=>{for(;d.get(m)!==m;)d.set(m,d.get(d.get(m))),m=d.get(m);return m},p=new Set(c),u=ai.touch;for(const m of c)for(const M of l(m)){if(!p.has(M)||M._n<m._n||m.x0>M.x1+u||M.x0>m.x1+u||m.y0>M.y1+u||M.y0>m.y1+u||m.z0>M.z1+u||M.z0>m.z1+u||m.solo&&M.solo&&o.has(m)&&o.has(M))continue;const C=f(m),v=f(M);if(C===v)continue;const S=h.get(C),E=h.get(v),b={x0:Math.min(S.x0,E.x0),x1:Math.max(S.x1,E.x1),y0:Math.min(S.y0,E.y0),y1:Math.max(S.y1,E.y1),z0:Math.min(S.z0,E.z0),z1:Math.max(S.z1,E.z1)};Math.max(...Xr(b))>ai.item||(d.set(v,C),h.set(C,b))}const _=new Map;for(const m of c){const M=f(m);(_.get(M)||_.set(M,[]).get(M)).push(m)}const g=[];for(const m of _.values()){if(!m.some(E=>o.has(E)))continue;const M=h.get(f(m[0])),C=new Set(m);let v=!1;const S=[];for(const E of m)for(const b of l(E))if(!(C.has(b)||p.has(b)||b.fix||b.loose||Math.max(...Xr(b))>ai.max)&&!(E.x0>b.x1+u||b.x0>E.x1+u||E.y0>b.y1+u||b.y0>E.y1+u||E.z0>b.z1+u||b.z0>E.z1+u)){if(b.soft===!1){v=!0;break}b.y0>=M.y0+.008&&!b._small&&Math.max(Math.max(M.x1,b.x1)-Math.min(M.x0,b.x0),Math.max(M.z1,b.z1)-Math.min(M.z0,b.z0))<=ai.item&&(C.add(b),S.push(b))}if(!v){for(const E of S)M.x0=Math.min(M.x0,E.x0),M.x1=Math.max(M.x1,E.x1),M.y1=Math.max(M.y1,E.y1),M.z0=Math.min(M.z0,E.z0),M.z1=Math.max(M.z1,E.z1);g.push({parts:[...m,...S].map(E=>E._n),box:M})}}for(let m=g.length-1;m>=0;m--){const M=g[m].box;if(Math.max(...Xr(M))>.07)continue;const C=(M.x0+M.x1)/2,v=(M.z0+M.z1)/2,S=g.find(E=>E!==g[m]&&Math.max(...Xr(E.box))>.07&&C>E.box.x0&&C<E.box.x1&&v>E.box.z0&&v<E.box.z1&&M.y0>=E.box.y0+.015&&M.y0<=E.box.y1+ai.gap+.01);S&&(S.parts.push(...g[m].parts),S.box.y1=Math.max(S.box.y1,M.y1),g.splice(m,1))}return g.sort((m,M)=>m.parts[0]-M.parts[0]),g}function Y1(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,c=new gn;c.morphTargetsRelative=l;let o=0;for(let d=0;d<n.length;++d){const h=n[d];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,u,d),o+=u}}if(t){let d=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let u=0;u<p.count;++u)h.push(p.getX(u)+d);d+=n[f].attributes.position.count}c.setIndex(h)}for(const d in r){const h=Xu(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in a){const h=a[d][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<h;++f){const p=[];for(let _=0;_<a[d].length;++_)p.push(a[d][_][f]);const u=Xu(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(u)}}}return c}function Xu(n){let e,t,i,s=-1,r=0;for(let o=0;o<n.length;++o){const d=n[o];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),l=new bn(a,t,i);let c=0;for(let o=0;o<n.length;++o){const d=n[o];if(d.isInterleavedBufferAttribute){const h=c/t;for(let f=0,p=d.count;f<p;f++)for(let u=0;u<t;u++){const _=d.getComponent(f,u);l.setComponent(f+h,u,_)}}else a.set(d.array,c);c+=d.count*t}return s!==void 0&&(l.gpuType=s),l}const Nr=new le;function ri(n,e,t,i,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Nr.copy(e),Nr[i]=0,Nr.normalize();const o=.5*a/(a+l),d=1-Nr.angleTo(n)/c;return Math.sign(Nr[t])===1?d*o:l/(a+l)+o+o*(1-d)}class Ma extends Yt{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new le,o=new le,d=new le(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,u=h.length/6,_=new le,g=.5/a;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(c.fromArray(h,m),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[m+0]=d.x*Math.sign(c.x)+o.x*r,h[m+1]=d.y*Math.sign(c.y)+o.y*r,h[m+2]=d.z*Math.sign(c.z)+o.z*r,f[m+0]=o.x,f[m+1]=o.y,f[m+2]=o.z,Math.floor(m/u)){case 0:_.set(1,0,0),p[M+0]=ri(_,o,"z","y",r,i),p[M+1]=1-ri(_,o,"y","z",r,t);break;case 1:_.set(-1,0,0),p[M+0]=1-ri(_,o,"z","y",r,i),p[M+1]=1-ri(_,o,"y","z",r,t);break;case 2:_.set(0,1,0),p[M+0]=1-ri(_,o,"x","z",r,e),p[M+1]=ri(_,o,"z","x",r,i);break;case 3:_.set(0,-1,0),p[M+0]=1-ri(_,o,"x","z",r,e),p[M+1]=1-ri(_,o,"z","x",r,i);break;case 4:_.set(0,0,1),p[M+0]=1-ri(_,o,"x","y",r,e),p[M+1]=1-ri(_,o,"y","x",r,t);break;case 5:_.set(0,0,-1),p[M+0]=ri(_,o,"x","y",r,e),p[M+1]=1-ri(_,o,"y","x",r,t);break}}static fromJSON(e){return new Ma(e.width,e.height,e.depth,e.segments,e.radius)}}const Qr=42,Uo=new Mt,K1=new le(1,0,0);function kf(n){const e=n.z/Qr,t=Qr-n.y;return n.set(n.x,Qr-t*Math.cos(e),t*Math.sin(e))}function Ds(n,e=new An){return e.setFromAxisAngle(K1,-n/Qr)}function ti(n,e,t,i=new le){return kf(i.set(n,e,t))}function J1(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new le;for(let a=0;a<e.count;a++){const l=e.getX(a),c=e.getY(a),o=e.getZ(a);i[a*3]=l,i[a*3+1]=c,i[a*3+2]=o;const d=t.getX(a),h=t.getY(a),f=t.getZ(a);s[a*3]=d,s[a*3+1]=h,s[a*3+2]=f,kf(r.set(l,c,o)),e.setXYZ(a,r.x,r.y,r.z);const p=o/Qr,u=Math.cos(p),_=Math.sin(p);t.setXYZ(a,d,h*u+f*_,-h*_+f*u)}return n.setAttribute("aFlat",new bn(i,3)),n.setAttribute("aFlatN",new bn(s,3)),n.computeBoundingSphere(),n.computeBoundingBox(),n}new Xt;const j1=new Un,Z1=new le,Q1=new le(1,1,1),qu=[],ev={floors:[0]};function tv(n,e){const t=[],i=(d,h,f,p,u,_)=>{h-d>1e-4&&p-f>1e-4&&_-u>1e-4&&t.push({x0:d,x1:h,y0:f,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}class li{constructor({record:e=!1,tints:t=null}={}){this.bins=new Map,this.record=e,this.fix="",this.solo=!1,this.parts=[],this.tints=t||ac}fixed(e,t){const i=this.fix;this.fix=e||"закреплено";try{t()}finally{this.fix=i}return this}note(e,t){if(!this.record)return;t.computeBoundingBox();const i=t.boundingBox,s=this.tints[e],r={mat:e,fix:this.fix,solo:this.solo,soft:!!s,at:li.trace?li.trace():"",x0:i.min.x,x1:i.max.x,y0:i.min.y,y1:i.max.y,z0:i.min.z,z1:i.max.z};this.parts.push({p:r,g:t,bin:s?s[0]:e})}takeLoose(){const e=this.parts,t=$1(e.map(s=>s.p),{floors:ev.floors}),i=new Set;for(const s of t){const r=s.box,a=(r.x0+r.x1)/2,l=(r.y0+r.y1)/2,c=(r.z0+r.z1)/2,o="lz"+qu.length,d=s.parts.map(h=>{const f=e[h];return i.add(f.g),f.p.loose=o,f.g.translate(-a,-l,-c),{mat:f.p.mat,faktura:f.bin,g:f.g}});qu.push({id:o,x:a,y:l,z:c,h:[Math.max(.02,(r.x1-r.x0)/2),Math.max(.012,(r.y1-r.y0)/2),Math.max(.02,(r.z1-r.z0)/2)],vol:(r.x1-r.x0)*(r.y1-r.y0)*(r.z1-r.z0),geos:d})}if(i.size)for(const[s,r]of[...this.bins]){const a=r.filter(l=>!i.has(l));a.length?this.bins.set(s,a):this.bins.delete(s)}this.parts=[]}add(e,t,i){let s=t.index?t.toNonIndexed():t.clone();for(const a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);s.attributes.uv||s.setAttribute("uv",new bn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),this.note(e,s);const r=this.tints[e];if(r){Uo.set(r[1]);const a=s.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=Uo.r,l[c*3+1]=Uo.g,l[c*3+2]=Uo.b;s.setAttribute("color",new bn(l,3)),e=r[0]}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s),this}addColored(e,t){const i=t.index?t.toNonIndexed():t.clone();for(const s of Object.keys(i.attributes))["position","normal","uv","color"].includes(s)||i.deleteAttribute(s);if(i.attributes.uv||i.setAttribute("uv",new bn(new Float32Array(i.attributes.position.count*2),2)),!i.attributes.color){const s=i.attributes.position.count,r=new Float32Array(s*3).fill(1);i.setAttribute("color",new bn(r,3))}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(i),this}mtx(e,t,i,s=0,r=0,a=0,l=1,c=1,o=1){return new Xt().compose(Z1.set(e,t,i),new An().setFromEuler(j1.set(s,r,a,"YXZ")),Q1.set(l,c,o)).clone()}box(e,t,i,s,r,a,l,{rx:c=0,ry:o=0,rz:d=0,tile:h=2,uo:f=0,vo:p=0,bevel:u}={}){const _=c||o||d;if(li.holes&&li.holes.length&&!_&&!this.noHoles){const L={x0:t-r/2,x1:t+r/2,y0:i-a/2,y1:i+a/2,z0:s-l/2,z1:s+l/2},I=li.holes.filter(F=>F.x0<L.x1&&F.x1>L.x0&&F.y0<L.y1&&F.y1>L.y0&&F.z0<L.z1&&F.z1>L.z0);if(I.length){let F=[L];for(const D of I)F=F.flatMap(K=>tv(K,D));this.noHoles=!0;try{for(const D of F)this.box(e,(D.x0+D.x1)/2,(D.y0+D.y1)/2,(D.z0+D.z1)/2,D.x1-D.x0,D.y1-D.y0,D.z1-D.z0,{tile:h,uo:f,vo:p,bevel:0})}finally{this.noHoles=!1}return this}}const g=_?1:Math.max(1,Math.ceil(l/.8)),m=_&&Math.abs(Math.abs(o)-Math.PI/2)<.01?Math.max(1,Math.ceil(r/.8)):1,M=Math.min(r,a,l),C=Math.max(r,a,l);u===void 0&&(u=M>=.1&&C<=2.2&&g<=3?Math.min(.022,M*.14):0);const v=u?new Ma(r,a,l,1,u):new Yt(r,a,l,m,1,g),S=v.index?v.toNonIndexed():v,E=S.attributes.position,b=S.attributes.normal,A=S.attributes.uv;for(let L=0;L<E.count;L++){const I=E.getX(L)+(_?0:t),F=E.getY(L)+(_?0:i),D=E.getZ(L)+(_?0:s),K=Math.abs(b.getX(L)),U=Math.abs(b.getY(L));K>.5?A.setXY(L,D/h+f,F/h+p):U>.5?A.setXY(L,I/h+f,D/h+p):A.setXY(L,I/h+f,F/h+p)}return this.add(e,S,this.mtx(t,i,s,c,o,d))}slab(e,t,i,s,r,a,l,c){return this.box(e,(t+r)/2,(i+a)/2,(s+l)/2,Math.abs(r-t),Math.abs(a-i),Math.abs(l-s),c)}pipe(e,t,i,s,{seg:r=12,cap:a=!1}={}){const l=new le(...t),c=new le(...i),o=l.distanceTo(c),d=new Ni(s,s,o,r,Math.max(1,Math.ceil(o/.8)),!a),h=d.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,h.getX(p)*Math.max(1,Math.round(s*12)),h.getY(p)*o/2);const f=new An().setFromUnitVectors(new le(0,1,0),c.clone().sub(l).normalize());return this.add(e,d,new Xt().compose(l.clone().add(c).multiplyScalar(.5),f,new le(1,1,1)))}cable(e,t,i=.025,{seg:s=6,tension:r=.5}={}){const a=new df(t.map(c=>new le(...c)),!1,"catmullrom",r),l=Math.max(8,Math.ceil(a.getLength()/.12));return this.add(e,new Dc(a,l,i,s,!1))}wall(e,t,i,s,r,a,l,c,o=[],d){const h=o.slice().sort((_,g)=>_.a0-g.a0),f=(_,g,m,M)=>{g-_<1e-4||M-m<1e-4||(t==="x"?this.slab(e,i-c/2,m,_,i+c/2,M,g,d):this.slab(e,_,m,i-c/2,g,M,i+c/2,d))},p=.003;let u=s;for(const _ of h)f(u,_.a0-p,a,l),f(_.a0-p,_.a1+p,a,_.y0-p),f(_.a0-p,_.a1+p,_.y1+p,l),u=_.a1+p;return f(u,r,a,l),this}build(e,{shadows:t=!0}={}){this.record&&this.takeLoose();const i=new Is;for(const[s,r]of this.bins){const a=e[s];if(!a)throw new Error("нет материала "+s);const l=J1(Y1(r,!1));for(const o of r)o.dispose();const c=new Pt(l,a);c.name=s,c.castShadow=t&&!a.transparent&&!a.userData.noShadow,c.receiveShadow=!a.userData.unlit,i.add(c)}return this.bins.clear(),i}}class nv{constructor(e,{spots:t=3,points:i=3}={}){this.defs=[],this.spots=[],this.points=[],this.slotDef=[],this.dirty=[],this.rr=0,this.shadowsPerFrame=3,this.forceShadows=!1;for(let s=0;s<t;s++){const r=new gf(16777215,0,30,.6,.5,1.6);r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.0015,r.shadow.normalBias=.03,r.shadow.camera.near=.2,r.shadow.autoUpdate=!1,e.add(r,r.target),this.spots.push(r),this.slotDef.push(null),this.dirty.push(!0)}for(let s=0;s<i;s++){const r=new xf(16777215,0,12,1.8);e.add(r),this.points.push(r)}this.nSpots=t,this.nPoints=i}setTier({spots:e,shadowSpots:t,shadowSize:i,points:s,shadowsPerFrame:r}){this.nSpots=Math.min(e,this.spots.length),this.nPoints=Math.min(s,this.points.length),this.shadowsPerFrame=r,this.spots.forEach((a,l)=>{a.visible=l<this.nSpots,a.castShadow=l<t,a.shadow.mapSize.x!==i&&(a.shadow.mapSize.set(i,i),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),this.dirty[l]=!0}),this.points.forEach((a,l)=>{a.visible=l<this.nPoints})}add(e){return e.world=ti(...e.pos),e.to&&(e.worldTo=ti(...e.to)),e.reach=e.reach||26,e.col=new Mt(e.color),this.defs.push(e),e}touch(e,t){this.spots.forEach((i,s)=>{const r=this.slotDef[s];r&&Math.hypot(r.pos[0]-e,r.pos[2]-t)<(r.dist||14)+1&&(this.dirty[s]=!0)})}update(e,t,i,s=0,r=null){const a=(o,d,h)=>{const f=[];for(const p of this.defs){if(p.kind!==o||p.off)continue;const u=Math.hypot(p.pos[0]-e,p.pos[2]-t),_=1-Math.min(1,Math.max(0,(u-(p.reach-5))/5));_>0&&f.push([_*(p.prio||1),_,p])}f.sort((p,u)=>u[0]-p[0]);for(let p=0;p<d.length;p++){const u=d[p],_=p<h?f[p]:null;if(!_){u.intensity=0,o==="spot"&&(this.slotDef[p]=null);continue}const g=_[2],m=g.wakeKeep??.16;u.color.copy(g.col),s>0&&r&&u.color.lerp(r,s*.75),u.intensity=g.power*_[1]*(g.flicker?g.flicker(i):1)*(1-s*(1-m)),u.position.copy(g.world),u.distance=g.dist||14,u.decay=g.decay??(o==="spot"?1.6:1.8),o==="spot"&&(u.target.position.copy(g.worldTo),u.target.updateMatrixWorld(),u.angle=g.angle||.6,u.penumbra=g.penumbra??.6,u.shadow.camera.far=u.distance,u.shadow.camera.near=g.near||.2,this.slotDef[p]!==g&&(this.slotDef[p]=g,this.dirty[p]=!0))}};a("spot",this.spots,this.nSpots),a("point",this.points,this.nPoints);let l=this.forceShadows?99:this.shadowsPerFrame,c=0;for(let o=0;o<this.spots.length&&l>0;o++){const d=(this.rr+o)%this.spots.length,h=this.spots[d];!h.castShadow||!h.visible||(this.forceShadows||this.dirty[d]&&h.intensity>0)&&(h.shadow.needsUpdate=!0,this.dirty[d]=!1,l--,c++,this.rr=d+1)}return c}}let Ct=null;function Lf(n){Ct=n}function rr(n,e,t,i=1e9){let s=null,r=i,a=0,l=0;for(const o of t){let d=0,h=r,f=-1,p=0,u=!1;for(let _=0;_<3&&!u;_++){const g=_===0?o.x0:_===1?o.y0:o.z0,m=_===0?o.x1:_===1?o.y1:o.z1,M=n[_],C=e[_];if(Math.abs(C)<1e-9){(M<g||M>m)&&(u=!0);continue}let v=(g-M)/C,S=(m-M)/C,E=-1;if(v>S){const b=v;v=S,S=b,E=1}v>d&&(d=v,f=_,p=E),S<h&&(h=S),d>h&&(u=!0)}!u&&f>=0&&d>1e-4&&d<r&&(r=d,s=o,a=f,l=p)}if(!s)return null;const c=[0,0,0];return c[a]=l,{box:s,t:r,n:c}}const iv=(n,e,t)=>n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1;function sv(n,e,t,i,s){let r=0,a=1;const l=t-n,c=i-e;for(const[o,d]of[[-l,n-s.x0],[l,s.x1-n],[-c,e-s.z0],[c,s.z1-e]]){if(Math.abs(o)<1e-12){if(d<0)return!1;continue}const h=d/o;if(o<0){if(h>a)return!1;h>r&&(r=h)}else{if(h<r)return!1;h<a&&(a=h)}}return r<a}function pa(n,e,t,i,s,r,a,l=Ct.PH){if(l.legacyPush){for(const p of i)for(const u of p){if(!a(u))continue;const _=Math.max(u.x0,Math.min(n.x,u.x1)),g=Math.max(u.z0,Math.min(n.z,u.z1)),m=n.x-_,M=n.z-g,C=Math.hypot(m,M);if(C<r&&C>1e-6)n.x=_+m/C*r,n.z=g+M/C*r;else if(C<=1e-6){const v=[[u.x0-r-n.x,0],[u.x1+r-n.x,0],[0,u.z0-r-n.z],[0,u.z1+r-n.z]].sort((S,E)=>Math.abs(S[0]+S[1])-Math.abs(E[0]+E[1]))[0];n.x+=v[0],n.z+=v[1]}}return!1}const c=(p,u)=>{for(const _ of i)for(const g of _)if(a(g)&&iv(p,u,g))return g;return null},o=c(e,t);if(!o)for(const p of i)for(const u of p)a(u)&&sv(e,t,n.x,n.z,u)&&(n.x=e,n.z=t);for(let p=0;p<2;p++){for(const u of s){if(!a(u))continue;const _=n.x-u.x,g=n.z-u.z,m=Math.hypot(_,g),M=u.r+r;m<M&&m>1e-6&&(n.x=u.x+_/m*M,n.z=u.z+g/m*M)}for(const u of i)for(const _ of u){if(!a(_))continue;const g=Math.max(_.x0,Math.min(n.x,_.x1)),m=Math.max(_.z0,Math.min(n.z,_.z1)),M=n.x-g,C=n.z-m,v=Math.hypot(M,C);v<r&&v>1e-6&&(n.x=g+M/v*r,n.z=m+C/v*r)}}const d=c(n.x,n.z);if(!d)return!1;if(!o)return n.x=e,n.z=t,!0;const h=.01,f=[[d.x0-r-h,n.z],[d.x1+r+h,n.z],[n.x,d.z0-r-h],[n.x,d.z1+r+h]].filter(p=>!c(p[0],p[1])&&(l.exitAnywhere||Ct.placeAt(p[0],p[1],.02,n.y||0))).sort((p,u)=>Math.hypot(p[0]-n.x,p[1]-n.z)-Math.hypot(u[0]-n.x,u[1]-n.z));return f.length?(n.x=f[0][0],n.z=f[0][1]):(n.x=e,n.z=t),!0}function $u(n,e,t,i=.3,s=.6,r=n.x,a=n.z){return pa(n,r,a,[e.boxes],e.circles,t,l=>l.y1>i&&l.y0<s)}const Yu=n=>({x0:n.x-n.hx,x1:n.x+n.hx,z0:n.z-n.hz,z1:n.z+n.hz,y0:n.y-n.hy,y1:n.y+n.hy,body:n});function If(n,e,t,i,s=[],r=Ct.playerR*.75){let a=0;const l=c=>{c.y1>a&&c.y1<=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y1)};for(const c of i.boxes)c.y1<50&&l(c);for(const c of s)l(c);return a}function Fo(n,e,t,i,s=[],r=Ct.playerR*.9){let a=99;const l=c=>{c.y0<a&&c.y0>=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y0)};for(const c of i.boxes)c.y0>0&&l(c);for(const c of s)l(c);return a}function rv(n=Ct.spawn.x,e=Ct.spawn.z){return{x:n,z:e,y:0,vy:0,ground:!0,crouch:!1,crawl:!1,h:Ct.PH.stand,eye:Ct.PH.eye,landed:0,yaw:Ct.spawn.yaw,pitch:Ct.spawn.pitch,input:{forward:0,strafe:0,jump:!1,crouch:!1},speed:Ct.speed}}function ov(n,e,t,i=[],s=[]){const r=Math.max(-1,Math.min(1,n.input.forward)),a=Math.max(-1,Math.min(1,n.input.strafe)),l=Math.sin(n.yaw),c=Math.cos(n.yaw);n.crawl&&!n.input.crawl&&Fo(n.x,n.z,n.y+Ct.PH.crawl-.05,e,i,Ct.playerR+.06)>=n.y+Ct.PH.crouch&&(n.crawl=!1),n.input.crawl&&n.ground&&!n.noCrawl&&(n.crawl=!0),n.input.crouch||n.crawl?n.crouch=!0:n.crouch&&Fo(n.x,n.z,n.y+Ct.PH.crouch-.05,e,i)>=n.y+Ct.PH.stand&&(n.crouch=!1),n.h=n.crawl?Ct.PH.crawl:n.crouch?Ct.PH.crouch:Ct.PH.stand,n.eye+=((n.crawl?Ct.PH.eyeCrawl:n.crouch?Ct.PH.eyeCrouch:Ct.PH.eye)-n.eye)*Math.min(1,t*12);const o=n.crawl?Math.min(n.speed,Ct.PH.crawlSpeed):n.speed*(n.crouch?Ct.PH.crouchSpeed:1),d=n.ground||Ct.PH.legacyPush?Ct.PH.step:Ct.PH.ledge,h=n.y+d;let f=n.y+n.h;const p=S=>S.y1>h&&S.y0<f,u=Math.max(1,Math.ceil(o*t/.15)),_=n.y;for(let S=0;S<u;S++){const E=n.x,b=n.z;if(n.x+=(-l*r+c*a)*o*t/u,n.z+=(-c*r-l*a)*o*t/u,pa(n,E,b,[e.boxes,i],e.circles,Ct.playerR,p),n.crouch&&!n.crawl&&n.ground&&!n.noCrawl&&(r||a)){const A=o*t/u;if(Math.hypot(n.x-E,n.z-b)<A*.6){const I=n.x,F=n.z;f=n.y+Ct.PH.crawl,n.x=E+(-l*r+c*a)*A,n.z=b+(-c*r-l*a)*A,pa(n,E,b,[e.boxes,i],e.circles,Ct.playerR,p),Math.hypot(n.x-E,n.z-b)>A*.9?(n.crawl=!0,n.h=Ct.PH.crawl):(f=n.y+n.h,n.x=I,n.z=F)}}}{const S=Ct.boundsAt(n.x);n.x=Math.max(S.x0+Ct.playerR,Math.min(S.x1-Ct.playerR,n.x)),n.z=Math.max(S.z0+Ct.playerR,Math.min(S.z1-Ct.playerR,n.z))}const g=n.g||Ct.PH.g,m=n.jumpH||Ct.PH.jumpH;n.landed=0,n.input.jump&&n.ground&&Fo(n.x,n.z,n.y+n.h-.05,e,i)>n.y+n.h+.15&&(n.vy=Math.sqrt(2*g*m),n.ground=!1,n.jumped=!0),n.input.jump=!1,n.vy-=g*t;let M=n.y+n.vy*t;const C=If(n.x,n.z,n.y+(Ct.PH.legacyPush&&!n.ground?.02:d),e,i.concat(s));M<=C?(!n.ground&&n.vy<-1.5&&(n.landed=Math.min(1,-n.vy/6)),M=C,n.vy=0,n.ground=!0):M>C+.02&&(n.ground=!1);const v=Math.min(Fo(n.x,n.z,n.y+n.h-.05,e,i),Ct.roomHeight(n.x,n.z,_));M+n.h>v&&(M=v-n.h,n.vy>0&&(n.vy=0)),n.y=Math.max(0,M)}function av(n,e,t,i=[]){n.vy-=Ct.PH.gBody*t;let s=0;const r=Math.max(n.hx,n.hz),a=n.x,l=n.z;n.x+=n.vx*t,n.z+=n.vz*t;const c={x:n.x,z:n.z,y:n.y};$u(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l);let o=null,d=!1;for(const _ of i){if(_.y1<=n.y-n.hy+.05||_.y0>=n.y+n.hy)continue;const g=Math.min(c.x+n.hx-_.x0,_.x1-(c.x-n.hx)),m=Math.min(c.z+n.hz-_.z0,_.z1-(c.z-n.hz));g>0&&m>0&&(o=_,d=g<m,g<m?c.x+=c.x<(_.x0+_.x1)/2?-g:g:c.z+=c.z<(_.z0+_.z1)/2?-m:m)}let h=0;if(o){const _=c.x,g=c.z;$u(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l),Math.hypot(c.x-_,c.z-g)>.01&&(h=d?c.z<(o.z0+o.z1)/2?-1:1:c.x<(o.x0+o.x1)/2?-1:1)}Math.abs(c.x-n.x)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vx)/8)),n.vx*=-.25),Math.abs(c.z-n.z)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vz)/8)),n.vz*=-.25),h&&(s=0,d?n.vz=h*Ct.PH.squeeze:n.vx=h*Ct.PH.squeeze);{const _=Ct.boundsAt(c.x);n.x=Math.max(_.x0+r,Math.min(_.x1-r,c.x)),n.z=Math.max(_.z0+r,Math.min(_.z1-r,c.z))}const f=n.y-n.hy,p=n.y+n.vy*t,u=If(n.x,n.z,f+.03,e,i,r*.7);if(p-n.hy<=u){n.vy<-1.2&&(s=Math.max(s,Math.min(1,-n.vy/7))),n.y=u+n.hy,n.vy=n.vy<-2.5?-n.vy*.2:0;const _=Math.pow(.004,t);n.vx*=_,n.vz*=_,Math.abs(n.vx)+Math.abs(n.vz)<.05&&n.vy===0&&(n.vx=n.vz=0,n.rest=!0)}else n.y=p;return s}const lv=new vf(-1,1,1,-1,0,1);class cv extends gn{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}}const uv=new cv;class dv{constructor(e){this._mesh=new Pt(uv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const fv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",hv=`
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
  }`,pv=`
  uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
  vec3 tap(vec2 o) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb, vec3(0.0)), vec3(48.0)); }
  void main() {
    vec3 c = (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(0.95, 1.7, l), 1.0);
  }`,mv=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`;function gv(n,e,t,i){const s={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new le(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0}},r=M=>new dv(new Ms({...M,vertexShader:fv,depthTest:!1,depthWrite:!1})),a=r({uniforms:s,fragmentShader:hv}),l={tDiffuse:{value:null},uTexel:{value:new ft}},c={tDiffuse:{value:null},uDir:{value:new ft}},o=r({uniforms:l,fragmentShader:pv}),d=r({uniforms:c,fragmentShader:mv}),h=new ft;let f=null,p=null,u=[];const _=new Mt(0);function g(){f&&f.dispose();for(const v of u)v.a.dispose(),v.b.dispose();u=[],n.getDrawingBufferSize(h);const M=p.hdr&&!p.ldr?Ri:$n;f=new Kn(h.x,h.y,{type:M,samples:p.msaa});const C=p.bloomFrom||2;if(l.uTexel.value.set(C>1?1/h.x:0,C>1?1/h.y:0),p.bloom)for(let v=0;v<3;v++){const S=Math.max(8,h.x>>v+C),E=Math.max(8,h.y>>v+C),b={type:M,depthBuffer:!1};u.push({a:new Kn(S,E,b),b:new Kn(S,E,b),w:S,h:E})}}function m(M,C){c.tDiffuse.value=M.texture,c.uDir.value.set(1/C.w,0),n.setRenderTarget(C.b),d.render(n),c.tDiffuse.value=C.b.texture,c.uDir.value.set(0,1/C.h),n.setRenderTarget(C.a),d.render(n)}return{uniforms:s,configure(M){p={...M},g()},resize(){p&&g()},render(){n.setRenderTarget(f),n.setClearColor(_,1),n.clear(),p.prepass,n.render(e,t),s.tDiffuse.value=f.texture,u.length?(l.tDiffuse.value=f.texture,n.setRenderTarget(u[0].a),o.render(n),m(u[0].a,u[0]),m(u[0].a,u[1]),m(u[1].a,u[2]),s.tB0.value=u[0].a.texture,s.tB1.value=u[1].a.texture,s.tB2.value=u[2].a.texture,s.uBloom.value=.75):(s.tB0.value=s.tB1.value=s.tB2.value=f.texture,s.uBloom.value=0),n.setRenderTarget(null),a.render(n)}}}const xv={high:{msaa:2,bloom:!0,hdr:!0,spots:3,shadowSpots:3,shadowSize:1024,points:3,shadowsPerFrame:3,mirror:1,mirrorWorld:!0,prepass:!0,env:!0,uzor:2,sunSteps:24,particles:1,shafts:!0},medium:{msaa:0,bloom:!0,hdr:!0,spots:3,shadowSpots:2,shadowSize:512,points:3,shadowsPerFrame:1,mirror:.5,mirrorWorld:!0,prepass:!0,env:!0,uzor:1,sunSteps:12,particles:.5,shafts:!0},lite:{msaa:0,bloom:!1,hdr:!0,spots:3,shadowSpots:0,shadowSize:512,points:3,shadowsPerFrame:0,mirror:0,mirrorWorld:!0,prepass:!1,habMirror:.5,env:!0,uzor:0,sunSteps:0,particles:.25,shafts:!0}},vv={KeyE:"e",KeyF:"f",Space:"jump",KeyQ:"throw",KeyV:"kick"};function _v(n){return{fwd:(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),strafe:(n("KeyD")?1:0)-(n("KeyA")?1:0),run:n("ShiftLeft")||n("ShiftRight"),wheel:(n("KeyD")?1:0)-(n("KeyA")?1:0),eHeld:n("KeyE"),crouch:n("KeyC")}}const bv={e:"interact",f:"mode",jump:"jump",throw:"throw",kick:"kick"},Ku={interact:"e",mode:"f",jump:"jump",throw:"throw",kick:"kick"};function yv({coarse:n=!1,mut:e=[]}={}){const t=new Set,i=new Set(e),s={x:0,y:0,sprint:!1,lookX:0,lookY:0,cutter:!1,crouch:!1,crawl:!1,interactHold:!1,throwHold:!1,tool:""},r=new Set;let a=n?"touch":"kbm";const l=[];return{keys:t,touch:s,get device(){return a},setDevice(o){if(!(o!=="touch"&&o!=="kbm")&&!(i.has("nodevswitch")&&a!==o&&l.length)&&o!==a){a=o;for(const d of l)try{d(o)}catch{}}},onDevice(o){l.push(o)},keyDown(o){t.add(o);const d=vv[o];d&&r.add(bv[d])},keyUp(o){t.delete(o)},press(o){r.add(o)},drop(){r.clear(),s.lookX=s.lookY=0},stick(o,d,h=!1){s.x=o,s.y=d,s.sprint=!!h},look(o,d){s.lookX+=o,s.lookY+=d},hold(o,d){o in s&&o!=="tool"&&(s[o]=!!d)},want(o){(o==="cut"||o==="grip")&&(s.tool=o)},reset(){i.has("noreset")||(t.clear(),r.clear(),s.x=s.y=0,s.sprint=!1,s.lookX=s.lookY=0,s.cutter=!1,s.interactHold=!1,s.throwHold=!1,s.tool="")},frame(o,d){const h=p=>t.has(p),f=_v(h);o.fwd=f.fwd,o.strafe=f.strafe,o.run=f.run,o.wheel=f.wheel,o.eHeld=f.eHeld,o.crouch=f.crouch,o.tool="",o.crawl=!1,o.touch=a==="touch",(s.x||s.y)&&(o.fwd=s.y,o.strafe=s.x,o.run=s.sprint,o.wheel=Math.abs(s.x)>.3?Math.sign(s.x):0),(s.lookX||s.lookY)&&(d(s.lookX,s.lookY),s.lookX=s.lookY=0),s.crouch&&(o.crouch=!0),s.crawl&&(o.crawl=!0,o.crouch=!0),s.interactHold&&(o.eHeld=!0),o.throwHeld=h("KeyQ")||!!o.rmb||s.throwHold,s.tool&&(o.tool=s.tool,s.tool=""),s.cutter?(o.fire=!0,o.tool="cut",o.touchFire=!0):o.touchFire&&(o.fire=!1,o.touchFire=!1);for(const p of r)p==="grab"?(o.tool="grip",o.press.add("fire")):Ku[p]&&o.press.add(Ku[p]);return r.clear(),o}}}function Mv(n,e,t,i){const s=()=>{t.reset()};n.addEventListener("blur",()=>t.reset()),n.addEventListener("pagehide",s),e.addEventListener("visibilitychange",()=>{e.hidden&&s()})}const Ju={dist:.9,drop:.26},Bi={tap:.15,full:.65,kMax:1.3,v0:11.5,vMass:5,up:1.6};function wv(n){const e=Math.max(0,Math.min(1,(n-Bi.tap)/(Bi.full-Bi.tap)));return 1+(Bi.kMax-1)*e}const Sv=(n,e=1)=>(Bi.v0-Bi.vMass*n)*e;function Ev(n,e,t=1){const i=Sv(e,t);return[n[0]*i,n[1]*i+Bi.up,n[2]*i]}function Tv({mut:n=[]}={}){const e=new Set(n),t={lastFire:!1,gripFire:!1,gripAt:-1,q:-1,charge:0};return{s:t,sense(i){return i.fireNew=i.fire&&!t.lastFire||i.press.has("fire"),t.lastFire=i.fire,i.fireNew},modes(i,s,r=!0){const a=[];let l=s;return i.press.has("f")&&r&&(l=l==="grip"?"cut":"grip",a.push(l)),i.tool&&r&&l!==i.tool&&!e.has("notouchtool")&&(l=i.tool,a.push(l)),a},grip(i,{able:s=!0,holding:r=!1,t:a=0}={}){const l=s&&i.fireNew,c=!i.fire&&t.gripFire;return t.gripFire=i.fire,l?r?(t.gripAt=-1,"drop"):"take":c&&r&&t.gripAt>=0&&(a-t.gripAt>=.3||e.has("holdgrip"))?"drop":""},took(i){t.gripAt=i,t.q=-1,t.charge=0},throw(i,{holding:s=!1,t:r=0}={}){if(!s)return t.q=-1,t.charge=0,0;if(i.press.has("throw")&&t.q<0&&(t.q=r),t.q<0)return t.charge=0,0;if(i.throwHeld&&!e.has("nocharge"))return t.charge=Math.max(0,Math.min(1,(r-t.q-Bi.tap)/(Bi.full-Bi.tap))),0;const a=e.has("nocharge")?1:wv(r-t.q);return t.q=-1,t.charge=0,a},cutting:(i,s)=>s==="cut"&&!!i.fire,use:i=>!!i.eHeld}}const al={body:.42,eye:.3,speed:1.15},lo={hab_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[3,16],y:[2.5,4],z:[3,16]}},shaft_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[2,4],y:[6,12],z:[2,4]}},hold_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[6,12],y:[5,8],z:[4,10]}}},Av=Object.keys(lo),ma=["W","E","S","N"],Ps={W:"+x",E:"-x",S:"+z",N:"-z"},ta=n=>n==="W"||n==="E"?"z":"x",tn=(n,e,t,i,s,r,a,l,c)=>({id:n,kind:e,x0:Math.min(t,i),x1:Math.max(t,i),y0:Math.min(s,r),y1:Math.max(s,r),z0:Math.min(a,l),z1:Math.max(a,l),...c});function Rv(n,e,t=[]){const i=lo[n],[s,r,a]=e,l=i.wallT,c=[tn("floor","floor",-l,s+l,-i.floorT,0,-l,a+l),tn("ceil","ceil",-l,s+l,r,r+i.ceilT,-l,a+l)];for(const o of ma){const d=ta(o),h=d==="z"?a:s,f=t.filter(M=>M.side===o).sort((M,C)=>M.a0-C.a0),p=(M,C,v,S,E)=>{v-C<1e-4||E-S<1e-4||(o==="W"&&c.push(tn(M,"wall",-l,0,S,E,C,v,{side:o})),o==="E"&&c.push(tn(M,"wall",s,s+l,S,E,C,v,{side:o})),o==="S"&&c.push(tn(M,"wall",C,v,S,E,-l,0,{side:o})),o==="N"&&c.push(tn(M,"wall",C,v,S,E,a,a+l,{side:o})))},u=d==="x"?-l:0,_=d==="x"?h+l:h;let g=u,m=0;for(const M of f)p(`wall${o}${m++}`,g,M.a0,0,r),p(`wall${o}${m++}`,M.a0,M.a1,0,M.y0),p(`wall${o}${m++}`,M.a0,M.a1,M.y1,r),g=M.a1;p(`wall${o}${m++}`,g,_,0,r)}return c}function Cv(n,e,t){const i=lo[n],[s,,r]=e,a=i.wallT,l=i.stub.depth,c=t.y1+.3,o=t.y0||0,d=[],h=_=>`stub_${t.id}_${_}`,f=t.side==="W"||t.side==="S"?-a:t.side==="E"?s+a:r+a,p=t.side==="W"||t.side==="S"?-1:1,u=(_,g,m,M,C,v,S)=>{const[E,b]=[f+p*M,f+p*C];t.side==="W"||t.side==="E"?d.push(tn(h(_),"stub",E,b,v,S,g,m)):d.push(tn(h(_),"stub",g,m,v,S,E,b))};return u("floor",t.a0-.2,t.a1+.2,0,l+.2,o-.2,o),u("ceil",t.a0-.2,t.a1+.2,0,l+.2,c,c+.2),u("l",t.a0-.2,t.a0,0,l,o,c),u("r",t.a1,t.a1+.2,0,l,o,c),u("end",t.a0-.2,t.a1+.2,l,l+.2,o,c),d}const ll={cutRate:1,blastK:3.2},On=(n,e)=>({type:"integer",minimum:n,maximum:e}),pi=(n,e)=>({type:"number",minimum:n,maximum:e}),ju={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},cl={type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},qn=(n,e)=>e===90||e===270?[n[1],n[0]]:n;function Ur(n,e,t,i,s,r,a){const[l,,c]=n.size;return e==="W"?{x0:0,x1:a,z0:t,z1:i,y0:s,y1:r}:e==="E"?{x0:l-a,x1:l,z0:t,z1:i,y0:s,y1:r}:e==="S"?{x0:t,x1:i,z0:0,z1:a,y0:s,y1:r}:{x0:t,x1:i,z0:c-a,z1:c,y0:s,y1:r}}function Fr(n,e,t,i){const[s,,r]=n.size;return e==="W"?[i,t]:e==="E"?[s-i,t]:e==="S"?[t,i]:[t,r-i]}const an=(n,e)=>(n+e)/2,Uc={crate:{mount:"floor",cells:n=>n.size==="large"?[2,2]:[1,1],key:!1,params:{color:{type:"string",enum:["orange","teal","white"]},size:{type:"string",enum:["small","large"]}},compile(n,e){const t=n.size==="large",i=t?2:1,s=(n.at[0]+i/2)*e.G,r=(n.at[1]+i/2)*e.G,a=t?.42:.22;return{parts:[{id:n.id,prefab:n.id,kind:t?"crateL":"crate",shape:"box",h:[a,a,a],p:[s,a,r],yaw:0,mass:t?30:8,free:!0,mat:n.color||"orange"}]}}},shelf:{mount:"floor",cells:n=>qn([n.width||3,1],n.rot||0),key:!1,params:{width:On(2,4),levels:On(2,4),load:On(0,6),color:{type:"string",enum:["steel","steelDark","orange"]}},compile(n,e){const[t,i]=qn([n.width||3,1],n.rot||0),s=e.G,r=n.levels||3,a=.55,l=.12+r*a,c=n.at[0]*s+.03,o=(n.at[0]+t)*s-.03,d=n.at[1]*s+.03,h=(n.at[1]+i)*s-.03,f=.04,p=[],u=[],_=[];for(const[v,S]of[[c,d],[o-f,d],[c,h-f],[o-f,h-f]])p.push(tn(`${n.id}.post${p.length}`,"shelf",v,v+f,0,l,S,S+f,{prefab:n.id,mat:n.color||"steel"}));const g=[];for(let v=0;v<r;v++){const S=.1+v*a,E=`${n.id}.plank${v}`;g.push(S+.03),u.push({id:E,prefab:n.id,kind:"plank",shape:"box",h:[(o-c)/2,.015,(h-d)/2],p:[(c+o)/2,S+.015,(d+h)/2],yaw:0,mass:4*Math.max(t,i)/2,free:!1,mat:"steelDark"}),[[c,d],[o,d],[c,h],[o,h]].forEach(([b,A],L)=>_.push({id:`${E}.w${L}`,prefab:n.id,a:E,b:"world",at:[b,S+.015,A],strength:.8,kind:"weld"}))}const m=t>=i?"x":"z",M=Math.max(t,i),C=.16;for(let v=0;v<Math.min(n.load||0,M*r);v++){const S=Math.floor(v/M),E=v%M,b=(E+.5)*s+(m==="x"?n.at[0]*s:n.at[1]*s),A=m==="x"?(d+h)/2:(c+o)/2;u.push({id:`${n.id}.box${v}`,prefab:n.id,kind:"crate",shape:"box",h:[C,C,C],p:m==="x"?[b,g[S]+C,A]:[A,g[S]+C,b],yaw:0,mass:5,free:!0,mat:["orange","teal","white"][v%3]})}return{statics:p,parts:u,joints:_}}},sheet:{mount:"wall",cells:n=>n.size||[2,2],key:!1,params:{size:{type:"array",prefixItems:[On(1,4),On(1,3)],minItems:2,maxItems:2},mat:{type:"string",enum:["steel","steelDark","white","teal"]},strength:pi(.5,3)},compile(n,e){const[t,i]=n.size||[2,2],s=e.G,r=n.at[0]*s+.02,a=(n.at[0]+t)*s-.02,l=n.at[1]*s+.02,c=(n.at[1]+i)*s-.02,o=.012,d=.02+o,[h,,f]=e.size,p=an(r,a),u=an(l,c),_=ta(n.wall),g=n.strength??.8,m={W:[d,p],E:[h-d,p],S:[p,d],N:[p,f-d]}[n.wall],M=(S,E)=>({W:[d,E,S],E:[h-d,E,S],S:[S,E,d],N:[S,E,f-d]})[n.wall],C=[{id:n.id,prefab:n.id,kind:"sheet",shape:"box",h:_==="z"?[o,(c-l)/2,(a-r)/2]:[(a-r)/2,(c-l)/2,o],p:[m[0],u,m[1]],yaw:0,mass:Math.max(2,(a-r)*(c-l)*9),free:!1,mat:n.mat||"steel"}],v=[[r+.05,l+.05],[a-.05,l+.05],[r+.05,c-.05],[a-.05,c-.05]].map(([S,E],b)=>({id:`${n.id}.r${b}`,prefab:n.id,a:n.id,b:"world",at:M(S,E),strength:g,kind:"rivet"}));return{parts:C,joints:v}}},offcuts:{mount:"floor",cells:n=>qn([2,1],n.rot||0),key:!0,params:{rods:On(0,12),sheets:On(0,4)},compile(n,e){const[t,i]=qn([2,1],n.rot||0),s=e.G,r=t>i,a=(n.at[0]+t/2)*s,l=(n.at[1]+i/2)*s,c=[],o=3;for(let h=0;h<(n.rods??6);h++){const f=Math.floor(h/o),p=(h%o-(o-1)/2)*.12,u=.031+f*.062;c.push({id:`${n.id}.rod${h}`,prefab:n.id,kind:"rod",shape:"box",h:r?[.32,.03,.03]:[.03,.03,.32],p:r?[a,u,l+p]:[a+p,u,l],yaw:0,mass:2,free:!0,mat:"steelDark"})}const d=Math.ceil((n.rods??6)/o)*.062+.002;for(let h=0;h<(n.sheets||0);h++){const p=d+.012+h*.025;c.push({id:`${n.id}.sheet${h}`,prefab:n.id,kind:"sheet",shape:"box",h:r?[.36,.012,.2]:[.2,.012,.36],p:[a,p,l],yaw:0,mass:3,free:!0,mat:h%2?"white":"steel"})}return{parts:c,keys:[{id:n.id,at:[a,.1,l]}]}}},pallet:{mount:"floor",cells:()=>[2,2],key:!1,params:{load:On(0,4)},compile(n,e){const t=e.G,i=(n.at[0]+1)*t,s=(n.at[1]+1)*t,r=.07,a=[{id:n.id,prefab:n.id,kind:"pallet",shape:"box",h:[.47,r,.47],p:[i,r,s],yaw:0,mass:18,free:!0,mat:"wood"}];return[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,n.load||0).forEach(([l,c],o)=>a.push({id:`${n.id}.box${o}`,prefab:n.id,kind:"crate",shape:"box",h:[.2,.2,.2],p:[i+l*.23,2*r+.2,s+c*.23],yaw:0,mass:6,free:!0,mat:["teal","white","orange","teal"][o]})),{parts:a}}},pipe:{mount:"wall",cells:n=>[n.len||4,1],key:!1,params:{len:On(2,32),r:{type:"number",enum:[.04,.06,.1]},mat:{type:"string",enum:["steel","copper","steelDark"]}},compile(n,e){const t=e.G,i=n.r||.06,s=n.at[0]*t,r=(n.at[0]+(n.len||4))*t,a=(n.at[1]+.5)*t,l=i+.05,c=Ur(e,n.wall,s,r,a-i,a+i,l+i);return{statics:[tn(n.id,"pipe",c.x0,c.x1,c.y0,c.y1,c.z0,c.z1,{prefab:n.id,r:i,off:l,mat:n.mat||"steel",side:n.wall,a0:s,a1:r,y:a})]}}},vent:{mount:"wall",cells:()=>[1,1],key:!0,params:{},compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,[r,,a]=e.size,l=Fr(e,n.wall,i,.8),c={W:[0,s,i],E:[r,s,i],S:[i,s,0],N:[i,s,a]}[n.wall];return{panels:[{id:n.id,room:"",face:Ps[n.wall],x:c[0],y:c[1],z:c[2],depth:e.kit.niche.wall,panel:"vent"}],keys:[{id:n.id,at:[l[0],s,l[1]],face:Ps[n.wall]}]}}},gas_tank:{mount:"floor",cells:()=>[1,1],key:!0,params:{content:{type:"string",enum:["O2","N2","H2"]},charge:pi(.5,2),fuse:pi(.5,3)},required:["content"],compile(n,e){const t=(n.at[0]+.5)*e.G,i=(n.at[1]+.5)*e.G;return{parts:[{id:n.id,prefab:n.id,kind:"tank",shape:"cyl",h:[.12,.32,.12],p:[t,.32,i],yaw:0,mass:12,free:!0,mat:n.content,tank:{charge:n.charge??1,fuse:n.fuse??1.2,radius:4.5}}],keys:[{id:n.id,at:[t,.5,i]}]}}},table_cuttable:{mount:"floor",cells:n=>n.size||[3,2],key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:4},minItems:2,maxItems:2},strength:pi(.5,3),top:{type:"string",enum:["white","steel"]}},compile(n,e){const[t,i]=qn(n.size||[3,2],n.rot||0),s=e.G,r=n.at[0]*s+.05,a=(n.at[0]+t)*s-.05,l=n.at[1]*s+.05,c=(n.at[1]+i)*s-.05,o=.76,d=.05,h=an(r,a),f=an(l,c),p=o-d,u=n.strength??1.2,_=[{id:n.id+".top",prefab:n.id,kind:"top",shape:"box",h:[(a-r)/2,d/2,(c-l)/2],p:[h,o-d/2,f],yaw:0,mass:14,free:!1,mat:n.top||"white"}],g=[];return[[r+.08,l+.08],[a-.08,l+.08],[r+.08,c-.08],[a-.08,c-.08]].forEach(([m,M],C)=>{const v=`${n.id}.leg${C}`;_.push({id:v,prefab:n.id,kind:"leg",shape:"box",h:[.03,p/2,.03],p:[m,p/2,M],yaw:0,mass:2,free:!1,mat:"steelDark"}),g.push({id:`${n.id}.cut${C}`,prefab:n.id,a:n.id+".top",b:v,at:[m,p,M],strength:u,kind:"weld"})}),{parts:_,joints:g,keys:[{id:n.id,at:[h,o,f]}]}}},cabinet:{mount:"floor",cells:()=>[2,1],key:!0,params:{color:{type:"string",enum:["white","teal","steel"]},strength:pi(.5,3)},compile(n,e){const t=n.rot||0,[i,s]=qn([2,1],t),r=e.G,a=1.9,l=n.strength??1.5,c=n.at[0]*r+.02,o=(n.at[0]+i)*r-.02,d=n.at[1]*r+.02,h=(n.at[1]+s)*r-.02,f={0:"+z",90:"+x",180:"-z",270:"-x"}[t],p=f[1]==="z"?"x":"z",u=f[0]==="+"?1:-1,_=.03,g=.003,m=.025,M=.05,C=.03,v=p==="x"?c:d,S=p==="x"?o:h,E=an(v,S),b=f==="+z"?h:f==="-z"?d:f==="+x"?o:c,A=f==="+z"?d:f==="-z"?h:f==="+x"?c:o,L=b-u*(_+g),I=[],F=n.color==="teal"?"teal":n.color==="steel"?"steel":"white",D=(_e,Le,Oe,ie,ze,Fe,Xe,Ge)=>I.push(p==="x"?tn(_e,"cabinet",Le,Oe,ie,ze,Fe,Xe,{prefab:n.id,mat:Ge}):tn(_e,"cabinet",Fe,Xe,ie,ze,Le,Oe,{prefab:n.id,mat:Ge})),K=[],U=[],$=.002,oe=(_e,Le,Oe,ie,ze,Fe,Xe,Ge,je,mt)=>{const[Ye,xt]=[Math.min(Xe,Ge),Math.max(Xe,Ge)],ht=(vt,Nt,Tt)=>p==="x"?[vt,Nt,Tt]:[Tt,Nt,vt],at=ht((ie-Oe)/2-$,(Fe-ze)/2-$,(xt-Ye)/2-$),St=ht(an(Oe,ie),an(ze,Fe),an(Ye,xt));K.push({id:_e,prefab:n.id,kind:Le,shape:"box",h:at,p:St,yaw:0,mass:Math.max(1.5,+(8*at[0]*at[1]*at[2]*600).toFixed(1)),free:!1,mat:je}),mt.forEach(([vt,Nt,Tt],nn)=>U.push({id:`${_e}.d${nn}`,prefab:n.id,a:_e,b:"world",at:ht(vt,Nt,Tt),strength:l*.5,kind:"dowel"}))},Q=A+u*m,Ce=(_e,Le)=>_e.flatMap(Oe=>Le.map(ie=>[Oe,ie])),te=.05;oe(`${n.id}.back`,"side",v,S,0,a,A,Q,"steelDark",Ce([v+te,S-te],[te,a-te]).map(([_e,Le])=>[_e,Le,Q])),oe(`${n.id}.l`,"side",v,v+m,0,a,Q,L,F,Ce([te,a-te],[Q+u*te,L-u*te]).map(([_e,Le])=>[v,_e,Le])),oe(`${n.id}.r`,"side",S-m,S,0,a,Q,L,F,Ce([te,a-te],[Q+u*te,L-u*te]).map(([_e,Le])=>[S,_e,Le])),oe(`${n.id}.bottom`,"side",v+m,S-m,0,.08,Q,L,F,Ce([v+m+te,S-m-te],[Q+u*te,L-u*te]).map(([_e,Le])=>[_e,.08,Le])),oe(`${n.id}.top`,"side",v+m,S-m,a-m,a,Q,L,F,Ce([v+m+te,S-m-te],[Q+u*te,L-u*te]).map(([_e,Le])=>[_e,a,Le]));for(const[_e,Le]of[.65,1.25].entries())oe(`${n.id}.shelf${_e}`,"plank",v+m,S-m,Le,Le+.024,Q+u*C,L-u*C,"wood",Ce([v+m+.04,S-m-.04],[Q+u*(C+.03),L-u*(C+.03)]).map(([Oe,ie])=>[Oe,Le+.024,ie]));D(`${n.id}.bl`,v+m,v+M,.08,a-m,Q,Q+u*C,"steel"),D(`${n.id}.br`,S-M,S-m,.08,a-m,Q,Q+u*C,"steel"),D(`${n.id}.bt`,v+M,S-M,a-M,a-m,Q,Q+u*C,"steel"),D(`${n.id}.fl`,v+m,v+M,.08,a-m,L-u*C,L,"steel"),D(`${n.id}.fr`,S-M,S-m,.08,a-m,L-u*C,L,"steel"),D(`${n.id}.ft`,v+M,S-M,a-M,a-m,L-u*C,L,"steel"),[[v,E,0],[E,S,1]].forEach(([_e,Le,Oe])=>{const ie=(Le-_e)/2-.004,ze=an(_e,Le),Fe=Oe===0?_e+.004:Le-.004,Xe=a/2-.03,Ge=L+u*(g+_/2),je=L+u*(g+_),mt=p==="x"?[ze,a/2,Ge]:[Ge,a/2,ze],Ye=p==="x"?[Fe,a/2,je]:[je,a/2,Fe],xt=`${n.id}.leaf${Oe}`;K.push({id:xt,prefab:n.id,kind:"leaf",shape:"box",h:p==="x"?[ie,Xe,_/2]:[_/2,Xe,ie],p:mt,yaw:0,mass:3,free:!1,mat:n.color||"white",hinge:{at:Ye,side:Oe,along:p,sg:u,ys:[-Xe+.22,0,Xe-.22]}});for(const[ht,at]of[-Xe+.22,0,Xe-.22].entries())U.push({id:`${n.id}.hinge${Oe}.${ht}`,prefab:n.id,a:xt,b:"world",at:[Ye[0],Ye[1]+at,Ye[2]],strength:l*.5,kind:"hinge"})});const be=f[1]==="z"?[an(c,o),L+u*.8]:[L+u*.8,an(d,h)];return{statics:I,parts:K,joints:U,keys:[{id:n.id,at:[be[0],1,be[1]],face:f}],opens:[{id:n.id,leaves:K.filter(_e=>_e.hinge).map(_e=>_e.id),face:f}]}}},trap_hatch:{mount:"floor",cells:()=>[2,2],key:!0,params:{number:On(100,999)},required:["number"],compile(n,e){const t=e.G,i=n.at[0]*t,s=n.at[1]*t,r=i+2*t,a=s+2*t;return{hatches:[{id:n.id,number:n.number,x0:i+.05,x1:r-.05,z0:s+.05,z1:a-.05}],keys:[{id:n.id,at:[an(i,r),.05,an(s,a)]}]}}},breaker:{mount:"wall",cells:()=>[1,2],key:!0,net:"source",params:{on:{type:"boolean"}},compile(n,e){const t=e.G,i=n.at[0]*t+.05,s=(n.at[0]+1)*t-.05,r=n.at[1]*t,a=r+2*t-.1,l=Ur(e,n.wall,i,s,r,a,.14),c=Fr(e,n.wall,an(i,s),.9);return{statics:[tn(n.id,"breaker",l.x0,l.x1,l.y0,l.y1,l.z0,l.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"breaker",on:n.on!==!1}},keys:[{id:n.id,at:[c[0],an(r,a),c[1]],face:Ps[n.wall]}]}}},screen:{mount:"wall",cells:n=>n.size||[2,1],key:!0,net:"consumer",text:["text"],params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:4},minItems:2,maxItems:2},text:ju},required:["text"],compile(n,e){const[t,i]=n.size||[2,1],s=e.G,r=n.at[0]*s+.03,a=(n.at[0]+t)*s-.03,l=n.at[1]*s+.03,c=(n.at[1]+i)*s-.03,o=Ur(e,n.wall,r,a,l,c,.05),d=Fr(e,n.wall,an(r,a),1.1);return{statics:[tn(n.id,"screen",o.x0,o.x1,o.y0,o.y1,o.z0,o.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"screen"}},texts:[{id:n.id,key:n.text,kind:"screen",w:a-r,h:c-l}],keys:[{id:n.id,at:[d[0],an(l,c),d[1]],face:Ps[n.wall]}]}}},note:{mount:"wall",cells:()=>[1,1],key:!0,text:["text"],params:{text:ju},required:["text"],compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,r=Ur(e,n.wall,i-.105,i+.105,s-.15,s+.15,.01),a=Fr(e,n.wall,i,.8);return{statics:[tn(n.id,"note",r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,{prefab:n.id,thin:!0})],texts:[{id:n.id,key:n.text,kind:"note"}],keys:[{id:n.id,at:[a[0],s,a[1]],face:Ps[n.wall]}]}}},window:{mount:"wall",cells:n=>n.size||[3,2],key:!0,hole:!0,params:{size:{type:"array",prefixItems:[On(2,6),On(2,4)],minItems:2,maxItems:2},strength:pi(.5,4)},compile(n,e){const[t,i]=n.size||[3,2],s=e.G,r=n.at[0]*s,a=(n.at[0]+t)*s,l=n.at[1]*s,c=(n.at[1]+i)*s,o=e.kit.wallT,d=Ur(e,n.wall,r,a,l,c,0),h=Fr(e,n.wall,an(r,a),1),f={W:[-o/2,null],E:[e.size[0]+o/2,null],S:[null,-o/2],N:[null,e.size[2]+o/2]}[n.wall],p=f[0]!==null?tn(n.id,"glass",f[0]-.02,f[0]+.02,l,c,r,a,{prefab:n.id}):tn(n.id,"glass",r,a,l,c,f[1]-.02,f[1]+.02,{prefab:n.id});return{holes:[{side:n.wall,a0:r,a1:a,y0:l,y1:c,id:n.id}],statics:[p],windows:[{id:n.id,side:n.wall,a0:r,a1:a,y0:l,y1:c,strength:n.strength??2,at:[an(d.x0,d.x1),an(l,c),an(d.z0,d.z1)]}],keys:[{id:n.id,at:[h[0],an(l,c),h[1]],face:Ps[n.wall]}]}}},lamp:{mount:"ceil",cells:n=>qn([1,2],n.rot||0),net:"consumer",params:{color:{type:"string",enum:["cool","warm"]},power:pi(.5,3)},compile(n,e){const[t,i]=qn([1,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=e.size[1];return{nodes:{[n.id]:{kind:"lamp"}},lights:[{id:n.id,kind:"spot",pos:[r,l-.12,a],to:[r,0,a],color:n.color==="warm"?16765600:14083839,power:14*(n.power??1.2)*Math.max(1,(l/3)**1.5),dist:Math.max(9,l+4),angle:l>5?.6:1.05,penumbra:.7}],fixtures:[{id:n.id,x:r,z:a,w:t*s-.16,l:i*s-.16,y:l}]}}},lift:{mount:"floor",cells:n=>qn(n.size||[3,3],n.rot||0),net:"consumer",key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:6},minItems:2,maxItems:2},top:pi(1,6),speed:pi(.2,1),button:cl},required:["top","button"],compile(n,e){const[t,i]=qn(n.size||[3,3],n.rot||0),s=e.G,r=n.at[0]*s+.04,a=(n.at[0]+t)*s-.04,l=n.at[1]*s+.04,c=(n.at[1]+i)*s-.04,o=an(r,a),d=an(l,c),h=.06,f=(n.button[0]+.5)*s,p=(n.button[1]+.5)*s;return{nodes:{[n.id]:{kind:"lift"}},parts:[{id:n.id,prefab:n.id,kind:"lift",shape:"box",h:[(a-r)/2,h/2,(c-l)/2],p:[o,h/2,d],yaw:0,mass:300,free:!1,mat:"yellow",lift:{y0:h/2,y1:n.top+h/2,speed:n.speed??.45}}],statics:[tn(n.id+".btn","button",f-.07,f+.07,0,1.15,p-.07,p+.07,{prefab:n.id,lift:n.id})],keys:[{id:n.id,at:[o,.4,d]},{id:n.id+".btn",at:[f,1.05,p]}]}}},duct:{mount:"wall",cells:n=>[Math.ceil((1+Math.ceil(n.top/.25)*.42+1)/.5),Math.ceil((n.top+.75)/.5)],key:!0,params:{top:pi(1,5)},required:["top"],compile(n,e){const t=e.G,[i,,s]=e.size,r=e.kit.wallT,a=.8,l=.7,c=.25,o=.42,d=.9,h=Math.ceil(n.top/c),f=n.top/h,p=n.at[0]*t,u=p+.05,_=u+d+.1,g=_+h*o,m=g+d+.1,M=ta(n.wall),C={W:0,E:i,S:0,N:s}[n.wall],v=n.wall==="W"||n.wall==="S"?-1:1,S=K=>C+v*K,E=(K,U,$,oe,Q,Ce,te,be,_e)=>{const Le=[S(te),S(be)].sort((Oe,ie)=>Oe-ie);return M==="z"?tn(`${n.id}.${K}`,U,Le[0],Le[1],Q,Ce,$,oe,{prefab:n.id,..._e}):tn(`${n.id}.${K}`,U,$,oe,Q,Ce,Le[0],Le[1],{prefab:n.id,..._e})},b=[],A=[],L=[],I=[[u-.05,_,0],...[...Array(h).keys()].map(K=>[_+K*o,_+(K+1)*o,(K+1)*f]),[g,m+.05,n.top]];I.forEach(([K,U,$],oe)=>{b.push(E("f"+oe,"ductwall",K,U,$-.06,$,r,r+a,{draw:"steelDark"})),b.push(E("c"+oe,"ductwall",K,U,$+l,$+l+.06,r,r+a,{draw:"steelDark"}))}),b.push(E("e0","ductwall",u-.11,u-.05,0,l+.06,r,r+a,{draw:"steelDark"}),E("e1","ductwall",m+.05,m+.11,n.top,n.top+l+.06,r,r+a,{draw:"steelDark"})),b.push(E("far0","outerwall",u+d,m+.11,0,n.top+l+.06,r+a,r+a+.06,{draw:"steel"}),E("far1","outerwall",u-.11,u+d,l,n.top+l+.06,r+a,r+a+.06,{draw:"steel"})),I.forEach(([K,U,$],oe)=>{$>.06&&b.push(E("u"+oe,"outerwall",K,U,0,$-.06,r,r+a+.06))});const F=(K,U,$,oe,Q,Ce,te,be,_e,Le,Oe)=>{const ie=($+oe)/2,ze=(Q+Ce)/2,Fe=S(te),Xe=M==="z"?[be/2,(Ce-Q)/2,(oe-$)/2]:[(oe-$)/2,(Ce-Q)/2,be/2];A.push({id:`${n.id}.${K}`,prefab:n.id,kind:U,shape:"box",h:Xe,p:M==="z"?[Fe,ze,ie]:[ie,ze,Fe],yaw:0,mass:Oe,free:!1,mat:_e}),Le&&[[$+.06,Q+.06],[oe-.06,Q+.06],[$+.06,Ce-.06],[oe-.06,Ce-.06]].forEach(([Ge,je],mt)=>L.push({id:`${n.id}.${K}.r${mt}`,prefab:n.id,a:`${n.id}.${K}`,b:"world",at:M==="z"?[Fe,je,Ge]:[Ge,je,Fe],strength:.8,kind:Le}))};F("cover","sheet",u,u+d,.02,l,.012,.024,"steel","rivet",6),F("pad","pad",u+.02,u+d-.02,.04,l-.02,r/2,.08,"pad","clip",1.2),F("inner","sheet",u,u+d,.02,l,r-.012,.024,"steelDark","rivet",6),F("outer","outersheet",u-.05,u+d,0,l,r+a+.03,.04,"steel","rivet",12),F("grille","grille",g+.05,g+d,n.top+.02,n.top+l,.012,.024,"steelDark","rivet",4);for(let K=u+.5;K<m;K+=1){const U=I.reduce(($,oe)=>K>=oe[0]&&K<oe[1]?oe[2]:$,0);b.push(E("m"+Math.round(K*10),"ductlamp",K-.05,K+.05,U+l-.03,U+l,r+a-.08,r+a-.02,{draw:"emerg"}))}const D=[E("void","void",u-.05,m+.05,0,n.top+l,0,r+a)].map(({id:K,x0:U,x1:$,y0:oe,y1:Q,z0:Ce,z1:te})=>({id:K,x0:U,x1:$,y0:oe,y1:Q,z0:Ce,z1:te}));return{statics:b,parts:A,joints:L,voids:D,holes:[{side:n.wall,a0:u,a1:u+d,y0:0,y1:l,id:n.id+".in"},{side:n.wall,a0:g+.05,a1:g+d,y0:n.top,y1:n.top+l,id:n.id+".out"}],keys:[{id:n.id,at:M==="z"?[S(-.3),.4,u+d/2]:[u+d/2,.4,S(-.3)]}]}}},gallery:{mount:"wall",cells:()=>[0,0],key:!0,params:{len:On(2,32),depth:On(2,6),gaps:{type:"array",maxItems:4,items:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2}},stub:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},down:pi(.5,2),intact:{type:"boolean"}},required:["len","depth"],compile(n,e){const t=e.G,[i,,s]=e.size,r=ta(n.wall),a=n.at[0]*t,l=(n.at[0]+n.len)*t,c=n.at[1]*t,o=n.depth*t,d=.15,h={W:1,E:-1,S:1,N:-1}[n.wall],f={W:0,E:i,S:0,N:s}[n.wall],p=f+h*o,u=Math.min(f,p),_=Math.max(f,p),g=(S,E,b,A,L,I,F,D,K)=>r==="z"?tn(`${n.id}.${S}`,E,F,D,L,I,b,A,{prefab:n.id,...K}):tn(`${n.id}.${S}`,E,b,A,L,I,F,D,{prefab:n.id,...K}),m=[g("deck","gallery",a,l,c-d,c,u,_,{draw:"floor"})];for(let S=a+.4;S<l;S+=2)m.push(g("post"+Math.round(S*10),"gallery",S-.06,S+.06,0,c-d,p-h*.12-.06,p-h*.12+.06,{draw:"steelDark"}));const M=(n.gaps||[]).map(([S,E])=>[S*t,E*t]).sort((S,E)=>S[0]-E[0]);let C=a;const v=(S,E)=>{E-S>.05&&m.push(g("rail"+Math.round(S*10),"rail",S,E,c,c+1,p-.03,p+.03,{draw:"steel"}))};for(const[S,E]of M)v(C,S),C=E;if(v(C,l),n.stub&&n.intact){const S=n.stub[0]*t,E=n.stub[1]*t,b=Math.ceil(c/.25);for(let A=1;A<b;A++){const L=c-A*c/b,I=p+h*.3*(A-1),F=p+h*.3*A;m.push(g("step"+A,"stairstub",S,E,0,L,Math.min(I,F),Math.max(I,F),{draw:"steelDark"}))}}if(n.stub){const S=n.stub[0]*t,E=n.stub[1]*t,b=n.down??1;for(let A=0;A<3;A++){const L=c-(A+1)*b/3,I=p+h*(.3*A),F=p+h*(.3*(A+1));m.push(g("stub"+A,"stairstub",S,E,L-.05,L,Math.min(I,F),Math.max(I,F),{draw:"steelDark"}))}}return{statics:m,keys:[{id:n.id,at:r==="z"?[(u+_)/2,c+.5,(a+l)/2]:[(a+l)/2,c+.5,(u+_)/2],high:c}]}}},coldbox:{mount:"floor",cells:n=>qn(n.size||[2,4],n.rot||0),key:!1,params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:8},minItems:2,maxItems:2}},compile(n,e){const[t,i]=qn(n.size||[2,4],n.rot||0),s=e.G;return{statics:[tn(n.id,"coldbox",n.at[0]*s,(n.at[0]+t)*s,0,e.size[1],n.at[1]*s,(n.at[1]+i)*s,{prefab:n.id,draw:"white"})]}}},stair_debris:{mount:"floor",cells:n=>qn([4,2],n.rot||0),key:!1,params:{count:On(1,3)},compile(n,e){const[t,i]=qn([4,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=t>=i,c=[];for(let o=0;o<(n.count??2);o++)c.push({id:`${n.id}.f${o}`,prefab:n.id,kind:"flight",shape:"box",h:l?[.85,.04,.3]:[.3,.04,.85],p:[r,.04+o*.081,a+(o-.5)*.08],yaw:0,mass:14,free:!0,mat:"steelDark"});return{parts:c}}},cable:{mount:"path",key:!1,net:"conductor",params:{path:{type:"array",items:cl,minItems:2,maxItems:32},under:{type:"string",enum:["floor"]},broken:cl},required:["path"],compile(n,e){const t=e.G,i=n.path.map(([r,a])=>[(r+.5)*t,-.16,(a+.5)*t]),s=n.broken?[(n.broken[0]+.5)*t,-.16,(n.broken[1]+.5)*t]:null;return{nodes:{[n.id]:{kind:"cable"}},cables:[{id:n.id,pts:i,broken:s}]}}}},Pv=Object.keys(Uc),kv={floor_plate:["+y"],wall_plate:["+x","-x","+z","-z"],ceil_plate:["-y"]},Lv=["slide","none","sealed","hermetic"],un={w:.5,niche:.4,bolt:.035,boltCut:1,weld:2,seat:.25,seatOut:.7},Iv=[{id:"pn_airlock_1",room:"airlock",face:"+y",x:-.05,y:0,z:3.35,depth:.35},{id:"pn_airlock_2",room:"airlock",face:"+y",x:-1.05,y:0,z:1.1,depth:.35},{id:"pn_airlock_3",room:"airlock",face:"+y",x:-1.05,y:0,z:5.6,depth:.35},{id:"pn_airlock_4",room:"airlock",face:"-y",x:.95,y:2.5,z:1.35,depth:.35},{id:"pn_airlock_5",room:"airlock",face:"-y",x:.95,y:2.5,z:5.35,depth:.35},{id:"pn_airlock_6",room:"airlock",face:"-y",x:-1.05,y:2.5,z:2.35,depth:.35},{id:"pn_corridor_1",room:"corridor",face:"+y",x:-.05,y:0,z:-20.05,depth:.35},{id:"pn_corridor_2",room:"corridor",face:"+y",x:-1.55,y:0,z:-.55,depth:.35},{id:"pn_corridor_3",room:"corridor",face:"+y",x:-1.55,y:0,z:-39.55,depth:.35},{id:"pn_corridor_4",room:"corridor",face:"-x",x:2,y:1.55,z:-10.05,depth:.32},{id:"pn_corridor_5",room:"corridor",face:"+x",x:-2,y:1.55,z:-29.8,depth:.32},{id:"pn_corridor_6",room:"corridor",face:"-x",x:2,y:1.55,z:-34.55,depth:.32},{id:"pn_corridor_7",room:"corridor",face:"+x",x:-2,y:1.55,z:-6.05,depth:.32},{id:"pn_corridor_8",room:"corridor",face:"-y",x:-1.55,y:3,z:-14.55,depth:.35},{id:"pn_hab_1",room:"hab",face:"+y",x:6.85,y:0,z:-10.4,depth:.35},{id:"pn_hab_2",room:"hab",face:"+y",x:3.1,y:0,z:-5.15,depth:.35},{id:"pn_hab_3",room:"hab",face:"+y",x:10.85,y:0,z:-5.65,depth:.35},{id:"pn_hab_4",room:"hab",face:"-x",x:11.4,y:1.55,z:-15.15,depth:.32},{id:"pn_hab_5",room:"hab",face:"+z",x:3.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_6",room:"hab",face:"-x",x:11.4,y:1.55,z:-10.4,depth:.32},{id:"pn_hab_7",room:"hab",face:"+z",x:7.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_8",room:"hab",face:"-y",x:2.85,y:2.8,z:-9.4,depth:.35},{id:"pn_comm_1",room:"comm",face:"+y",x:14,y:0,z:-8.15,depth:.35},{id:"pn_comm_2",room:"comm",face:"+y",x:15.75,y:0,z:-10.15,depth:.35},{id:"pn_comm_3",room:"comm",face:"+y",x:12.75,y:0,z:-6.15,depth:.35},{id:"pn_comm_4",room:"comm",face:"-x",x:16.4,y:1.55,z:-6.15,depth:.32},{id:"pn_comm_5",room:"comm",face:"+x",x:11.8,y:1.55,z:-10.15,depth:.32},{id:"pn_comm_6",room:"comm",face:"+x",x:11.8,y:1.55,z:-6.65,depth:.32},{id:"pn_comm_7",room:"comm",face:"-y",x:14,y:2.8,z:-10.15,depth:.35},{id:"pn_bay_1",room:"bay",face:"+y",x:7.85,y:0,z:-24.3,depth:.35},{id:"pn_bay_2",room:"bay",face:"+y",x:15.85,y:0,z:-17.55,depth:.35},{id:"pn_bay_3",room:"bay",face:"+y",x:15.85,y:0,z:-30.55,depth:.35},{id:"pn_bay_4",room:"bay",face:"-z",x:2.85,y:1.55,z:-17,depth:.32},{id:"pn_bay_5",room:"bay",face:"+z",x:2.85,y:1.55,z:-31,depth:.32},{id:"pn_bay_6",room:"bay",face:"+z",x:9.35,y:1.55,z:-31,depth:.32},{id:"pn_bay_7",room:"bay",face:"-z",x:9.35,y:1.55,z:-17,depth:.32},{id:"pn_store_1",room:"store",face:"+y",x:22.75,y:0,z:-24.05,depth:.35},{id:"pn_store_2",room:"store",face:"+y",x:28.25,y:0,z:-29.55,depth:.35},{id:"pn_store_3",room:"store",face:"+y",x:27.25,y:0,z:-18.55,depth:.35},{id:"pn_store_4",room:"store",face:"-x",x:28.8,y:1.55,z:-21.8,depth:.32},{id:"pn_store_5",room:"store",face:"-x",x:28.8,y:1.55,z:-26.55,depth:.32},{id:"pn_store_6",room:"store",face:"-x",x:28.8,y:1.55,z:-19.55,depth:.32},{id:"pn_store_7",room:"store",face:"-x",x:28.8,y:1.55,z:-17.55,depth:.32},{id:"pn_mind_1",room:"mind",face:"+y",x:23.15,y:0,z:-13.65,depth:.35},{id:"pn_mind_2",room:"mind",face:"+y",x:20.65,y:0,z:-15.65,depth:.35},{id:"pn_mind_3",room:"mind",face:"+y",x:25.15,y:0,z:-11.15,depth:.35},{id:"pn_mind_4",room:"mind",face:"-x",x:26.2,y:1.55,z:-16.15,depth:.32},{id:"pn_mind_5",room:"mind",face:"+x",x:20.2,y:1.55,z:-12.15,depth:.32},{id:"pn_mind_6",room:"mind",face:"-x",x:26.2,y:1.55,z:-12.65,depth:.32},{id:"pn_mind_7",room:"mind",face:"+x",x:20.2,y:1.55,z:-13.9,depth:.32},{id:"pn_mind_8",room:"mind",face:"-y",x:22.9,y:3.2,z:-11.4,depth:.35},{id:"pn_gallery_1",room:"gallery",face:"+y",x:31.9,y:0,z:-23.9,depth:.35},{id:"pn_gallery_2",room:"gallery",face:"+y",x:29.65,y:0,z:-27.15,depth:.35},{id:"pn_gallery_3",room:"gallery",face:"+y",x:34.15,y:0,z:-27.15,depth:.35},{id:"pn_gallery_4",room:"gallery",face:"-z",x:29.65,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_5",room:"gallery",face:"-z",x:34.15,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_6",room:"gallery",face:"+z",x:31.9,y:1.55,z:-27.6,depth:.32},{id:"pn_gallery_7",room:"gallery",face:"+x",x:29.2,y:1.55,z:-21.9,depth:.32},{id:"pn_gallery_8",room:"gallery",face:"-y",x:34.15,y:3.4,z:-24.65,depth:.35}],Fc={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]};function Df(n,e,t,i){const s=Fc[n.face],r=[n.x,n.y,n.z],a={};return["x","y","z"].forEach((l,c)=>{if(s[c]){const o=r[c]+s[c]*e,d=r[c]+s[c]*t;a[l+"0"]=Math.min(o,d),a[l+"1"]=Math.max(o,d)}else a[l+"0"]=r[c]-i,a[l+"1"]=r[c]+i}),a}const wa=n=>Df(n,-n.depth,0,un.niche/2),Zu=n=>Df(n,0,.022,un.w/2);function lc(n,e){const t=Fc[n.face],i=un.w/2-.05,s=[[-1,-1],[1,-1],[1,1],[-1,1]][e],r=t[0]?[0,0,1]:t[2]?[1,0,0]:[1,0,0],a=t[1]?[0,0,1]:[0,1,0];return[n.x+r[0]*s[0]*i+a[0]*s[1]*i+t[0]*.02,n.y+r[1]*s[0]*i+a[1]*s[1]*i+t[1]*.02,n.z+r[2]*s[0]*i+a[2]*s[1]*i+t[2]*.02]}const En={r:.3,stand:1.3,eye:1.2,step:.28};function Dv(n,e){const t=n.grid,[i,s,r]=n.shell.size,[a,l,c]=e.cell,o=d=>(d+.5)*t;switch(e.face){case"+y":return[o(a),0,o(c)];case"-y":return[o(a),s,o(c)];case"+x":return[0,o(l),o(c)];case"-x":return[i,o(l),o(c)];case"+z":return[o(a),o(l),0];default:return[o(a),o(l),r]}}function zv(n){const e=n.grid,t=n.shell.size,i=n.shell.kit,s=lo[i],[r,a,l]=t,c={G:e,size:t,kit:s},o={id:n.id,G:e,size:t,kit:i,voids:[],statics:[],parts:[],joints:[],panels:[],portals:[],nodes:{},edges:[],lights:[],fixtures:[],windows:[],hatches:[],cables:[],texts:[],keys:[],opens:[],views:[],holes:[],doors:[],prefabOf:{}};for(const u of n.portals||[]){const _=u.at*e,g=(u.at+u.w)*e,m=(u.y||0)*e,M=m+u.h*e,C=u.wall==="W"||u.wall==="E"?"z":"x",v=(_+g)/2,S={W:[.7,v],E:[r-.7,v],S:[v,.7],N:[v,l-.7]}[u.wall],E={W:-Math.PI/2,E:Math.PI/2,S:Math.PI,N:0}[u.wall],b={id:u.id,side:u.wall,a0:_,a1:g,y0:m,y1:M,to:u.to,door:u.door,inside:S,yaw:E,along:C};if(o.portals.push(b),o.holes.push({side:u.wall,a0:_,a1:g,y0:m,y1:M,id:u.id}),o.statics.push(...Cv(i,t,b)),u.door!=="none"){const A=s.wallT,L={W:-A/2,E:r+A/2,S:-A/2,N:l+A/2}[u.wall],I=C==="z"?tn(u.id+".door","door",L-.04,L+.04,m,M,_,g,{prefab:u.id,door:u.id}):tn(u.id+".door","door",_,g,m,M,L-.04,L+.04,{prefab:u.id,door:u.id});if(o.statics.push(I),o.doors.push({id:u.id,kind:u.door,box:I,along:C,wheel:!!u.wheel}),u.wheel){const F=g+.28,D=m+1.1,K={W:.12,E:r-.12,S:.12,N:l-.12}[u.wall],U=.17,$=.05;o.statics.push(C==="z"?tn(u.id+".wheel","wheel",K-$,K+$,D-U,D+U,F-U,F+U,{prefab:u.id,door:u.id}):tn(u.id+".wheel","wheel",F-U,F+U,D-U,D+U,K-$,K+$,{prefab:u.id,door:u.id})),o.keys.push({id:u.id+".wheel",at:C==="z"?[K,D,F]:[F,D,K]})}o.nodes[u.id]={kind:"door"}}o.keys.push({id:u.id,at:[S[0],m+1,S[1]],portal:!0,...m?{high:m}:{}}),o.prefabOf[u.id]={id:u.id,type:"portal"}}for(const u of n.prefabs||[]){const _=Uc[u.type];if(!_)continue;o.prefabOf[u.id]=u;const g=_.compile(u,c)||{};for(const m of["statics","parts","joints","lights","fixtures","windows","hatches","cables","texts","keys","opens","holes","voids"])g[m]&&o[m].push(...g[m]);if(g.panels)for(const m of g.panels)o.panels.push({...m,room:n.id});g.nodes&&Object.assign(o.nodes,g.nodes)}o.statics.unshift(...Rv(i,t,o.holes));for(const u of n.slots||[]){const[_,g,m]=Dv(n,u),M=u.face==="+y"?s.niche.floor:u.face==="-y"?s.niche.ceil:s.niche.wall;o.panels.push({id:u.id,room:n.id,face:u.face,x:_,y:g,z:m,depth:M,panel:u.panel})}for(const[u,_]of n.net&&n.net.power||[])o.edges.push([u,_]);const d=r/2,h=l/2;for(const u of o.portals)o.views.push(u.y0?{id:"portal_"+u.id,eye:[d+(u.side==="W"?.6:u.side==="E"?-.6:0),En.eye,h+(u.side==="S"?.6:u.side==="N"?-.6:0)],look:[u.side==="W"?0:u.side==="E"?r:(u.a0+u.a1)/2,u.y0+.2,u.side==="S"?0:u.side==="N"?l:(u.a0+u.a1)/2]}:{id:"portal_"+u.id,eye:[u.inside[0],En.eye,u.inside[1]],look:[d,.9,h]});o.views.push({id:"corner_sw",eye:[.6,1.6,.6],look:[r-.6,.6,l-.6]}),o.views.push({id:"corner_ne",eye:[r-.6,1.6,l-.6],look:[.6,.6,.6]}),o.views.push({id:"corner_nw",eye:[.6,1.6,l-.6],look:[r-.6,.6,.6]}),o.views.push({id:"corner_se",eye:[r-.6,1.6,.6],look:[.6,.6,l-.6]}),o.views=o.views.slice(0,6);const f=o.portals[0],p=n.spawn;return o.climb=n.climb||null,o.outer=n.shell.outer||[],o.fall=n.fall||null,o.spawn=p?{x:(p.at[0]+.5)*e,z:(p.at[1]+.5)*e,yaw:(p.yaw||0)*Math.PI/180}:f?{x:f.inside[0],z:f.inside[1],yaw:f.yaw}:{x:d,z:h,yaw:0},o.niches=o.panels.map(u=>({...wa(u),id:u.id})),o}const Nv=n=>{if(n<2)return!1;for(let e=2;e*e<=n;e++)if(n%e===0)return!1;return!0};function Oo(n){for(let e=2;e<=n;e++){if(!Nv(e)||n%e)continue;let t=n,i=0;for(;t%e===0;)t/=e,i++;return t===1?{p:e,k:i}:null}return null}const Qu=n=>String(n).split("").reduce((e,t)=>e+ +t,0),ga={prime_power:{params:{minExp:{type:"integer",minimum:1,maximum:5}},test:(n,e={})=>{const t=Oo(n);return!!t&&t.k>=(e.minExp??2)},why:(n,e={})=>{const t=Oo(n);return t&&t.k>=(e.minExp??2)?`${n} = ${t.p}^${t.k}`:`${n}: не степень простого`},hint:{ru:[["степен"],["прост"]],en:[["power"],["prime"]]}},prime_or_power:{off:!0,params:{},test:n=>!!Oo(n),why:n=>{const e=Oo(n);return e?e.k===1?`${n}: простое`:`${n} = ${e.p}^${e.k}`:`${n}: не простое и не степень простого`},hint:{ru:[["прост"]],en:[["prime"]]}},digit_sum:{params:{sum:{type:"integer",minimum:1,maximum:27}},test:(n,e={})=>Qu(n)===(e.sum??10),why:(n,e={})=>`${n}: сумма цифр ${Qu(n)}, нужна ${e.sum??10}`,hint:{ru:[["сумм"],["цифр"]],en:[["sum"],["digit"]]}}},ed=Object.keys(ga).filter(n=>!ga[n].off);function Uv(n,e){const t=ga[n.rule];if(!t)return null;const i=[],s={};for(const r of e)s[r.id]=t.why(r.number,n.param||{}),t.test(r.number,n.param||{})&&i.push(r.id);return{danger:i,why:s}}const td="drift.room/0",cr={type:"string",pattern:"^[a-z][a-z0-9_]{0,31}$"},nd={type:"string",pattern:"^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*){0,3}$",maxLength:64},ul={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},eo=n=>({type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:n,maxItems:n}),Fv={floor:{at:eo(2),rot:{type:"integer",enum:[0,90,180,270]}},wall:{wall:{type:"string",enum:ma},at:eo(2)},ceil:{at:eo(2),rot:{type:"integer",enum:[0,90,180,270]}},path:{}},Ov={floor:["at"],wall:["wall","at"],ceil:["at"],path:[]};function Bv(n){const e=Uc[n];return{type:"object",additionalProperties:!1,properties:{type:{const:n},id:cr,...Fv[e.mount],...e.params,note:{type:"string",maxLength:200}},required:["type","id",...Ov[e.mount],...e.required||[]]}}const id={oneOf:[{type:"string",minLength:1,maxLength:600},{type:"object",additionalProperties:!1,properties:{title:{type:"string",minLength:1,maxLength:40},rows:{type:"array",items:{type:"string",maxLength:48},maxItems:8}},required:["title","rows"]}]};function Gv(){return{$schema:"https://json-schema.org/draft/2020-12/schema",$id:td,title:"ДРЕЙФ: файл комнаты",type:"object",additionalProperties:!1,required:["schema","id","grid","shell","portals","prefabs","texts","budget"],properties:{schema:{const:td},id:nd,grid:{type:"number",enum:[.5]},shell:{type:"object",additionalProperties:!1,required:["size","kit"],properties:{size:{type:"array",prefixItems:[{type:"number",minimum:2,maximum:16},{type:"number",minimum:2.5,maximum:12},{type:"number",minimum:2,maximum:16}],minItems:3,maxItems:3},kit:{type:"string",enum:Av},outer:{type:"array",items:{type:"string",enum:ma},maxItems:4}}},portals:{type:"array",minItems:1,maxItems:4,items:{type:"object",additionalProperties:!1,required:["id","wall","at","w","h","to","door"],properties:{id:cr,wall:{type:"string",enum:ma},at:{type:"integer",minimum:0,maximum:64},w:{type:"integer",minimum:2,maximum:4},h:{type:"integer",minimum:4,maximum:5},y:{type:"integer",minimum:0,maximum:18},to:nd,door:{type:"string",enum:Lv},wheel:{type:"boolean"}}}},slots:{type:"array",maxItems:16,items:{type:"object",additionalProperties:!1,required:["id","cell","face","panel","screws"],properties:{id:cr,cell:eo(3),face:{type:"string",enum:["+y","-y","+x","-x","+z","-z"]},panel:{type:"string",enum:Object.keys(kv)},screws:{type:"integer",enum:[4]}}}},prefabs:{type:"array",maxItems:48,items:{oneOf:Pv.map(Bv)}},spawn:{type:"object",additionalProperties:!1,required:["at"],properties:{at:eo(2),yaw:{type:"integer",enum:[0,90,180,270]}}},climb:{type:"object",additionalProperties:!1,required:["exit"],properties:{exit:cr,paths:{type:"array",minItems:1,maxItems:3,uniqueItems:!0,items:{type:"string",enum:["weld","duct","power"]}}}},fall:{type:"object",additionalProperties:!1,properties:{safe:{type:"number",minimum:1,maximum:6},perM:{type:"number",minimum:0,maximum:100}}},net:{type:"object",additionalProperties:!1,properties:{power:{type:"array",maxItems:32,items:{type:"array",items:cr,minItems:2,maxItems:2}}}},trap:{type:"object",additionalProperties:!1,required:["rule","hatches","hints"],properties:{rule:{type:"string",enum:ed},param:{type:"object",additionalProperties:!1,properties:Object.assign({},...ed.map(n=>ga[n].params))},hatches:{type:"array",items:cr,minItems:2,maxItems:4},hints:{type:"array",items:ul,minItems:1,maxItems:4}}},texts:{type:"object",additionalProperties:!1,required:["ru","en"],properties:{ru:{type:"object",propertyNames:ul,additionalProperties:id},en:{type:"object",propertyNames:ul,additionalProperties:id}}},budget:{type:"object",additionalProperties:!1,required:["drawCalls","dynamicBodies","tris"],properties:{drawCalls:{type:"integer",minimum:10,maximum:200},dynamicBodies:{type:"integer",minimum:1,maximum:200},tris:{type:"integer",minimum:1e3,maximum:3e5},pieces:{type:"integer",minimum:4,maximum:80},seam:{type:"integer",minimum:80,maximum:2e3}}},note:{type:"string",maxLength:400}}}}const Hv=n=>n===null?"null":Array.isArray(n)?"array":Number.isInteger(n)?"integer":typeof n;function sd(n,e){return n==="integer"?Number.isInteger(e):n==="number"?typeof e=="number"&&Number.isFinite(e):n==="array"?Array.isArray(e):n==="object"?e!==null&&typeof e=="object"&&!Array.isArray(e):typeof e===n}function ks(n,e,t="$",i=[]){if(n===!0||n===void 0)return i;if(n===!1)return i.push({path:t,msg:"лишний элемент"}),i;if(n.oneOf){if(n.oneOf.every(a=>a.properties&&a.properties.type&&"const"in a.properties.type)&&e&&typeof e=="object"){const a=n.oneOf.find(l=>l.properties.type.const===e.type);return a?ks(a,e,t,i):(i.push({path:t+".type",msg:`неизвестный тип ${JSON.stringify(e.type)}; есть: ${n.oneOf.map(l=>l.properties.type.const).join(", ")}`}),i)}const r=n.oneOf.map(a=>ks(a,e,t,[]));return r.some(a=>!a.length)||i.push(...r.reduce((a,l)=>l.length<a.length?l:a)),i}if("const"in n&&e!==n.const)return i.push({path:t,msg:`нужно ${JSON.stringify(n.const)}, стоит ${JSON.stringify(e)}`}),i;if(n.type&&!sd(n.type,e))return i.push({path:t,msg:`тип ${Hv(e)}, нужен ${n.type}`}),i;if(n.enum&&!n.enum.includes(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не из списка ${JSON.stringify(n.enum)}`}),typeof e=="number"&&(n.minimum!==void 0&&e<n.minimum&&i.push({path:t,msg:`${e} меньше ${n.minimum}`}),n.maximum!==void 0&&e>n.maximum&&i.push({path:t,msg:`${e} больше ${n.maximum}`})),typeof e=="string"&&(n.minLength!==void 0&&e.length<n.minLength&&i.push({path:t,msg:`строка короче ${n.minLength}`}),n.maxLength!==void 0&&e.length>n.maxLength&&i.push({path:t,msg:`строка длиннее ${n.maxLength} (${e.length})`}),n.pattern&&!new RegExp(n.pattern).test(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не по образцу ${n.pattern}`})),Array.isArray(e)&&(n.minItems!==void 0&&e.length<n.minItems&&i.push({path:t,msg:`элементов ${e.length}, нужно не меньше ${n.minItems}`}),n.maxItems!==void 0&&e.length>n.maxItems&&i.push({path:t,msg:`элементов ${e.length}, можно не больше ${n.maxItems}`}),e.forEach((s,r)=>ks(n.prefixItems&&r<n.prefixItems.length?n.prefixItems[r]:n.items,s,`${t}[${r}]`,i))),sd("object",e)&&(n.properties||n.required||n.additionalProperties!==void 0||n.propertyNames)){for(const s of n.required||[])s in e||i.push({path:t,msg:`нет поля ${s}`});for(const[s,r]of Object.entries(e))n.propertyNames&&ks(n.propertyNames,s,`${t}{${s}}`,i),n.properties&&s in n.properties?ks(n.properties[s],r,`${t}.${s}`,i):n.additionalProperties===!1?i.push({path:`${t}.${s}`,msg:"поля нет в схеме"}):n.additionalProperties&&typeof n.additionalProperties=="object"&&ks(n.additionalProperties,r,`${t}.${s}`,i)}return i}const Vv=n=>ks(Gv(),n),yt=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Vt=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Pn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],dn=n=>Math.hypot(n[0],n[1],n[2]),Hn=n=>{const e=dn(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},cc=1e-6,Vn={n:0,max:1/0,until:1/0,peak:0};class Wv extends Error{constructor(e){super("рез сложнее потолка: "+e+" шагов"),this.heavy=!0}}const Xv=typeof performance<"u"?()=>performance.now():()=>Date.now();function co(n=1){if(Vn.n+=n,Vn.n>Vn.max||(Vn.n&127)<n&&Xv()>Vn.until)throw new Wv(Vn.n)}function rd(n){const e=[];for(const[t,i,s,r,a,l]of[[0,1,2,-1,1,1],[0,-1,2,1,1,1],[1,1,0,1,2,-1],[1,-1,0,1,2,1],[2,1,0,1,1,1],[2,-1,0,-1,1,1]]){const c=[0,0,0];c[t]=i;const o=[[0,0],[1,0],[1,1],[0,1]].map(([d,h])=>{const f=[0,0,0];return f[t]=i*n[t],f[s]=r*(d*2-1)*n[s],f[a]=l*(h*2-1)*n[a],[...f,d,h]});yt(Pn(Vt(o[1],o[0]),Vt(o[2],o[0])),c)<0&&o.reverse(),e.push({n:c,w:n[t],cut:!1,v:o})}return{faces:e}}function qv(n,e,t,i){const s=[],r=n.v.map(a=>{const l=(yt(e,a)-t)*i;return Math.abs(l)<cc?0:l});for(let a=0;a<n.v.length;a++){const l=(a+1)%n.v.length,c=n.v[a],o=n.v[l];if(r[a]<=0&&s.push(c),r[a]<0&&r[l]>0||r[a]>0&&r[l]<0){const d=r[a]/(r[a]-r[l]);s.push(c.map((h,f)=>h+(o[f]-h)*d))}}return s.length>=3?{...n,v:s}:null}const oi=n=>n.cells||[n],is=n=>n.length===1?n[0]:{faces:n.flatMap(e=>e.faces),cells:n};function $v(n,e,t,i,s=!0){const r=[];for(const f of n)for(const p of f.v)Math.abs(yt(e,p)-t)<5e-6&&!r.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])<1e-5)&&r.push([p[0],p[1],p[2]]);if(r.length<3)return null;const a=r.reduce((f,p)=>[f[0]+p[0]/r.length,f[1]+p[1]/r.length,f[2]+p[2]/r.length],[0,0,0]),l=Hn(Math.abs(e[1])<.9?Pn(e,[0,1,0]):Pn(e,[1,0,0])),c=Pn(e,l),d=r.map(f=>{const p=Vt(f,a);return{p:f,a:Math.atan2(yt(p,c),yt(p,l)),u:yt(p,l),v:yt(p,c)}}).sort((f,p)=>f.a-p.a).map(f=>[...f.p,f.u*2,f.v*2]),h=e.map(f=>f*i);return yt(Pn(Vt(d[1],d[0]),Vt(d[2],d[0])),h)<0&&d.reverse(),{n:h,w:t*i,cut:s,v:d}}function Ns(n,e,t,i,s=!0){co(n.faces.length);let r=1e9,a=-1e9;for(const l of n.faces)for(const c of l.v){const o=(yt(e,c)-t)*i;r=Math.min(r,o),a=Math.max(a,o)}return a<=cc*10?n:r>=-cc*10?null:uc(n,e,t,i,s)}function uc(n,e,t,i,s=!0){co(n.faces.length);const r=n.faces.map(l=>qv(l,e,t,i)).filter(Boolean),a=$v(r,e,t,i,s);return!a||r.length<3?null:{faces:[...r.filter(l=>Yv(l)>1e-9),a]}}const Yv=n=>{let e=[0,0,0];for(let t=1;t+1<n.v.length;t++){const i=Pn(Vt(n.v[t],n.v[0]),Vt(n.v[t+1],n.v[0]));e=[e[0]+i[0],e[1]+i[1],e[2]+i[2]]}return dn(e)/2};function Kv(n,e,t,i=0){const s=Hn(e);if(n.cells){const l=[],c=[];for(const o of n.cells){const d=Ns(o,s,t-i/2,1),h=Ns(o,s,t+i/2,-1);d&&l.push(d),h&&c.push(h)}return l.length&&c.length?[is(l),is(c)]:null}const r=uc(n,s,t-i/2,1),a=uc(n,s,t+i/2,-1);return r&&a?[r,a]:null}function Ui(n){let e=0;const t=[0,0,0];for(const i of n.faces)for(let s=1;s+1<i.v.length;s++){const r=i.v[0],a=i.v[s],l=i.v[s+1],c=yt(r,Pn(a,l))/6;e+=c;for(let o=0;o<3;o++)t[o]+=c*(r[o]+a[o]+l[o])/4}return{volume:e,center:e>1e-12?t.map(i=>i/e):[0,0,0]}}const dc=(n,e)=>n.cells?is(n.cells.map(t=>dc(t,e))):{faces:n.faces.map(t=>({...t,w:t.w-yt(t.n,e),v:t.v.map(i=>[i[0]-e[0],i[1]-e[1],i[2]-e[2],i[3],i[4]])}))};function na(n){const e=[];for(const t of n.faces)for(const i of t.v)e.some(s=>Math.abs(s[0]-i[0])+Math.abs(s[1]-i[1])+Math.abs(s[2]-i[2])<1e-5)||e.push([i[0],i[1],i[2]]);return e}const Jv=n=>na(n).reduce((e,t)=>[Math.max(e[0],Math.abs(t[0])),Math.max(e[1],Math.abs(t[1])),Math.max(e[2],Math.abs(t[2]))],[0,0,0]);function od(n,e){let t=1e9,i=-1e9;for(const s of n.faces)for(const r of s.v){const a=yt(e,r);t=Math.min(t,a),i=Math.max(i,a)}return[t,i]}function qr(n,e,t,i=1e9){if(t.cells){let l=null;for(const c of t.cells){const o=qr(n,e,c,l?l.t:i);o&&(l=o)}return l}let s=1e-4,r=i,a=null;for(const l of t.faces){const c=yt(l.n,e),o=l.w-yt(l.n,n);if(Math.abs(c)<1e-9){if(o<0)return null;continue}const d=o/c;if(c<0?d>s&&(s=d,a=l):r=Math.min(r,d),s>r)return null}return a?{t:s,n:a.n,cut:a.cut}:null}const zf=(n,e)=>e.cells?Math.min(...e.cells.map(t=>zf(n,t))):Math.max(0,e.faces.reduce((t,i)=>Math.max(t,yt(i.n,n)-i.w),-1e9));function fc(n,e){if(n.cells){let r=null,a=1e18;for(const l of n.cells){const c=fc(l,e),o=(c[0]-e[0])**2+(c[1]-e[1])**2+(c[2]-e[2])**2;o<a&&(a=o,r=c)}return r}if(co(n.faces.length),n.faces.every(r=>yt(r.n,e)-r.w<=0))return e;let t=null,i=1e18;const s=r=>{const a=(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2;a<i&&(i=a,t=r)};for(const r of n.faces){const a=yt(r.n,e)-r.w;if(a<=0)continue;const l=[e[0]-r.n[0]*a,e[1]-r.n[1]*a,e[2]-r.n[2]*a];let c=!0;for(let o=0;o<r.v.length;o++){const d=r.v[o],h=r.v[(o+1)%r.v.length],f=[h[0]-d[0],h[1]-d[1],h[2]-d[2]],p=[l[0]-d[0],l[1]-d[1],l[2]-d[2]];if(yt(Pn(f,p),r.n)>=0)continue;c=!1;const u=Math.max(0,Math.min(1,yt(f,p)/(yt(f,f)||1)));s([d[0]+f[0]*u,d[1]+f[1]*u,d[2]+f[2]*u])}c&&s(l)}return t||e}function Nf(n,e,t=16){const i=a=>[n*Math.cos(a/t*Math.PI*2),n*Math.sin(a/t*Math.PI*2)],s=[...Array(t).keys()].map(i),r=[];for(let a=0;a<t;a++){const[l,c]=[s[a],s[(a+1)%t]],o=Hn([l[0]+c[0],0,l[1]+c[1]]),d=[[l[0],-e,l[1],0,0],[l[0],e,l[1],0,1],[c[0],e,c[1],1,1],[c[0],-e,c[1],1,0]];r.push({n:o,w:o[0]*l[0]+o[2]*l[1],cut:!1,v:d})}for(const a of[1,-1]){const l=s.map(([c,o])=>[c,a*e,o,0,0]);a>0&&l.reverse(),r.push({n:[0,a,0],w:e,cut:!1,v:l})}return{faces:r}}function Bo(n,e,t,i,s=null){const r=[];for(const c of n.faces)if(!s||s(c))for(let o=0;o<c.v.length;o++){const d=c.v[o],h=c.v[(o+1)%c.v.length],f=yt(e,d)-t,p=yt(e,h)-t;if(f<=0&&p>=0||f>=0&&p<=0){const u=Math.abs(f-p)<1e-9?0:f/(f-p);r.push([0,1,2].map(_=>d[_]+(h[_]-d[_])*u))}}if(!r.length)return null;let a=1e9,l=-1e9;for(const c of r){const o=yt(i,c);a=Math.min(a,o),l=Math.max(l,o)}return[a,l]}const jv=(n,e,t)=>oi(n).map(i=>Zv(i,e,t)).filter(i=>i.length);function Zv(n,e,t){co(n.faces.length);const i=[];for(const l of n.faces)for(let c=0;c<l.v.length;c++){const o=l.v[c],d=l.v[(c+1)%l.v.length],h=yt(e,o)-t,f=yt(e,d)-t;if(h<=0==f<=0)continue;const p=h/(h-f),u=[0,1,2].map(_=>o[_]+(d[_]-o[_])*p);i.some(_=>dn(Vt(_,u))<1e-4)||i.push(u)}if(i.length<3)return[];const s=[0,1,2].map(l=>i.reduce((c,o)=>c+o[l],0)/i.length),r=Hn(Math.abs(e[1])<.9?Pn(e,[0,1,0]):Pn(e,[1,0,0])),a=Pn(e,r);return i.map(l=>{const c=Vt(l,s);return[Math.atan2(yt(c,a),yt(c,r)),l]}).sort((l,c)=>l[0]-c[0]).map(l=>l[1])}const wi=(n,e)=>[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]];function Jt(n,e){const[t,i,s,r]=n,a=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-t*e[2]),c=2*(t*e[1]-i*e[0]);return[e[0]+r*a+(i*c-s*l),e[1]+r*l+(s*a-t*c),e[2]+r*c+(t*l-i*a)]}function Qv(n,e,t){const i=Jt(e,[1,0,0]),s=Jt(e,[0,1,0]),r=Jt(e,[0,0,1]),a=l=>Math.abs(i[l])*t[0]+Math.abs(s[l])*t[1]+Math.abs(r[l])*t[2];return{x0:n[0]-a(0),x1:n[0]+a(0),y0:n[1]-a(1),y1:n[1]+a(1),z0:n[2]-a(2),z1:n[2]+a(2)}}const e_=.01;async function t_({gravity:n=9.8}={}){const e=await Hr(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url),t=e.default||e;await t.init();const i=new t.World({x:0,y:-n,z:0});i.integrationParameters.numSolverIterations=6;const s=new Map,r=new Map,a=new Map,l=new t.EventQueue(!0),c={x:0,y:0,z:0,w:1},o=u=>({x:u[0],y:u[1],z:u[2]}),d=u=>({x:u[0],y:u[1],z:u[2],w:u[3]});let h=0,f=null;{const u=performance.now();i.step(),h=performance.now()-u}const p={kind:"rapier",warmMs:h,addStatic(u){const _=i.createCollider(t.ColliderDesc.cuboid((u.x1-u.x0)/2,(u.y1-u.y0)/2,(u.z1-u.z0)/2).setTranslation((u.x0+u.x1)/2,(u.y0+u.y1)/2,(u.z0+u.z1)/2).setFriction(.8));_.box=u,s.set(u.id,_)},setStatic(u,_){const g=s.get(u);g&&g.setEnabled(!!_)},removeStatic(u){const _=s.get(u);_&&(i.removeCollider(_,!0),s.delete(u))},addPart(u,{fixed:_=!1,kinematic:g=!1}={}){const m=(g?t.RigidBodyDesc.kinematicPositionBased():t.RigidBodyDesc.dynamic()).setTranslation(...u.p).setCanSleep(!0).setCcdEnabled(u.mass<4||!!u.poly||Math.min(...u.h)<.03);u.q&&m.setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}),m.setLinearDamping(.05).setAngularDamping(.25);const M=i.createRigidBody(m),C=8*u.h[0]*u.h[1]*u.h[2],v=u.poly?na(u.poly):null;if(u.poly&&u.poly.cells){const A=Ui(u.poly).volume,L=[];for(const I of u.poly.cells){const F=t.ColliderDesc.convexHull(new Float32Array(na(I).flat()));F&&L.push(i.createCollider(F.setMass(u.mass*Ui(I).volume/A).setFriction(.7).setRestitution(.1),M))}return g||M.sleep(),r.set(u.id,{body:M,col:L[0],cols:L,h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly}),u.id}const S=v&&t.ColliderDesc.convexHull(new Float32Array(v.flat())),E=S||(u.shape==="cyl"?t.ColliderDesc.cylinder(u.h[1],u.h[0]):t.ColliderDesc.cuboid(...u.h));S?E.setMass(u.mass):E.setDensity(u.mass/C),E.setFriction(.7).setRestitution(.1),u.kind==="plate"&&E.setContactSkin&&E.setContactSkin(e_);const b=i.createCollider(E,M);return g||M.sleep(),r.set(u.id,{body:M,col:b,cols:[b],h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly||null}),u.id},joint(u,_,g,m,M=!0){const C=r.get(_),v=g==="world"?null:r.get(g);if(!C)return;if(!v){a.set(u,{world:!0,a:_}),C.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0);return}const S=C.body.translation(),E=v.body.translation(),b=C.body.rotation(),A=v.body.rotation(),L=Jt([-b.x,-b.y,-b.z,b.w],[m[0]-S.x,m[1]-S.y,m[2]-S.z]),I=Jt([-A.x,-A.y,-A.z,A.w],[m[0]-E.x,m[1]-E.y,m[2]-E.z]),F=wi([-A.x,-A.y,-A.z,A.w],[b.x,b.y,b.z,b.w]),D=t.JointData.fixed({x:L[0],y:L[1],z:L[2]},{x:0,y:0,z:0,w:1},{x:I[0],y:I[1],z:I[2]},{x:F[0],y:F[1],z:F[2],w:F[3]}),K=i.createImpulseJoint(D,C.body,v.body,!0);M||K.setContactsEnabled(!1),a.set(u,{j:K,a:_,b:g})},unjoint(u){const _=a.get(u);if(_){if(a.delete(u),_.world){const g=r.get(_.a);g&&![...a.values()].some(m=>m.world&&m.a===_.a)&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp());return}i.removeImpulseJoint(_.j,!0);for(const g of[_.a,_.b]){const m=r.get(g);m&&m.body.wakeUp()}}},release(u){const _=r.get(u);_&&(_.fixed=!1,_.body.bodyType()!==t.RigidBodyType.Dynamic&&!_.held&&_.body.setBodyType(t.RigidBodyType.Dynamic,!0),_.body.wakeUp())},setKinematic(u,_,g=!1){const m=r.get(u);if(m){m.held=!!_,m.body.setBodyType(_?t.RigidBodyType.KinematicPositionBased:t.RigidBodyType.Dynamic,!0);for(const M of m.cols)M.setSensor(!!_&&g);_||m.body.wakeUp()}},moveKinematic(u,_,g){const m=r.get(u);m&&(m.body.setNextKinematicTranslation({x:_[0],y:_[1],z:_[2]}),g&&m.body.setNextKinematicRotation({x:g[0],y:g[1],z:g[2],w:g[3]}))},setPose(u,_,g,m=!0){const M=r.get(u);M&&(M.body.setTranslation({x:_[0],y:_[1],z:_[2]},!1),g&&M.body.setRotation({x:g[0],y:g[1],z:g[2],w:g[3]},!1),M.body.setLinvel({x:0,y:0,z:0},!1),M.body.setAngvel({x:0,y:0,z:0},!1),m&&M.body.bodyType()===t.RigidBodyType.Dynamic&&M.body.sleep())},impulse(u,_){const g=r.get(u);!g||g.body.bodyType()!==t.RigidBodyType.Dynamic||g.body.applyImpulse({x:_[0],y:_[1],z:_[2]},!0)},impulseAt(u,_,g){const m=r.get(u);!m||m.body.bodyType()!==t.RigidBodyType.Dynamic||m.body.applyImpulseAtPoint({x:_[0],y:_[1],z:_[2]},{x:g[0],y:g[1],z:g[2]},!0)},velocity(u,_){const g=r.get(u);g&&(g.body.setLinvel({x:_[0],y:_[1],z:_[2]},!0),g.body.wakeUp())},remove(u){const _=r.get(u);if(_){for(const[g,m]of a)(m.a===u||m.b===u)&&p.unjoint(g);i.removeRigidBody(_.body),r.delete(u)}},has:u=>r.has(u),wakeAll(){for(const u of r.values())u.body.bodyType()===t.RigidBodyType.Dynamic&&u.body.wakeUp()},setPlayer(u){const m=Math.max(.02,(u.h-.22)/2-.27),M={x:u.x,y:u.y+.22+m+.27,z:u.z};if(!f){f={body:i.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(M.x,M.y,M.z))},f.col=i.createCollider(t.ColliderDesc.capsule(m,.27).setFriction(.2).setCollisionGroups(196607),f.body),f.hh=m;return}Math.abs(f.hh-m)>.001&&(f.col.setHalfHeight(m),f.hh=m);const C=f.body.translation();Math.hypot(C.x-M.x,C.y-M.y,C.z-M.z)>.4?f.body.setTranslation(M,!0):f.body.setNextKinematicTranslation(M)},step(u){i.timestep=Math.min(1/30,u);const _=performance.now();return i.step(l),h=performance.now()-_,h},pose(u){const _=r.get(u);if(!_)return null;const g=_.body.translation(),m=_.body.rotation();return{p:[g.x,g.y,g.z],q:[m.x,m.y,m.z,m.w],sleep:_.body.isSleeping(),v:(()=>{const M=_.body.linvel();return[M.x,M.y,M.z]})()}},aabb(u){const _=r.get(u),g=_&&p.pose(u);if(!g)return null;if(!_.pts)return Qv(g.p,g.q,_.h);const m={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const M of _.pts){const C=Jt(g.q,M),v=g.p[0]+C[0],S=g.p[1]+C[1],E=g.p[2]+C[2];v<m.x0&&(m.x0=v),v>m.x1&&(m.x1=v),S<m.y0&&(m.y0=S),S>m.y1&&(m.y1=S),E<m.z0&&(m.z0=E),E>m.z1&&(m.z1=E)}return m},poly:u=>(r.get(u)||{}).poly||null,restsOnStatic(u){const _=r.get(u);if(!_)return!1;let g=!1,m=!1;const M=_.body.translation().y;for(const C of _.cols)i.contactPairsWith(C,v=>{const S=v.parent();!S||!S.isDynamic()?(!f||S!==f.body)&&(g=g||!S):S.translation().y<M-.01&&(m=!0)});return g&&!m},anchor(u,_){const g=r.get(u);if(!g||g.held)return;const m=g.body.bodyType(),M=m===t.RigidBodyType.Dynamic;_&&M?g.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0):!_&&!M&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp())},carry(u,_){const g=r.get(u);if(g)for(const m of g.cols)m.setCollisionGroups(_?131069:4294967295)},pointsAt(u,_,g){const m=r.get(u);return m?(m.pts||m.box||(m.box=[-1,1].flatMap(C=>[-1,1].flatMap(v=>[-1,1].map(S=>[C*m.h[0],v*m.h[1],S*m.h[2]]))))).map(C=>{const v=Jt(g,C);return[_[0]+v[0],_[1]+v[1],_[2]+v[2]]}):[]},overlaps(u,_,g,m){const M=r.get(u),C=[];if(!M)return C;const v=p.pointsAt(u,_,g),S=[0,1,2].map(b=>Math.min(...v.map(A=>A[b]))),E=[0,1,2].map(b=>Math.max(...v.map(A=>A[b])));for(const[b,A]of s){const L=A.box;if(!(!L||E[0]<L.x0||S[0]>L.x1||E[1]<L.y0||S[1]>L.y1||E[2]<L.z0||S[2]>L.z1||!A.isEnabled()||!m(b)))for(const I of M.cols){const F=I.shape.contactShape(o(_),d(g),A.shape,A.translation(),c,0);F&&F.distance<0&&C.push({id:b,depth:-F.distance,n:[-F.normal1.x,-F.normal1.y,-F.normal1.z]})}}return C},bodyOverlaps(u,_,g,m){const M=r.get(u),C=[];if(!M)return C;const v=p.pointsAt(u,_,g),S=[0,1,2].map(b=>Math.min(...v.map(A=>A[b]))),E=[0,1,2].map(b=>Math.max(...v.map(A=>A[b])));for(const[b,A]of r){if(b===u||!m(b))continue;const L=p.aabb(b);if(!(!L||E[0]<L.x0||S[0]>L.x1||E[1]<L.y0||S[1]>L.y1||E[2]<L.z0||S[2]>L.z1))for(const I of A.cols){const F=M.cols.map(D=>[D,D.translationWrtParent?D.translationWrtParent():null]);for(const[D,K]of F){const U=K?Jt(g,[K.x,K.y,K.z]).map((oe,Q)=>oe+_[Q]):_,$=D.shape.contactShape(o(U),d(g),I.shape,I.translation(),I.rotation(),0);$&&$.distance<0&&C.push({id:b,depth:-$.distance,n:[-$.normal1.x,-$.normal1.y,-$.normal1.z]})}}}return C},thaw(u){const _=s.get(u);if(_){for(const g of _.all||[_])i.removeCollider(g,!0);s.delete(u)}},freeze(u){const _=r.get(u);if(!_)return;const g=p.pose(u);i.removeRigidBody(_.body),r.delete(u),p.addFrozen({id:u,poly:_.poly,pts:_.pts,p:g.p,q:g.q})},addFrozen(u){const _=(u.poly?oi(u.poly).map(na):[u.pts]).map(g=>t.ColliderDesc.convexHull(new Float32Array(g.flat()))).filter(Boolean).map(g=>i.createCollider(g.setTranslation(...u.p).setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}).setFriction(.8)));_.length&&(_[0].all=_,s.set(u.id,_[0]))},half:u=>(r.get(u)||{}).h,mass:u=>(r.get(u)||{}).mass,bodies:()=>[...r.keys()],stats(){let u=0,_=0,g=0;for(const m of r.values())m.body.bodyType()===t.RigidBodyType.Dynamic&&g++,m.body.isSleeping()?_++:u++;return{awake:u,asleep:_,total:r.size,dynamic:g,stepMs:h}},dispose(){i.free()}};return p}function n_({bounds:n,bind:e=!0}){e&&Lf({PH:{g:14,gBody:9.8,squeeze:3},playerR:.3,boundsAt:()=>n,placeAt:()=>!0,roomHeight:()=>n.h,spawn:{x:0,z:0,yaw:0,pitch:0},speed:3.2});const t={boxes:[]},i=new Set,s=new Map,r=new Map;let a=0,l=null;const c=()=>({boxes:t.boxes.filter(d=>!i.has(d.id)),circles:[]}),o={kind:"box",warmMs:0,addStatic(d){t.boxes.push(d)},setStatic(d,h){h?i.delete(d):i.add(d)},addPart(d,{fixed:h=!1,kinematic:f=!1}={}){return s.set(d.id,{id:d.id,x:d.p[0],y:d.p[1],z:d.p[2],hx:d.h[0],hy:d.h[1],hz:d.h[2],vx:0,vy:0,vz:0,rest:!0,fixed:h||f,held:!1,mass:d.mass,h:d.h,q:d.q||[0,0,0,1]}),d.id},joint(d,h,f){r.set(d,{a:h,b:f});const p=s.get(h);p&&(p.fixed=!0);const u=f!=="world"&&s.get(f);u&&(u.fixed=!0)},unjoint(d){r.delete(d)},release(d){const h=s.get(d);h&&!h.held&&(h.fixed=!1,h.rest=!1)},setKinematic(d,h){const f=s.get(d);f&&(f.held=!!h,f.fixed=!!h,h||(f.rest=!1))},moveKinematic(d,h,f){const p=s.get(d);p&&(p.x=h[0],p.y=h[1],p.z=h[2],f&&(p.q=f))},setPose(d,h,f){const p=s.get(d);p&&(p.x=h[0],p.y=h[1],p.z=h[2],f&&(p.q=f),p.vx=p.vy=p.vz=0,p.rest=!0)},impulse(d,h){const f=s.get(d);if(!f||f.fixed)return;const p=f.mass||1;f.vx+=h[0]/p,f.vy+=h[1]/p,f.vz+=h[2]/p,f.rest=!1},impulseAt(d,h){o.impulse(d,h)},velocity(d,h){const f=s.get(d);f&&(f.vx=h[0],f.vy=h[1],f.vz=h[2],f.rest=!1)},remove(d){s.delete(d);for(const[h,f]of r)(f.a===d||f.b===d)&&r.delete(h)},has:d=>s.has(d),poly:()=>null,restsOnStatic:()=>!1,freeze(){},addFrozen(){},thaw(){},carry(){},anchor(){},pointsAt(d,h){const f=s.get(d);return f?[-1,1].flatMap(p=>[-1,1].flatMap(u=>[-1,1].map(_=>[h[0]+p*f.hx,h[1]+u*f.hy,h[2]+_*f.hz]))):[]},bodyOverlaps(){return[]},overlaps(d,h,f,p){const u=s.get(d),_=[];if(!u)return _;for(const g of t.boxes){if(i.has(g.id)||!p(g.id))continue;const m=[[h[0]+u.hx-g.x0,[-1,0,0]],[g.x1-h[0]+u.hx,[1,0,0]],[h[1]+u.hy-g.y0,[0,-1,0]],[g.y1-h[1]+u.hy,[0,1,0]],[h[2]+u.hz-g.z0,[0,0,-1]],[g.z1-h[2]+u.hz,[0,0,1]]].sort((M,C)=>M[0]-C[0])[0];m[0]>0&&_.push({id:g.id,depth:m[0],n:m[1]})}return _},wakeAll(){for(const d of s.values())d.fixed||(d.rest=!1)},setPlayer(d){l={x0:d.x-.27,x1:d.x+.27,z0:d.z-.27,z1:d.z+.27,y0:d.y+.22,y1:d.y+d.h}},step(d){const h=performance.now(),f=c(),p=[...s.values()],u=p.map(Yu),_=l?[l]:[];for(let g=0;g<p.length;g++){const m=p[g];m.fixed||m.rest||(av(m,f,Math.min(1/30,d),u.filter((M,C)=>C!==g).concat(_)),u[g]=Yu(m))}return a=performance.now()-h,a},pose(d){const h=s.get(d);return h?{p:[h.x,h.y,h.z],q:h.q,sleep:h.rest||h.fixed,v:[h.vx,h.vy,h.vz]}:null},aabb(d){const h=s.get(d);return h?{x0:h.x-h.hx,x1:h.x+h.hx,y0:h.y-h.hy,y1:h.y+h.hy,z0:h.z-h.hz,z1:h.z+h.hz}:null},half:d=>(s.get(d)||{}).h,mass:d=>(s.get(d)||{}).mass,bodies:()=>[...s.keys()],stats(){let d=0,h=0,f=0;for(const p of s.values())p.fixed||f++,p.rest||p.fixed?h++:d++;return{awake:d,asleep:h,total:s.size,dynamic:f,stepMs:a}},dispose(){}};return o}async function i_(n,e={}){return n==="box"?n_(e):t_(e)}function s_({panels:n=Iv,cyc:e=()=>0}={}){const t=new Map(n.map(l=>[l.id,l])),i=new Map,s=()=>({fx:["bolt","bolt","bolt","bolt"],cut:[0,0,0,0],plate:"on",weld:0,seamCyc:-1,dirty:!1}),r=l=>t.has(l)?(i.has(l)||i.set(l,s()),i.get(l)):null,a=l=>l.cut.every(c=>c>=1);return{has:l=>t.has(l),cut(l,c,o){const d=r(l);return!d||d.plate!=="on"||c<0||c>3||d.cut[c]>=1?null:(d.cut[c]=Math.min(1,d.cut[c]+o/un.boltCut),d.cut[c])},loose:l=>{const c=r(l);return!!c&&c.plate==="on"&&a(c)},take(l){const c=r(l);return!c||c.plate!=="on"||!a(c)?!1:(c.plate="off",c.weld=0,c.dirty=!0,!0)},seatable(l,c){const o=r(l),d=t.get(l);if(!o||o.plate!=="off"||!c)return!1;const h=Fc[d.face],f=[c[0]-d.x,c[1]-d.y,c[2]-d.z],p=f[0]*h[0]+f[1]*h[1]+f[2]*h[2];return Math.hypot(f[0]-p*h[0],f[1]-p*h[1],f[2]-p*h[2])<un.seat&&p>-.05&&p<un.seatOut},blocked(l,c=[]){const o=t.get(l);if(!o)return"";const d=wa(o),h=(c||[]).find(f=>f.x1>d.x0&&f.x0<d.x1&&f.y1>d.y0&&f.y0<d.y1&&f.z1>d.z0&&f.z0<d.z1);return h?h.id||"plot":""},seat(l,c,o=[]){const d=r(l);return!d||!this.seatable(l,c)||this.blocked(l,o)?!1:(d.plate="seat",d.weld=0,!0)},unseat(l){const c=r(l);return!c||c.plate!=="seat"?!1:(c.plate="off",c.weld=0,!0)},weld(l,c){const o=r(l);return!o||o.plate!=="seat"?null:(o.weld=Math.min(1,o.weld+c/un.weld),o.weld>=1&&(o.plate="on",o.fx=["weld","weld","weld","weld"],o.cut=[0,0,0,0],o.seamCyc=e(),o.dirty=!0),o.weld)},view(l){const c=r(l);if(!c)return null;const o=c.fx[0]==="weld"?c.seamCyc===e()?1:2:0;return{bolts:c.cut.map(d=>d>=1?1:0),fx:c.fx.slice(),plate:c.plate==="off"?"off":"on",seated:c.plate==="seat",weld:+c.weld.toFixed(2),seam:o}},open:l=>{const c=r(l);return!!c&&c.plate==="off"},load(l){for(const[c,o,d]of l||[]){const h=r(c);!h||h.dirty||(o==="off"?(h.plate="off",h.cut=[1,1,1,1]):(h.plate="on",h.cut=[0,0,0,0],d>=0&&(h.fx=["weld","weld","weld","weld"],h.seamCyc=d)))}},shared(){const l=[];for(const[c,o]of i)o.dirty&&(l.push([c,o.plate==="off"?"off":"on"]),o.dirty=!1);return l},state:()=>[...i].map(([l,c])=>({id:l,...c}))}}const ad=.08,gs=.75,Uf=n=>[-n[0],-n[1],-n[2],n[3]];function r_(n,e,t,i,s,r){const a=Uf(i),l=Jt(a,[n-t[0],-t[1],e-t[2]]),c=Jt(a,[0,1,0]);let o=-1e9,d=1e9;const h=(f,p)=>{const u=f[0]*c[0]+f[1]*c[1]+f[2]*c[2],_=f[0]*l[0]+f[1]*l[1]+f[2]*l[2]-p;if(Math.abs(u)<1e-9)return _<=1e-9;const g=-_/u;return u>0?d=Math.min(d,g):o=Math.max(o,g),o<=d};if(r){for(const f of r)if(!h(f.n,f.w))return null}else for(let f=0;f<3;f++){const p=[0,0,0];if(p[f]=1,!h(p,s[f])||(p[f]=-1,!h(p,s[f])))return null}return d-o>1e-4?[o,d]:null}const o_=n=>{for(const e of[[1,0,0],[0,1,0],[0,0,1]]){const t=Jt(n,e);if(Math.max(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]))<.9995)return!1}return!0};function hc(n,e,t,i,s,r,a=null){if(a&&a.cells){const g=[];for(const m of a.cells)g.push(...hc(n,e,t,i,s,r,m.faces));return g}if(i.x0>s+gs||i.x1<s-gs||i.z0>r+gs||i.z1<r-gs)return[];if(!a&&o_(e.q))return[{...i,id:n}];const l=[],c=Math.max(i.x0,s-gs),o=Math.min(i.x1,s+gs),d=Math.max(i.z0,r-gs),h=Math.min(i.z1,r+gs),f=Math.max(1,Math.ceil((o-c)/ad)),p=Math.max(1,Math.ceil((h-d)/ad)),u=(o-c)/f,_=(h-d)/p;for(let g=0;g<f;g++)for(let m=0;m<p;m++){const M=r_(c+(g+.5)*u,d+(m+.5)*_,e.p,e.q,t,a);if(!M)continue;const C=l[l.length-1];if(C&&C.i===g&&C.k===m-1&&Math.abs(C.y0-M[0])<.004&&Math.abs(C.y1-M[1])<.004){C.z1=d+(m+1)*_,C.k=m;continue}l.push({x0:c+g*u,x1:c+(g+1)*u,z0:d+m*_,z1:d+(m+1)*_,y0:M[0],y1:M[1],id:n,i:g,k:m})}return l}function pc(n,e,t,i=null){const s=Jt(Uf(e.q),[n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2]]);if(i&&i.cells)return Math.min(...i.cells.map(r=>pc(n,e,t,r.faces)));if(i){let r=-1e9;for(const a of i)r=Math.max(r,a.n[0]*s[0]+a.n[1]*s[1]+a.n[2]*s[2]-a.w);return Math.max(0,r)}return Math.hypot(...[0,1,2].map(r=>Math.max(0,Math.abs(s[r])-t[r])))}const a_={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1]},Cs={slop:.004,deep:.05,small:.12,give:.004},ld=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function l_({S:n,C:e,phys:t,mut:i,ev:s}){const[r,a,l]=e.size,c=.4;let o=new Map(e.statics.map(D=>[D.id,D]));const d=()=>{o=new Map(e.statics.map(D=>[D.id,D]))},h=D=>D.kind==="wall"?a_[D.side]:D.kind==="floor"?[0,1,0]:D.kind==="ceil"?[0,-1,0]:null,f=D=>D.side==="W"?0:D.side==="E"?-r:D.side==="S"?0:D.side==="N"?-l:D.kind==="floor"?0:-a,p=D=>D&&D.kind!=="note"&&!(D.kind==="glass"&&(n.windows.get(D.id)||{}).broken)&&!(D.kind==="door"&&(n.doors.get(D.door)||{}).open>.5),u=(D,K,U,$,oe,Q)=>D==="W"?[-Q,0,$,oe,K,U]:D==="E"?[r,r+Q,$,oe,K,U]:D==="S"?[K,U,$,oe,-Q,0]:[K,U,$,oe,l,l+Q],_=(D,K)=>D[0]>=K[0]&&D[0]<=K[1]&&D[1]>=K[2]&&D[1]<=K[3]&&D[2]>=K[4]&&D[2]<=K[5],g=D=>D[0]>=0&&D[0]<=r&&D[1]>=0&&D[1]<=a&&D[2]>=0&&D[2]<=l;function m(D,K=!1){if(g(D))return!0;for(const U of e.voids||[])if(D[0]>U.x0-.02&&D[0]<U.x1+.02&&D[1]>U.y0-.02&&D[1]<U.y1+.02&&D[2]>U.z0-.02&&D[2]<U.z1+.02)return!0;for(const U of e.openNiches||[])if(D[0]>U.x0-.02&&D[0]<U.x1+.02&&D[1]>U.y0-.02&&D[1]<U.y1+.02&&D[2]>U.z0-.02&&D[2]<U.z1+.02)return!0;for(const U of e.portals){const $=n.doors.get(U.id);if(!(K&&$&&$.open<=.5&&!$.cut)&&_(D,u(U.side,U.a0,U.a1,U.y0-.05,U.y1+.3,c+1.6)))return!0}for(const U of n.windows.values())if(U.broken&&_(D,u(U.side,U.a0,U.a1,U.y0,U.y1,9)))return!0;for(const U of e.hatches)if((n.hatchOpen.get(U.id)||0)>0&&D[0]>U.x0&&D[0]<U.x1&&D[2]>U.z0&&D[2]<U.z1&&D[1]<.05)return!0;return!1}function M(D,K=p,U=null,$=null){const oe=[0,0,0];for(let Q=0;Q<8;Q++){let Ce=null,te=Cs.slop;for(const be of D){const _e=[be.p[0]+oe[0],be.p[1]+oe[1],be.p[2]+oe[2]];for(const Le of t.overlaps(be.id,_e,be.q,Oe=>K(o.get(Oe)))){const Oe=o.get(Le.id),ie=h(Oe);let ze=Le.n,Fe=Le.depth;if(ie&&(Fe>Cs.small||ld(ze,ie)<-.2)){ze=ie,Fe=0;const Xe=f(Oe);for(const Ge of t.pointsAt(be.id,_e,be.q))Fe=Math.max(Fe,Xe-ld(ie,Ge))}Fe>te&&(te=Fe,Ce=ze)}if(U&&t.bodyOverlaps)for(const Le of t.bodyOverlaps(be.id,_e,be.q,U)){const Oe=Le.depth-($&&$.get(Le.id)||0)-Cs.give;Oe>te&&(te=Oe,Ce=Le.n)}}if(!Ce)break;for(let be=0;be<3;be++)oe[be]+=Ce[be]*(te+.001)}return oe}function C(D,K,U=null){let $=0;for(const oe of D){for(const Q of t.overlaps(oe.id,oe.p,oe.q,Ce=>p(o.get(Ce))))$=Math.max($,Q.depth);if(K&&t.bodyOverlaps)for(const Q of t.bodyOverlaps(oe.id,oe.p,oe.q,K))$=Math.max($,Q.depth-(U&&U.get(Q.id)||0)-Cs.give)}return $}function v(D,K){const U=D[0];if(m(U.p,K))return[0,0,0];const $={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};for(const Q of D)for(const Ce of t.pointsAt(Q.id,Q.p,Q.q))for(let te=0;te<3;te++)$.lo[te]=Math.min($.lo[te],Ce[te]),$.hi[te]=Math.max($.hi[te],Ce[te]);const oe=[r,a,l];return[0,1,2].map(Q=>$.hi[Q]-$.lo[Q]>=oe[Q]?oe[Q]/2-($.lo[Q]+$.hi[Q])/2:$.lo[Q]<.003?.003-$.lo[Q]:$.hi[Q]>oe[Q]-.003?oe[Q]-.003-$.hi[Q]:0)}const S=D=>D.filter(K=>t.has(K)).map(K=>{const U=t.pose(K);return{id:K,p:U.p,q:U.q}}),E=(D,K)=>D.map(U=>({...U,p:U.p.map(($,oe)=>$+K[oe])})),b=(D,K)=>D.map((U,$)=>U+K[$]);let A={id:null,cur:new Map};function L(D,K){if(i.has("noeject"))return K;const U=S(D),$=U[0],oe=E(U,[0,1,2].map(Xe=>K[Xe]-$.p[Xe]));let Q=null;if(!i.has("ghostplate")&&t.bodyOverlaps){const Xe=je=>!D.includes(je),Ge=new Map;for(const je of U)for(const mt of t.bodyOverlaps(je.id,je.p,je.q,Xe))Ge.set(mt.id,Math.max(Ge.get(mt.id)||0,mt.depth));if(A.id!==$.id)A={id:$.id,cur:new Map(Ge),stuck:new Map};else for(const[je,mt]of A.cur)A.cur.set(je,Math.min(mt,Ge.get(je)||0));for(const[je,mt]of A.stuck)mt<=1?A.stuck.delete(je):A.stuck.set(je,mt-1);for(const[je,mt]of Ge)mt-(A.cur.get(je)||0)>Cs.give&&A.stuck.set(je,30);A.stuck.size&&(Q=je=>A.stuck.has(je))}const Ce=A.cur;let te=v(oe,!0);te=b(te,M(E(oe,te),p,Q,Ce));const be=[0,1,2].map(Xe=>K[Xe]+te[Xe]),_e=C(E(oe,te),Q,Ce),Le=C(U,Q,Ce),Oe=Math.max(Cs.slop*2,Le+1e-4);if(_e<=Oe)return be;let ie=0,ze=1;const Fe=[0,1,2].map(Xe=>be[Xe]-$.p[Xe]);for(let Xe=0;Xe<6;Xe++){const Ge=(ie+ze)/2;C(E(U,Fe.map(je=>je*Ge)),Q,Ce)<=Oe?ie=Ge:ze=Ge}return[0,1,2].map(Xe=>$.p[Xe]+Fe[Xe]*ie)}function I(D,K){if(i.has("noeject"))return 0;const U=S(D);if(!U.length)return 0;const $=v(U,!1),oe=Math.hypot(...$)>0,Q=b($,M(E(U,$))),Ce=Math.hypot(...Q);if(Ce<.002)return 0;for(const te of U)t.setPose(te.id,b(te.p,Q),te.q,!1);return(oe||Ce>Cs.deep)&&s("returned",{id:U[0].id,why:K,d:+Ce.toFixed(3)}),Ce}function F(D){const K=t.pose(D);if(!K)return 0;if(!m(K.p))return 9;const U=t.aabb(D);if(U.x0>0&&U.y0>-.01&&U.z0>0&&U.x1<r&&U.y1<a&&U.z1<l)return 0;let $=0;for(const oe of t.overlaps(D,K.p,K.q,Q=>{const Ce=o.get(Q);return!!Ce&&!!h(Ce)}))$=Math.max($,oe.depth);return $}return{hold:L,eject:I,depth:F,allowed:m,refresh:d}}const ci={cell:.5,gap:.01,t:.012,inset:.07,depth:.28,hull:.1,bolt:.075,mass:9},Sr={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1],F:[0,1,0],C:[0,-1,0]},cd={W:"+x",E:"-x",S:"+z",N:"-z",F:"+y",C:"-y"},c_=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function u_(n){const[e,t,i]=n.size,s=ci.cell,r=[],a=new Set([...n.outer||[],...n.windows.map(l=>l.side)]);for(const l of["W","E","S","N","F","C"]){const c="WESN".includes(l),o=l==="W"||l==="E"?i:e,d=c?t:i,h=Math.floor(o/s+1e-6),f=Math.floor(d/s+1e-6),p=new Uint8Array(h*f),u=(g,m,M,C)=>{for(let v=Math.max(0,Math.floor(g/s+.001));v<Math.min(h,Math.ceil(m/s-.001));v++)for(let S=Math.max(0,Math.floor(M/s+.001));S<Math.min(f,Math.ceil(C/s-.001));S++)p[v*f+S]=1},_=g=>l==="W"||l==="E"?[g.z0,g.z1,g.y0,g.y1]:c?[g.x0,g.x1,g.y0,g.y1]:[g.x0,g.x1,g.z0,g.z1];if(c)for(const g of n.holes)g.side===l&&u(g.a0-.13,g.a1+.13,Math.max(0,g.y0-.13),g.y1+.13);for(const g of n.statics){if(["floor","ceil","wall","stub","door","glass","note"].includes(g.kind))continue;({W:g.x0<.12,E:g.x1>e-.12,S:g.z0<.12,N:g.z1>i-.12,F:g.y0<.12,C:g.y1>t-.12})[l]&&u(..._(g))}for(const g of n.parts)if(["monitor","side"].includes(g.kind)){const m={x0:g.p[0]-g.h[0],x1:g.p[0]+g.h[0],y0:g.p[1]-g.h[1],y1:g.p[1]+g.h[1],z0:g.p[2]-g.h[2],z1:g.p[2]+g.h[2]};({W:m.x0<.12,E:m.x1>e-.12,S:m.z0<.12,N:m.z1>i-.12,F:m.y0<.12,C:m.y1>t-.12})[l]&&u(..._(m))}for(const g of n.panels)if(g.face===cd[l]){const m=l==="W"||l==="E"?[g.z,g.y]:c?[g.x,g.y]:[g.x,g.z];u(m[0]-.24,m[0]+.24,m[1]-.24,m[1]+.24)}if(l==="F")for(const g of n.hatches)u(g.x0-.05,g.x1+.05,g.z0-.05,g.z1+.05);if(l==="C")for(const g of n.fixtures)u(g.x-g.w/2-.05,g.x+g.w/2+.05,g.z-g.l/2-.05,g.z+g.l/2+.05);for(const[g,m]of[[2,2],[2,1],[1,2],[1,1]])for(let M=0;M+g<=h;M++)for(let C=0;C+m<=f;C++){let v=!0;for(let D=0;D<g&&v;D++)for(let K=0;K<m;K++)if(p[(M+D)*f+C+K]){v=!1;break}if(!v||g===2&&M%2||m===2&&C%2)continue;for(let D=0;D<g;D++)for(let K=0;K<m;K++)p[(M+D)*f+C+K]=1;const S=M*s,E=(M+g)*s,b=C*s,A=(C+m)*s,L=(S+E)/2,I=(b+A)/2,F={id:`t${l.toLowerCase()}${M}_${C}`,tile:!0,room:n.id,side:l,face:cd[l],u0:S,u1:E,v0:b,v1:A,depth:l==="C"?.2:ci.depth,outer:c&&a.has(l)};if([F.x,F.y,F.z]={W:[0,I,L],E:[e,I,L],S:[L,I,0],N:[L,I,i],F:[L,0,I],C:[L,t,I]}[l],r.push(F),F.outer){const D=Sr[l],K={...F,id:F.id+".hull",hull:!0,tileOf:F.id,depth:ci.hull,u0:S+.04,u1:E-.04,v0:b+.04,v1:A-.04};K.x-=D[0]*F.depth,K.z-=D[2]*F.depth,r.push(K)}}}return r}const ur=n=>Sr[n.side];function zs(n,e,t,i=0){const s=Sr[n.side],r=[n.x,n.y,n.z],a={},[l,c]=n.side==="W"||n.side==="E"?["z","y"]:"SN".includes(n.side)?["x","y"]:["x","z"];return["x","y","z"].forEach((o,d)=>{if(s[d]){const h=r[d]+s[d]*e,f=r[d]+s[d]*t;a[o+"0"]=Math.min(h,f),a[o+"1"]=Math.max(h,f)}}),a[l+"0"]=n.u0+i,a[l+"1"]=n.u1-i,a[c+"0"]=n.v0+i,a[c+"1"]=n.v1-i,a}const xa=n=>n.hull?zs(n,-.14,.001):zs(n,-n.depth,0,.03);function ia(n,e){const t=Sr[n.side],i=[[0,0],[1,0],[1,1],[0,1]][e],s=ci.inset,r=i[0]?n.u1-s:n.u0+s,a=i[1]?n.v1-s:n.v0+s,l=n.hull?.012:.02;return{W:[n.x,a,r],E:[n.x,a,r],S:[r,a,n.z],N:[r,a,n.z],F:[r,n.y,a],C:[r,n.y,a]}[n.side].map((o,d)=>o+t[d]*l)}const sa=n=>{const e=Sr[n.side],t=(n.u1-n.u0)/2-ci.gap,i=(n.v1-n.v0)/2-ci.gap;return e[1]?[t,ci.t,i]:e[0]?[ci.t,i,t]:[t,i,ci.t]};function d_(n,e=!1){if(n.hull)return[];const t=c_(n.id+n.room),i=Sr[n.side],s=n.u1-n.u0-.1,r=n.v1-n.v0-.1,a=(n.u0+n.u1)/2,l=(n.v0+n.v1)/2,c=[],o=!i[1],d=(g,m,M)=>({W:[n.x,m,g],E:[n.x,m,g],S:[g,m,n.z],N:[g,m,n.z],F:[g,n.y,m],C:[g,n.y,m]})[n.side].map((C,v)=>C-i[v]*M),h=(g,m,M)=>i[1]?[g,M,m]:i[0]?[M,m,g]:[g,m,M],f=(g,m,M,C,v,S,E,b,A,L,I)=>{const F=d(M,C,v),D=h(S,E,b),K=S>=E;c.push({part:{id:`${n.id}.${g}`,prefab:n.id,fill:!0,kind:m,shape:I?"hull":"box",poly:I,h:D,p:F,yaw:0,mass:A,free:!1,mat:L},clips:[-1,1].map(U=>d(M+(K?U*S*.8:0),C+(K?0:U*E*.8),v-b*.9))})},p=n.depth;f("pad","pad",a,l,p-.035,s/2,r/2,.025,1.2,"pad");const u=(g,m,M,C,v,S,E,b)=>{const A=Nf(S,v/2,8),L=E?i[1]?2:1:n.side==="W"||n.side==="E"?2:0,I=D=>L===1?D:L===0?[D[1],D[0],D[2],...D.slice(3)]:[D[0],D[2],D[1],...D.slice(3)],F={faces:A.faces.map(D=>({n:I(D.n),w:D.w,cut:!1,v:L===1?D.v:D.v.map(I).reverse()}))};f(g,"tube",m,M,C,E?S:v/2,E?v/2:S,S,2+v,b,F)};if(e)return c;const _=Math.min(.075,p-.1);return o?(u("tube0",a-s*.3,l,_,r,.04,!0,"copper"),t>.45&&u("tube1",a-s*.3+.13,l,_,r,.028,!0,"steel"),t<.35?f("jbox","jbox",a+s*.18,l+r*.1,_,Math.min(.13,s/4),Math.min(.16,r/4),.05,2.5,"yellow"):f("tray","tray",a+s*.2,l,_,.09,r/2,.025,2,"steelDark")):(f("tray","tray",a,l-r*.22,_,s/2,.08,.02,2,"steelDark"),u("tube0",a,l+r*.2,_,s,.04,!1,t>.5?"copper":"steel"),t<.3&&f("jbox","jbox",a+s*.22,l,Math.min(_+.02,p-.09),.1,.1,.04,2.5,"yellow")),c}const Ls={mass:6,strength:.5,hit:3.4,seat:.4,shards:9,t:.004};function f_({S:n,C:e,room:t,phys:i,ev:s,mut:r,cutter:a}){if(n.screens=new Map,i.kind==="rapier")for(const p of e.screenBoxes||[])n.screens.set(p.id,{id:p.id,side:p.side,p:[(p.x0+p.x1)/2,(p.y0+p.y1)/2,(p.z0+p.z1)/2],broken:!1,v:[0,0,0],n:0});const l=p=>a.jointsOf(p).some(u=>u.kind==="mount"),c=p=>{const u=n.screens.get(p);return!u||l(p)&&!u.broken};function o(p){const u=i.half(p.id),_=[0,1,2].sort((I,F)=>u[I]-u[F]),g=_[0],m=_[2]===1?_[1]:_[2],M=m===1?_[1]:1,C=u[m]*.94,v=u[M]*.9,S=[C*.12,-v*.08],E=[],b={W:1,E:-1,S:1,N:-1}[p.side]||1,A=[],L=Ls.shards;for(let I=0;I<L;I++){const F=(I+.35*Math.sin(I*7.3))/L*Math.PI*2,D=Math.min(C/Math.max(1e-6,Math.abs(Math.cos(F))),v/Math.max(1e-6,Math.abs(Math.sin(F))));A.push([Math.cos(F)*D,Math.sin(F)*D])}for(let I=0;I<L;I++){const F=A[I],D=A[(I+1)%L],K=[S,F,D],U=(be,_e)=>{const Le=[0,0,0];return Le[m]=be[0],Le[M]=be[1],Le[g]=b*(u[g]+.004)+_e,Le},$=[],oe=be=>{const _e=be[1].map((Fe,Xe)=>Fe-be[0][Xe]),Le=be[2].map((Fe,Xe)=>Fe-be[0][Xe]),Oe=[_e[1]*Le[2]-_e[2]*Le[1],_e[2]*Le[0]-_e[0]*Le[2],_e[0]*Le[1]-_e[1]*Le[0]],ie=Math.hypot(...Oe)||1,ze=Oe.map(Fe=>Fe/ie);$.push({n:ze,w:ze[0]*be[0][0]+ze[1]*be[0][1]+ze[2]*be[0][2],cut:!1,v:be.map(Fe=>[...Fe,0,0])})},Q=K.map(be=>U(be,-.004)),Ce=K.map(be=>U(be,Ls.t)),te=[...Q,...Ce].reduce((be,_e)=>be.map((Le,Oe)=>Le+_e[Oe]/6),[0,0,0]);for(const be of[[...Q],[...Ce],...[0,1,2].map(_e=>[Q[_e],Q[(_e+1)%3],Ce[(_e+1)%3],Ce[_e]])]){const _e=be.slice(),Le=_e[1].map((Fe,Xe)=>Fe-_e[0][Xe]),Oe=_e[2].map((Fe,Xe)=>Fe-_e[0][Xe]),ie=[Le[1]*Oe[2]-Le[2]*Oe[1],Le[2]*Oe[0]-Le[0]*Oe[2],Le[0]*Oe[1]-Le[1]*Oe[0]],ze=_e[0].map((Fe,Xe)=>Fe-te[Xe]);ie[0]*ze[0]+ie[1]*ze[1]+ie[2]*ze[2]<0&&_e.reverse(),oe(_e)}E.push({faces:$})}return E}function d(p,u=[0,0,0]){const _=n.screens.get(p);if(!_||_.broken||r.has("noshatter"))return!1;_.broken=!0;const g=i.pose(p),m=a.addShards(p,o(_),g,u,`${p}.glass`);return s("shatter",{id:p,shards:m}),!0}function h(){for(const[p,u]of n.screens){if(!i.has(p))continue;const _=i.pose(p),g=Math.hypot(_.v[0]-u.v[0],_.v[1]-u.v[1],_.v[2]-u.v[2]),m=u.v;if(u.v=_.v.slice(),u.calm>0){u.calm--;continue}n.held!==p&&!l(p)&&g>Ls.hit&&d(p,m)}}function f(p){const u=n.screens.get(p);if(!u||l(p))return!1;const _=i.pose(p);if(Math.hypot(..._.p.map((M,C)=>M-u.p[C]))>Ls.seat)return!1;i.setPose(p,u.p,[0,0,0,1],!1);const g={id:`mount:${p}.${++u.n}`,prefab:p,a:p,b:"world",at:u.p.slice(),la:[0,0,0],strength:Ls.strength,kind:"mount"};n.joints.set(g.id,g),i.joint(g.id,g.a,"world",g.at);const m={...g,id:`mount:${p}.h${u.n}`,kind:"hook"};return n.joints.set(m.id,m),i.joint(m.id,m.a,"world",m.at),s("monitor_seat",{id:p,works:!u.broken}),!0}return{mounted:l,on:c,shatter:d,step:h,seat:f,calm:p=>{const u=n.screens.get(p);u&&(u.calm=3)},snapshot:()=>[...n.screens].map(([p,u])=>[p,u.broken,u.n]),restore:p=>{for(const[u,_,g]of p||[]){const m=n.screens.get(u);m&&(m.broken=_,m.n=g)}}}}const Oi=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),Vi=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function Us(n,e){if(n.length<3)return n.slice();const t=n[0],i=n[n.length-1],s=Vi(t,i);let r=0,a=0;for(let l=1;l<n.length-1;l++){const c=s<1e-6?Vi(n[l],t):Math.abs(Oi(t,i,n[l]))/s;c>r&&(r=c,a=l)}return r<=e?[t,i]:[...Us(n.slice(0,a+1),e).slice(0,-1),...Us(n.slice(a),e)]}function h_(n,e,t){let i=0,s=0;for(let r=1;r<n.length;r++){const a=Vi(n[r],n[0]);a>s&&(s=a,i=r)}for(let r=e;;r*=1.35){const a=[...Us(n.slice(0,i+1),r).slice(0,-1),...Us([...n.slice(i),n[0]],r).slice(0,-1)];if(a.length<=t||r>1)return a}}const Ff=(n,e,t,i)=>{const s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],a=s[0]*r[1]-s[1]*r[0];if(Math.abs(a)<1e-12)return null;const l=[t[0]-n[0],t[1]-n[1]],c=(l[0]*r[1]-l[1]*r[0])/a,o=(l[0]*s[1]-l[1]*s[0])/a;return c>1e-9&&c<1-1e-9&&o>1e-9&&o<1-1e-9?{t:c,u:o,p:[n[0]+s[0]*c,n[1]+s[1]*c]}:null},Ei=n=>{let e=0;for(let t=0;t<n.length;t++){const i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-i[1]*s[0]}return e/2},Of=n=>{for(let e=0;e<n.length;e++)for(let t=e+2;t<n.length;t++)if(!(e===0&&t===n.length-1)&&Ff(n[e],n[(e+1)%n.length],n[t],n[(t+1)%n.length]))return!1;return!0},vi={tol:.014,straight:.025,close:.08,minArea:.0036,minLen:.28,max:10,flat:.1};function p_(n){const e=n.length,t=n.slice(1).reduce((r,a,l)=>r+Vi(a,n[l]),0);for(let r=0;r<e-1;r++)for(let a=r+2;a<e-1;a++){const l=Ff(n[r],n[r+1],n[a],n[a+1]);if(!l)continue;const c=[l.p,...n.slice(r+1,a+1)];if(Math.abs(Ei(c))>vi.minArea)return ud(c)}if(t>vi.minLen&&Vi(n[0],n[e-1])<Math.max(.05,Math.min(vi.close,t*.12))&&Math.abs(Ei(n))>vi.minArea)return ud(n);let i=vi.tol,s=Us(n,i);if(Us(n,Math.max(vi.straight,t*.035)).length===2)return{kind:"line",pts:[n[0],n[e-1]]};for(;s.length>vi.max;)i*=1.35,s=Us(n,i);return{kind:"open",pts:s}}function ud(n){let e=h_(n,vi.tol,vi.max);if(e=e.filter((r,a)=>Vi(r,e[(a+1)%e.length])>.02),e.length<3||Math.abs(Ei(e))<vi.minArea||!Of(e))return{kind:"bad",pts:e,why:"контур"};const t=Math.sqrt(Math.abs(Ei(n)/Ei(e))),i=e.reduce((r,a)=>[r[0]+a[0]/e.length,r[1]+a[1]/e.length],[0,0]),s=e.map(r=>[i[0]+(r[0]-i[0])*t,i[1]+(r[1]-i[1])*t]);return{kind:"loop",pts:Ei(s)<0?s.reverse():s}}function m_(n){const t=(f,p)=>{const u=Vi(f,p)||1;return[(p[0]-f[0])/u,(p[1]-f[1])/u]},i=n.length,s=t(n[1],n[0]),r=t(n[i-2],n[i-1]),a=[[n[0][0]+s[0]*12,n[0][1]+s[1]*12],...n,[n[i-1][0]+r[0]*12,n[i-1][1]+r[1]*12]],l=a.slice(1).map(()=>!0);let c=Math.atan2(r[1],r[0]),o=Math.atan2(s[1],s[0]);for(;o<=c+1e-6;)o+=Math.PI*2;const d=n.reduce((f,p)=>[f[0]+p[0]/i,f[1]+p[1]/i],[0,0]),h=Math.max(1,Math.ceil((o-c)/.8));for(let f=1;f<h;f++){const p=c+(o-c)*f/h;a.push([d[0]+Math.cos(p)*12*1.4,d[1]+Math.sin(p)*12*1.4]),l.push(!1)}return l.push(!1),Of(a)&&Ei(a)>0?{pts:a,real:l}:null}function g_(n,e){const t=n.length,i=[...Array(t).keys()],s=[],r=(c,o)=>o===(c+1)%t?e[c]:!1;let a=0;for(;i.length>3&&a++<400;){let c=-1,o=-1;for(let d=0;d<i.length;d++){const h=n[i[(d+i.length-1)%i.length]],f=n[i[d]],p=n[i[(d+1)%i.length]],u=Oi(h,f,p);if(u<=1e-12||i.some(m=>{const M=n[m];return M!==h&&M!==f&&M!==p&&Oi(h,f,M)>=-1e-12&&Oi(f,p,M)>=-1e-12&&Oi(p,h,M)>=-1e-12}))continue;const _=Vi(h,f)+Vi(f,p)+Vi(p,h),g=u/(_*_);g>o&&(o=g,c=d)}if(c<0)return null;s.push([i[(c+i.length-1)%i.length],i[c],i[(c+1)%i.length]]),i.splice(c,1)}s.push(i.slice());let l=s;for(let c=!0;c;){c=!1;for(let o=0;o<l.length&&!c;o++)for(let d=o+1;d<l.length&&!c;d++)for(let h=0;h<l[o].length&&!c;h++){const f=l[o][h],p=l[o][(h+1)%l[o].length],u=l[d].findIndex((M,C)=>M===p&&l[d][(C+1)%l[d].length]===f);if(u<0)continue;const _=[...l[o].slice(h+1),...l[o].slice(0,h+1)],g=[...l[d].slice(u+1),...l[d].slice(0,u+1)],m=[..._.slice(0,-1),...g.slice(0,-1)];m.every((M,C)=>Oi(n[M],n[m[(C+1)%m.length]],n[m[(C+2)%m.length]])>-1e-9)&&(l=l.filter((M,C)=>C!==o&&C!==d),l.push(m),c=!0)}}return l.map(c=>({pts:c.map(o=>n[o]),real:c.map((o,d)=>r(o,c[(d+1)%c.length]))}))}function ra(n,e){const t=Hn(Math.abs(n[1])<.9?Pn([0,1,0],n):[1,0,0]),i=Pn(n,t);return{n,o:e,e:t,g:i,to2:s=>{const r=Vt(s,e);return[yt(r,t),yt(r,i)]},to3:s=>[0,1,2].map(r=>e[r]+t[r]*s[0]+i[r]*s[1])}}function x_(n,e,t,i){const s=(c,o)=>{const d=Hn(Vt(e.to3(o),e.to3(c))),h=Pn(d,e.n);return{n:h,w:yt(h,e.to3(c))}},r=[];let a=n.slice();for(const c of t){const o=c.pts.map((h,f)=>({...s(h,c.pts[(f+1)%c.pts.length]),real:c.real[f]}));for(const h of n){let f=h;for(const p of o)if(f=Ns(f,p.n,p.w-(p.real?i/2:0),1,p.real),!f)break;f&&r.push(f)}const d=[];for(const h of a){let f=h;for(const p of o){const u=p.w+(p.real?i/2:0),_=Ns(f,p.n,u,-1,p.real);if(_&&d.push(_),f=Ns(f,p.n,u,1,p.real),!f)break}}a=d}const l=c=>c.filter(o=>Ui(o).volume>2e-7);return{inside:l(r),outside:l(a)}}function v_(n,e){co(n.faces.length);for(const t of n.faces)for(const i of e.faces){if(yt(t.n,i.n)>-.9999||Math.abs(t.w+i.w)>2e-4)continue;const s=ra(t.n,t.v[0]);let r=t.v.map(l=>s.to2(l)),a=i.v.map(l=>s.to2(l));Ei(r)<0&&r.reverse(),Ei(a)<0&&a.reverse();for(let l=0;l<a.length&&r.length;l++){const c=a[l],o=a[(l+1)%a.length],d=[];for(let h=0;h<r.length;h++){const f=r[h],p=r[(h+1)%r.length],u=Oi(c,o,f),_=Oi(c,o,p);if(u>=0&&d.push(f),u>0&&_<0||u<0&&_>0){const g=u/(u-_);d.push([f[0]+(p[0]-f[0])*g,f[1]+(p[1]-f[1])*g])}}r=d}if(r.length>=3&&Math.abs(Ei(r))>2e-6)return!0}return!1}function Go(n){const e=n.map((i,s)=>s),t=[];for(;e.length;){const i=[e.shift()];for(let s=0;s<i.length;s++)for(let r=e.length-1;r>=0;r--)v_(n[i[s]],n[e[r]])&&i.push(...e.splice(r,1));t.push(i.map(s=>n[s]))}return t}function dd(n,e,t,i){const s=[];for(const r of n){const a=r.faces.find(d=>yt(d.n,e.n)>.999&&Math.abs(d.w-yt(e.n,e.o))<.01);if(!a)continue;let l=a.v.map(d=>e.to2(d));Ei(l)<0&&(l=l.reverse());let c=0,o=1;for(let d=0;d<l.length;d++){const h=l[d],f=l[(d+1)%l.length],p=Oi(h,f,t),u=Oi(h,f,i);if(p<0&&u<0){c=2;break}p<0?c=Math.max(c,p/(p-u)):u<0&&(o=Math.min(o,p/(p-u)))}if(o-c>1e-4){const d=h=>e.to3([t[0]+(i[0]-t[0])*h,t[1]+(i[1]-t[1])*h]);s.push([d(c),d(o)])}}return s}const Ft={work:6e4,ms:60,cellsMax:48,cellCost:.3,cap:40,minSpan:.04,minVol:2e-5,kerf:.008,sweep:1.6,beam:.03,near:.1,need:.4,face:.4,deep:2.5,grace:.4,weld:.9,weldGap:.03,pushMax:.15,weldReach:.3,wallReach:.14,snap:.4,calm:20},mc=new Set(["top","leg","plank","sheet","crate","crateL","plate","leaf","side","pallet","rod","door","pad","tube","tray","grille","outersheet","flight"]),__={hinge:.075,rivet:.06,weld:.09,dowel:.065,seam:.045,rail:.1,clip:.06,mount:.07},zi=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Li=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Gi=n=>[-n[0],-n[1],-n[2],n[3]],Rn=(n,e)=>Jt(Gi(n.q),Vt(e,n.p)),fn=(n,e)=>zi(Jt(n.q,e),n.p),xi=n=>+n.toFixed(5),gc=n=>n.cells?{c:n.cells.map(gc)}:n.faces.map(e=>[e.n.map(xi),xi(e.w),e.cut?1:0,e.v.map(t=>t.map(xi))]),xc=n=>n.c?is(n.c.map(xc)):{faces:n.map(([e,t,i,s])=>({n:e,w:t,cut:!!i,v:s}))};function b_({S:n,C:e,phys:t,ev:i,mut:s,cap:r=Ft.cap,onSplit:a=()=>{},onMerge:l=()=>{},onBorn:c=()=>{},onWeld:o=()=>{}}){Object.assign(n,{pieces:new Map,merged:[],split:[],splitN:0,weldN:0,stroke:null,weld:null,beads:new Map});const d=t.kind==="rapier",h=new Map,f=R=>{const T=n.pieces.get(R);if(T)return T.poly;if(!h.has(R)){const B=t.half(R),Y=e.parts.find(Z=>Z.id===R);h.set(R,Y&&Y.poly?Y.poly:Y&&Y.shape==="cyl"?Nf(B[0],B[1]):rd(B))}return h.get(R)},p=R=>n.pieces.get(R)||null,u=R=>d&&t.has(R)&&R!==n.held&&mc.has(n.partKind.get(R)),_=R=>R.la&&t.has(R.a)?fn(t.pose(R.a),R.la):R.at,g=R=>[...n.joints.values()].filter(T=>T.a===R||T.b===R),m=R=>R.id.startsWith("weld:")?"seam":R.kind;function M(R){const T=n.beads.get(R.id);if(T&&t.has(T.a)){const B=t.pose(T.a);return T.pts.map(Y=>fn(B,Y))}return[_(R)]}const C=(R,T)=>{let B=null,Y=1;for(const Z of g(R)){if(Z.kind==="hook")continue;const ge=s.has("anyjoint")&&Z.kind==="hinge"?9:__[m(Z)]||Ft.near;for(const me of M(Z)){const ue=dn(Vt(me,T))/ge;ue<Y&&(Y=ue,B=Z)}}return B},v=(R,T)=>((!n.refused||n.t-n.refused.t>.8||n.refused.why!==T)&&i("cut_refused",{id:R,why:T}),n.refused={t:n.t,why:T,id:R},null),S=typeof performance<"u"?()=>performance.now():()=>Date.now();let E=!1,b=0;function A(R,T,B,Y){if(E)return B();E=!0;const Z=S(),ge=s.has("nocutcap");Vn.n=0,Vn.max=ge?1/0:Ft.work,Vn.until=ge?1/0:Z+Ft.ms;try{if(s.has("cutfault")&&T!=="plan"&&T!=="weld"&&++b%7===0)throw new Error("проба: сбой в резе");return B()}catch(me){if(me&&me.heavy)return T!=="plan"&&T!=="weld"&&v(R,"сложно"),Y("сложно");if(s.has("nocutcatch"))throw me;return i("cut_error",{id:R,what:T,msg:String(me&&me.message||me).slice(0,160)}),typeof console<"u"&&console.warn("[freecut]",T,R,me),T!=="plan"&&T!=="weld"&&v(R,"сбой"),Y("сбой")}finally{E=!1;const me=S()-Z;Vn.peak=Math.max(Vn.peak,Vn.n),n.work={what:T,id:R,n:Vn.n,ms:me},Vn.max=1/0,Vn.until=1/0}}const L=(R,T,B={})=>{n.last={what:R,id:T,t:n.t,...B,n:n.work?n.work.n:0,ms:n.work?+n.work.ms.toFixed(1):0}};function I(R){for(const T of g(R))t.unjoint(T.id),n.joints.delete(T.id),n.beads.delete(T.id);if(n.pieces.delete(R))for(const T of n.pieces.values())T.mate&&T.mate.id===R&&(T.mate=null);n.partKind.delete(R),n.partSm.delete(R),h.delete(R),n.stroke&&n.stroke.id===R&&(n.stroke=null)}function F(R){let T=0,B=null;for(const Y of R.faces)T+=Y.len,(!B||Y.len>B.len)&&(B=Y);return B&&B.len>=T*.7?B:null}function D(R){let T=Vt(R.p1,R.p0);dn(T)<.02&&(T=R.right);const B=F(R),Y=B?Li(B.n,-1):R.d,Z=Pn(T,Y),ge=Li(zi(R.p0,R.p1),.5),me=dn(Z)>1e-4?Hn(Z):Hn(Pn(R.right,Y)),ue=Hn(Vt(T,Li(Y,yt(T,Y))));return{n:me,w:yt(me,ge),e:ue,d:Y}}function K(R){const{n:T,w:B,e:Y,d:Z}=D(R),ge=f(R.id),me=Bo(ge,T,B,Y);if(!me||me[1]-me[0]<1e-4)return{ok:!1,cover:0};const ue=Math.min(yt(Y,R.p0),yt(Y,R.p1))-Ft.beam,Te=Math.max(yt(Y,R.p0),yt(Y,R.p1))+Ft.beam,Ae=me[1]-me[0],He=tt=>Math.max(0,Math.min(1,(Math.min(Te,tt[1])-Math.max(ue,tt[0]))/(tt[1]-tt[0])));let $e=He(me);if($e>=Ft.face)for(const tt of R.ns){const jt=Bo(ge,T,B,Y,qt=>yt(tt,qt.n)>.999);jt&&jt[1]-jt[0]>.02&&($e=Math.max($e,He(jt)))}const Re=Bo(ge,T,B,Z),et=!!Re&&Re[1]-Re[0]>Ft.deep*Ae,_t=U(R,ge,Y,ue,Te);return _t&&!s.has("wholesec")?($e=Math.max($e,He(_t.span)),{ok:$e>=Ft.need&&!et,cover:et?0:$e,lim:_t.many?{e:Y,a:_t.span[0]-.004,b:_t.span[1]+.004}:null}):{ok:$e>=Ft.need&&!et,cover:et?0:$e}}function U(R,T,B,Y,Z){const ge=F(R);if(!ge||!ge.pts.length)return null;const me=ra(ge.n,ge.pts[0]),ue=me.to2(R.p0),Te=me.to2(R.p1),Ae=Math.hypot(Te[0]-ue[0],Te[1]-ue[1]);if(Ae<.02)return null;const He=[(Te[0]-ue[0])/Ae,(Te[1]-ue[1])/Ae],$e=6,Re=[ue[0]-He[0]*$e,ue[1]-He[1]*$e],et=[Te[0]+He[0]*$e,Te[1]+He[1]*$e],_t=dd(oi(T),me,Re,et).map(([en,it])=>{const Wt=yt(B,en),gt=yt(B,it);return Wt<gt?[Wt,gt]:[gt,Wt]}).sort((en,it)=>en[0]-it[0]),tt=[];for(const en of _t){const it=tt[tt.length-1];it&&en[0]<=it[1]+.003?it[1]=Math.max(it[1],en[1]):tt.push(en.slice())}if(!tt.length)return null;const jt=en=>Math.min(Z,en[1])-Math.max(Y,en[0]),qt=tt.reduce((en,it)=>jt(it)>jt(en)?it:en);return jt(qt)>0?{span:qt,many:tt.length>1}:null}const $=R=>A(R.id,"plan",()=>oe(R),T=>({kind:"line",ok:!1,cover:0,why:T,draw:[]}));function oe(R){const T=f(R.id),B=oi(T),Y=()=>{const gt=D(R),Et=K(R),Zt=Et.lim?is(oi(T).filter($t=>Le($t,gt.n,gt.w,Et.lim))):T;return{kind:"line",ok:Et.ok&&R.t>.15,cover:Et.cover,n:gt.n,w:gt.w,lim:Et.lim,why:"",draw:jv(Zt,gt.n,gt.w).flatMap($t=>$t.map((hn,Jn)=>[hn,$t[(Jn+1)%$t.length]]))}},Z=F(R);if(!Z||Z.pts.length<3||s.has("oneplane"))return Y();const ge=ra(Z.n,Z.pts[0]),me=Z.pts.map(ge.to2),ue=p_(me);if(ue.kind==="line")return Y();const Te=od(T,ge.n),Ae=Te[1]-Te[0],He=gt=>gt.flatMap(([Et,Zt])=>dd(B,ge,Et,Zt));if(ue.kind==="bad")return{kind:"bad",ok:!1,cover:.3,why:"контур",F:ge,draw:He(me.slice(1).map((gt,Et)=>[me[Et],gt]))};if(ue.kind==="loop"){const gt=ue.pts,Et=gt.map(($t,hn)=>[$t,gt[(hn+1)%gt.length]]),Zt=Ae<=vi.flat||s.has("deephole");return{kind:"loop",ok:Zt&&R.t>.15,cover:1,why:Zt?"":"объёмная",F:ge,pts:gt,real:gt.map(()=>!0),draw:He(Et)}}const $e=m_(ue.pts),Re=ue.pts,et=Re.length,_t=(gt,Et)=>[Et[0]+(Et[0]-gt[0])/(Math.hypot(Et[0]-gt[0],Et[1]-gt[1])||1)*6,Et[1]+(Et[1]-gt[1])/(Math.hypot(Et[0]-gt[0],Et[1]-gt[1])||1)*6],tt=He(Re.slice(1).map((gt,Et)=>[Re[Et],gt])),jt=He([[Re[0],_t(Re[1],Re[0])],[Re[et-1],_t(Re[et-2],Re[et-1])]]),qt=gt=>gt.reduce((Et,[Zt,$t])=>Et+dn(Vt(Zt,$t)),0),en=qt(tt),it=qt(jt),Wt=en/(en+it||1);return{kind:"open",ok:!!$e&&Wt>=Ft.need&&R.t>.15,cover:$e?Wt:.2,why:$e?"":"контур",F:ge,pts:$e&&$e.pts,real:$e&&$e.real,draw:[...tt,...jt]}}function Q(R,T,B,Y){const Z=t.pose(R.id),ge=Rn(Z,R.at),me=Rn(Z,T);let ue=n.stroke;if(ue&&ue.id!==R.id&&n.firing&&t.has(ue.id)){if(ue.ok||ue.faces.reduce((et,_t)=>et+_t.len,0)>.1)return ue.seen=n.t,ue.prog;n.stroke=ue=null}ue&&(ue.id!==R.id||!n.firing&&n.t-ue.seen>Ft.grace)&&(Ce(),ue=null),ue||(ue=n.stroke={id:R.id,p0:ge,p1:ge,d:Jt(Gi(Z.q),B),right:Jt(Gi(Z.q),Hn(Pn(B,Math.abs(B[1])>.98?[1,0,0]:[0,1,0]))),t:0,cover:0,prog:0,path:[ge],ns:[],faces:[],ok:!1});let Te=null;if(R.n){const et=Jt(Gi(Z.q),R.n),_t=yt(et,ge);Te=ue.faces.find(tt=>yt(tt.n,et)>.999&&Math.abs(tt.w-_t)<.01),Te||(Te={n:et,w:_t,len:0,pts:[]},ue.faces.push(Te)),ue.ns.some(tt=>yt(tt,et)>.999)||ue.ns.push(et)}ue.t+=Y,ue.seen=n.t;const Ae=Vt(ge,ue.p1),He=dn(Ae),$e=ue.p1;if(He>1e-5&&(ue.p1=zi(ue.p1,Li(Ae,Math.min(1,Ft.sweep*Y/He)))),Te){Te.len+=dn(Vt(ue.p1,$e))+1e-6;const et=zi(ue.p1,Li(Te.n,Te.w-yt(Te.n,ue.p1))),_t=Te.pts[Te.pts.length-1];(!_t||dn(Vt(et,_t))>.012)&&(Te.pts.push(et),Te.pts.length>400&&Te.pts.shift())}dn(Vt(ue.p1,ue.path[ue.path.length-1]))>.012&&ue.path.length<400&&(ue.path.push(ue.p1),ue.plan=null),ue.d=Hn(Vt(Li(zi(ue.p0,ue.p1),.5),me));const Re=ue.plan&&ue.path.length>2&&ue.t>.4?ue.plan:ue.plan=$(ue);return ue.ok=Re.ok,ue.cover=Re.cover,ue.why=Re.why,ue.kind=Re.kind,ue.prog=Math.min(1,Re.cover/Ft.need,ue.t/.15),ue.path.length<=2&&(ue.plan=null),s.has("autocut")&&ue.ok&&ue.cover>.9&&Ce(),ue.prog}function Ce(){const R=n.stroke;if(n.stroke=null,!R||!t.has(R.id))return;const T=$(R),B=T.pts?T.pts.length:2,Y=oi(f(R.id)).length,Z={line:"рез прямой",open:"рез ломаной",loop:"вырез",bad:"рез"}[T.kind]||"рез";if(!T.ok){T.why&&v(R.id,T.why),i("cut_short",{id:R.id,cover:+T.cover.toFixed(2),how:T.kind,why:T.why||""}),L(Z,R.id,{pts:B,cells:Y,out:"мало"+(T.why?" ("+T.why+")":"")});return}const ge=T.kind==="line"?_e(R.id,T.n,T.w,T.lim):ze(R.id,T.F,T.pts,T.real,T.kind);L(Z,R.id,{pts:B,cells:Y,out:ge?ge.length+" куск.":"отказ «"+(n.refused&&n.refused.t===n.t&&n.refused.why||"?")+"»"})}function te(){const R=n.stroke;if(!R||!t.has(R.id)||s.has("nopreview"))return null;const T=$(R);return{id:R.id,ok:T.ok,kind:T.kind,n:T.n,w:T.w,plan:T.draw,F:T.F,pts:T.pts}}function be(){n.stroke&&(!t.has(n.stroke.id)||!n.firing&&n.t-n.stroke.seen>.05)&&Ce(),n.weld&&n.t-n.weld.seen>Ft.grace&&(n.weld=null)}const _e=(R,T,B,Y=null)=>A(R,"split",()=>ie(R,T,B,Y),()=>null),Le=(R,T,B,Y)=>{const Z=Bo(R,Hn(T),B,Y.e);return!!Z&&Z[1]>Y.a&&Z[0]<Y.b};function Oe(R,T,B,Y){const Z=Hn(T),ge=Ft.kerf/2,me=[],ue=[],Te=[];for(const Re of f(R).cells){if(!Le(Re,Z,B,Y)){Te.push([Re,yt(Z,Ui(Re).center)-B<=0?0:1]);continue}const et=Ns(Re,Z,B-ge,1),_t=Ns(Re,Z,B+ge,-1);et&&me.push([et,0]),_t&&ue.push([_t,1])}if(!me.length||!ue.length)return v(R,"мелко");const Ae=[...me,...ue,...Te],He=new Map(Ae),$e=Go(Ae.map(Re=>Re[0])).map(Re=>({poly:is(Re),side:Re.filter(et=>He.get(et)).length*2>Re.length?1:0}));return!s.has("nomin")&&$e.some(Re=>Ui(Re.poly).volume<Ft.minVol)?v(R,"мелко"):mt(R,$e,$e.length>1?Re=>yt(Z,Re)-B<=0?0:1:null)}function ie(R,T,B,Y){if(!u(R))return null;if(Y&&f(R).cells)return Oe(R,T,B,Y);const Z=Kv(f(R),T,B,Ft.kerf);if(!Z)return v(R,"мелко");if(!s.has("nomin"))for(const ue of Z){const Te=od(ue,Hn(T));if(Ui(ue).volume<Ft.minVol||Te[1]-Te[0]<Ft.minSpan)return v(R,"мелко")}const ge=Hn(T),me=Z.flatMap((ue,Te)=>(ue.cells?Go(ue.cells).map(is):[ue]).map(Ae=>({poly:Ae,side:Te})));return mt(R,me,ue=>yt(ge,ue)-B<=0?0:1)}const ze=(R,T,B,Y,Z)=>A(R,"contour",()=>Fe(R,T,B,Y,Z),()=>null);function Fe(R,T,B,Y,Z){if(!u(R))return null;const ge=g_(B,Y);if(!ge)return v(R,"контур");const me=oi(f(R)),ue=x_(me,T,ge,Ft.kerf);if(!ue.inside.length||!ue.outside.length)return v(R,"мелко");const Te=[...Go(ue.outside).map(Re=>({poly:is(Re),side:0})),...Go(ue.inside).map(Re=>({poly:is(Re),side:1}))],Ae=Te.filter(Re=>Ui(Re.poly).volume<Ft.minVol),He=Te.filter(Re=>!Ae.includes(Re));if(He.length<2||!He.some(Re=>Re.side)||!He.some(Re=>!Re.side))return v(R,"мелко");const $e=mt(R,He,null,Z);if($e&&Z==="loop")for(let Re=0;Re<$e.length;Re++)He[Re].side&&!g($e[Re]).length&&t.velocity($e[Re],Li(Jt(t.pose($e[Re]).q,T.n),.9));return $e}const Xe=()=>[...n.pieces.values()].reduce((R,T)=>R+oi(T.poly).length,0),Ge=R=>1+(oi(R).length-1)*(s.has("cellcost")?1:Ft.cellCost),je=()=>[...n.pieces.values()].reduce((R,T)=>R+Ge(T.poly),0);function mt(R,T,B,Y="line"){const Z=n.pieces.get(R),ge=Z?Ge(Z.poly):0,me=T.reduce((it,Wt)=>it+Ge(Wt.poly),0)-ge;if(!s.has("nocutcap")&&T.some(it=>oi(it.poly).length>Ft.cellsMax))return v(R,"сложно");if(!s.has("nocap")){for(;je()+me>r+1e-9&&at(R););if(je()+me>r+1e-9)return v(R,"много кусков")}if(n.carry&&n.carry.has(R))return v(R,"в руках");const ue=T.map(it=>Ui(it.poly)),Te=ue.reduce((it,Wt)=>it+Wt.volume,0),Ae=t.pose(R),He=t.mass(R)||1,$e=n.partSm.get(R)??.3,Re=n.partKind.get(R),et=Z||{root:R,mat:(e.parts.find(it=>it.id===R)||{}).mat||"steel",prefab:(e.parts.find(it=>it.id===R)||{}).prefab||""},_t=g(R).map(it=>({j:it,l:Rn(Ae,_(it)),at:_(it)}));for(const{j:it}of _t)t.unjoint(it.id);t.remove(R),Z?n.pieces.delete(R):n.split.push(R),n.partKind.delete(R),n.partSm.delete(R),h.delete(R);for(const it of n.pieces.values())it.mate&&it.mate.id===R&&(it.mate=null);const tt=T.map((it,Wt)=>{const gt=ue[Wt].center,Et=`${et.root}#${++n.splitN}`,Zt=dc(it.poly,gt),$t=fn(Ae,gt),hn=ue[Wt].volume/Te,Jn={id:Et,root:et.root,prefab:et.prefab,mat:et.mat,kind:Re,poly:Zt,born:n.t,mass:He*hn,sm:Math.max(.05,$e*hn),mate:null};return Ye(Jn,$t,Ae.q),n.pieces.set(Et,Jn),{id:Et,p:$t,c:gt,side:it.side,poly:it.poly}}),jt=tt.find(it=>it.side===0),qt=tt.find(it=>it.side===1);if(jt&&qt)for(const[it,Wt]of[[jt,qt],[qt,jt]])n.pieces.get(it.id).mate={id:Wt.id,p:Vt(it.c,Wt.c),q:[0,0,0,1]};const en=it=>{const Wt=B?tt.filter(Et=>Et.side===B(it)):tt,gt=Et=>zf(it,Et.poly);return Wt.reduce((Et,Zt)=>gt(Zt)<gt(Et)?Zt:Et,Wt[0]||tt[0])};for(const{j:it,l:Wt,at:gt}of _t){if(s.has("noreassign")){n.joints.delete(it.id),n.beads.delete(it.id);continue}const Et=en(Wt),Zt={...it,a:it.a===R?Et.id:it.a,b:it.b===R?Et.id:it.b,at:gt};Zt.la=Rn(t.pose(Zt.a),gt),n.joints.set(it.id,Zt),t.joint(it.id,Zt.a,Zt.b,gt,m(Zt)!=="seam");const $t=n.beads.get(it.id);$t&&$t.a===R&&($t.pts=$t.pts.map(hn=>Rn(t.pose(Et.id),fn(Ae,hn))),$t.a=Et.id)}for(const it of tt)g(it.id).length||c(it.id),t.velocity(it.id,Ae.v);return a(R,en,Ae,tt.map(it=>it.id)),i("split",{id:R,into:tt.map(it=>it.id),how:Y,pieces:n.pieces.size,cells:Xe(),load:+je().toFixed(1)}),tt.map(it=>it.id)}function Ye(R,T,B){t.addPart({id:R.id,shape:"hull",poly:R.poly,h:Jv(R.poly),p:T,q:B,mass:R.mass},{}),t.release(R.id),n.partKind.set(R.id,R.kind),n.partSm.set(R.id,R.sm)}function xt(R,T,B,Y,Z){let ge=0;for(const me of T){for(;je()+1>r&&at(""););if(je()+1>r)break;const ue=Ui(me),Te=ue.center,Ae=`${Z}#${++n.splitN}`,He={id:Ae,root:Z,prefab:R,mat:"glass",kind:"shard",poly:dc(me,Te),born:n.t,mass:.06,sm:.05,mate:null};Ye(He,fn(B,Te),B.q),n.pieces.set(Ae,He);const $e=Jt(B.q,Te),Re=dn($e)||1;t.velocity(Ae,[0,1,2].map(et=>Y[et]*.25+$e[et]/Re*.7+(et===1?.5:0))),ge++}return ge}const ht=(R,T)=>(t.has(R)||s.has("keepgone"))&&R!==n.held&&!g(R).length&&n.t-n.pieces.get(R).born>=T&&t.pose(R).sleep&&t.restsOnStatic(R);function at(R,T=0){for(const B of[...n.pieces.values()].sort((Y,Z)=>Y.born-Z.born))if(B.id!==R&&ht(B.id,T))return St(B.id),!0;return!1}function St(R){const T=n.pieces.get(R),B=t.pose(R);t.freeze(R),n.pieces.delete(R),n.partKind.delete(R),n.partSm.delete(R);for(const Y of n.pieces.values())Y.mate&&Y.mate.id===R&&(Y.mate=null);n.merged.push({id:R,root:T.root,mat:T.mat,poly:T.poly,p:B.p,q:B.q,prefab:T.prefab,kind:T.kind,mass:T.mass,sm:T.sm}),l(R,B),i("merged",{id:R,pieces:n.pieces.size,merged:n.merged.length})}function vt(R){const T=n.merged.findIndex(Z=>Z.id===R);if(T<0||s.has("nothaw"))return!1;for(;je()+Ge(n.merged[T].poly)>r&&at(R););const B=n.merged.splice(T,1)[0];t.thaw(R);const Y={id:R,root:B.root,prefab:B.prefab||"",mat:B.mat,kind:B.kind||"crate",poly:B.poly,born:n.t,mass:B.mass||Math.max(.1,Ui(B.poly).volume*300),sm:B.sm??.3,mate:null};return Ye(Y,B.p,B.q),n.pieces.set(R,Y),i("thawed",{id:R}),!0}let Nt=0;function Tt(){if(!(n.t<Nt)){if(Nt=n.t+1,!s.has("keepgone"))for(const R of[...n.pieces.keys()])t.has(R)||I(R);je()>r*.75&&at("",Ft.calm)}}function nn(R,T,B,Y,Z){if(R.cells||B.cells){let ue={gap:9,at:Z};for(const Te of oi(R))for(const Ae of oi(B)){const He=nn(Te,T,Ae,Y,Z);(He.gap<ue.gap-1e-4||He.gap<Ft.weldGap&&dn(Vt(He.at,Z))<dn(Vt(ue.at,Z)))&&(ue=He)}return ue}let ge=Z,me=Z;for(let ue=0;ue<24;ue++){me=fn(Y,fc(B,Rn(Y,ge)));const Te=fn(T,fc(R,Rn(T,me))),Ae=dn(Vt(Te,ge));if(ge=Te,ue&&Ae<1e-5)break}return{gap:dn(Vt(ge,me)),at:Li(zi(ge,me),.5)}}const We=[0,0,0,1],Ke=new Map,ut=R=>(Ke.has(R.id)||Ke.set(R.id,{poly:rd([(R.x1-R.x0)/2,(R.y1-R.y0)/2,(R.z1-R.z0)/2]),s:{p:[(R.x0+R.x1)/2,(R.y0+R.y1)/2,(R.z0+R.z1)/2],q:We}}),Ke.get(R.id)),dt=R=>R.kind!=="glass"&&R.kind!=="door"&&R.kind!=="note",se=R=>R[1]<.06&&e.hatches.some(T=>R[0]>T.x0-.05&&R[0]<T.x1+.05&&R[2]>T.z0-.05&&R[2]<T.z1+.05),Ot=(R,T)=>s.has("weldall")?"":R.kind==="glass"?"окно":R.kind==="door"?"дверь":R.kind==="floor"&&se(T)?"люк":"",pt=(R,T,B)=>R.x0>T.x1+B||T.x0>R.x1+B||R.y0>T.y1+B||T.y0>R.y1+B||R.z0>T.z1+B||T.z0>R.z1+B;function lt(R,T){const B=[],Y=f(R),Z=t.pose(R),ge=t.aabb(R),me=Ft.weldGap,ue=(Te,Ae,He,$e=null)=>{const Re=nn(Y,Z,Ae,He,T);Re.gap<=me&&B.push({with:Te,at:Re.at,gap:Re.gap,d:dn(Vt(Re.at,T)),box:$e,no:$e?Ot($e,Re.at):""})};for(const Te of t.bodies())Te!==R&&!pt(ge,t.aabb(Te),me)&&ue(Te,f(Te),t.pose(Te));for(const Te of e.statics)if(Te.kind!=="note"&&!(Te.kind==="glass"&&(n.windows.get(Te.id)||{}).broken)&&!pt(ge,Te,me)){const Ae=ut(Te);ue("world",Ae.poly,Ae.s,Te)}for(const Te of n.merged)pt(ge,qe(Te),me)||ue("world",Te.poly,Te);return B.sort((Te,Ae)=>Te.d-Ae.d)}const qe=R=>{if(!R.bb){const T={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const B of R.poly.faces)for(const Y of B.v){const Z=fn(R,Y);T.x0=Math.min(T.x0,Z[0]),T.x1=Math.max(T.x1,Z[0]),T.y0=Math.min(T.y0,Z[1]),T.y1=Math.max(T.y1,Z[1]),T.z0=Math.min(T.z0,Z[2]),T.z1=Math.max(T.z1,Z[2])}R.bb=T}return R.bb},Rt=R=>d&&t.has(R)&&n.partKind.get(R)!=="shard"&&(!s.has("weldkind")||mc.has(n.partKind.get(R))),H=(R,T)=>[R,T].sort().join("|"),J=(R,T,B)=>[...n.joints.values()].find(Y=>H(Y.a,Y.b)===H(R,T)&&(T!=="world"||Math.min(...M(Y).concat([_(Y)]).map(Z=>dn(Vt(Z,B))))<.15))||null,k=R=>A(R&&R.id||n.held||"","weld",()=>P(R),T=>({why:T}));function P(R){if(s.has("weldnone"))return{why:"не варится"};if(n.held&&!n.drag&&d&&t.has(n.held)){const Te=t.pose(n.held).p,Ae=n.ray,He=Ae?Math.max(0,yt(Vt(Te,Ae.o),Ae.d)):0,$e=Ae?zi(Ae.o,Li(Ae.d,He)):Te,Re=qt=>Ae?dn(Vt(qt.at,zi(Ae.o,Li(Ae.d,Math.max(0,yt(Vt(qt.at,Ae.o),Ae.d)))))):qt.d,et=lt(n.held,$e).filter(qt=>!n.carry.has(qt.with)).sort((qt,en)=>Re(qt)-Re(en)),_t=et.filter(qt=>!qt.no);if(!et.length)return{why:"прижми"};if(!_t.length)return{why:et[0].no};const tt=_t[0],jt=q(n.held,!1);return jt.ok?{id:n.held,with:tt.with,at:tt.at,box:tt.box,why:""}:{why:"упирается",into:jt.into}}if(!R)return{why:""};if((R.kind==="bolt"||R.kind==="plate")&&R.box&&!R.seated&&(R={...R,kind:"static"}),R.kind==="bolt"||R.kind==="cable"||R.kind==="plate"&&!R.seated)return{why:"не тот режим"};if(R.kind==="hatch")return{why:"люк"};if(!d||R.kind==="note"||R.kind==="plate")return{why:"не варится"};let T=R.kind==="part"?R.id:null,B=null;if(R.kind==="static"){if(R.box&&!dt(R.box))return{why:R.box.kind==="glass"?"окно":R.box.kind==="door"?"дверь":"не варится"};for(const Te of t.bodies()){const Ae=t.aabb(Te);if(pt(Ae,{x0:R.at[0],x1:R.at[0],y0:R.at[1],y1:R.at[1],z0:R.at[2],z1:R.at[2]},Ft.wallReach))continue;const He=lt(Te,R.at).filter($e=>$e.with==="world"&&$e.d<Ft.wallReach);He.length&&(!B||He[0].d<B[0].d)&&(B=He,T=Te)}if(!T)return{why:"нет касания"}}else B=lt(T,R.at);if(!Rt(T))return{why:"не варится"};if(s.has("weldthin")&&(B=B.filter(Te=>Te.d<.04)),!B.length)return{why:"нет касания"};const Y=B.filter(Te=>Te.d<=(Te.with==="world"?Ft.wallReach:Ft.weldReach)),Z=Y.filter(Te=>!Te.no);if(!Z.length&&(Y.length||B.length&&B.every(Te=>Te.no)))return{why:(Y[0]||B[0]).no};if(B=B.filter(Te=>!Te.no),!Z.length)return{why:B.length&&B.some(Te=>Te.with!=="world")||B.length&&B[0].d<.6?"далеко от стыка":"нет касания"};const ge=Z.filter(Te=>!J(T,Te.with,Te.at)),me=ge.find(Te=>Te.with!=="world"&&Rt(Te.with))||ge[0];if(!me){const Te=J(T,Z[0].with,Z[0].at);return{id:T,with:Z[0].with,done:!0,why:m(Te)==="seam"?"сварено":"держится"}}const ue=q(T,!1);return ue.ok?{id:T,with:me.with,at:me.at,box:me.box,why:""}:{why:"упирается",into:ue.into}}function q(R,T){if(s.has("weldthrough")||!t.bodyOverlaps||!t.has(R))return{ok:!0};const B=t.pose(R),Y=n.carry&&n.carry.has(R)?[...n.carry]:[R],Z=$e=>!Y.includes($e),ge=$e=>t.bodyOverlaps(R,$e,B.q,Z).filter(Re=>Re.depth>Ft.weldGap).sort((Re,et)=>et.depth-Re.depth);let me=B.p.slice(),ue=ge(me);if(!ue.length)return{ok:!0};const Te=ue[0].id;for(let $e=0;$e<8&&ue.length;$e++)me=me.map((Re,et)=>Re+ue[0].n[et]*(ue[0].depth-Ft.weldGap*.5)),ue=ge(me);const Ae=Vt(me,B.p),He=t.overlaps?t.overlaps(R,me,B.q,()=>!0).filter($e=>$e.depth>Ft.weldGap):[];if(ue.length||He.length||dn(Ae)>Ft.pushMax)return{ok:!1,into:Te};if(T)for(const $e of Y){const Re=t.pose($e);Re&&t.setPose($e,zi(Re.p,Ae),Re.q,!1)}return{ok:!0,shift:Ae}}function Me(R,T){const B=k(R);if(B.why)return B;const Y=H(B.id,B.with);let Z=n.weld;(!Z||Z.key!==Y||n.t-Z.seen>Ft.grace)&&(Z=n.weld={key:Y,a:B.id,b:B.with,prog:0,path:[]}),Z.seen=n.t,Z.prog+=T/Ft.weld,Z.at=B.at;const ge=t.pose(Z.a),me=Rn(ge,R&&R.kind==="part"&&R.id===Z.a?R.at:B.at);if((!Z.path.length||dn(Vt(me,Z.path[Z.path.length-1]))>.012)&&Z.path.length<32&&Z.path.push(me),Z.prog<1)return{prog:Z.prog,with:B.with};n.weld=null;const ue=q(Z.a,!0);if(!ue.ok)return{why:"упирается",into:ue.into};ue.shift&&(Z.at=zi(Z.at,ue.shift)),o(Z.a,Z.b);const Te=`weld:${++n.weldN}`,Ae=t.pose(Z.a),He={id:Te,prefab:"",a:Z.a,b:Z.b,at:Z.at,la:Rn(Ae,Z.at),strength:.9,kind:"seam"};return n.joints.set(Te,He),n.beads.set(Te,{a:Z.a,pts:Z.path}),s.has("weldfake")||t.joint(Te,He.a,He.b,He.at,!1),i("weld",{id:Te,a:He.a,b:He.b}),L("сварка",He.a,{pts:Z.path.length,out:"шов с "+(He.b==="world"?"миром":He.b)}),{prog:1,with:B.with,id:Te}}function he(R){const T=new Set([R]),B=[R],Y={ids:[],mass:0,world:0,bolts:0,seams:0,piece:!1,js:new Set};for(;B.length;){const Z=B.pop();Y.ids.push(Z),Y.mass+=t.mass(Z)||0,Y.piece=Y.piece||n.pieces.has(Z);for(const ge of g(Z)){Y.js.add(ge);for(const me of[ge.a,ge.b])me!=="world"&&!T.has(me)&&(T.add(me),B.push(me))}}for(const Z of Y.js)Z.b==="world"&&Y.world++,m(Z)==="seam"?Y.seams++:Y.bolts++;return Y}function Pe(R){const T=n.pieces.get(R),B=T&&T.mate;if(!B||!t.has(B.id)||g(R).length)return null;const Y=t.pose(B.id),Z=t.pose(R),ge=fn(Y,B.p),me=wi(Y.q,B.q);return dn(Vt(ge,Z.p))>Ft.snap||Math.min(...T.poly.faces.flatMap(Te=>Te.v.map(Ae=>fn({p:ge,q:me},Ae)[1])))<-.03?null:{p:ge,q:me}}const Ne=()=>({split:n.split.slice(),splitN:n.splitN,weldN:n.weldN,pieces:[...n.pieces.values()].map(R=>({id:R.id,root:R.root,prefab:R.prefab,mat:R.mat,kind:R.kind,mass:xi(R.mass),sm:xi(R.sm),mate:R.mate,poly:gc(R.poly)})),merged:n.merged.map(R=>({id:R.id,root:R.root,mat:R.mat,prefab:R.prefab,kind:R.kind,mass:xi(R.mass||0),sm:xi(R.sm||.3),p:R.p.map(xi),q:R.q.map(xi),poly:gc(R.poly)})),joints:[...n.joints.values()].filter(R=>R.id.startsWith("weld:")||R.id.startsWith("mount:")||n.pieces.has(R.a)||n.pieces.has(R.b)).map(R=>({id:R.id,prefab:R.prefab,a:R.a,b:R.b,la:R.la.map(xi),strength:R.strength,kind:R.kind})),beads:[...n.beads].map(([R,T])=>[R,T.a,T.pts.map(B=>B.map(xi))])});function Se(R){if(R){for(const T of R.joints)n.joints.has(T.id)&&(t.unjoint(T.id),n.joints.delete(T.id));for(const T of R.split){for(const B of g(T))t.unjoint(B.id),n.joints.delete(B.id);t.has(T)&&t.remove(T),n.partKind.delete(T),n.partSm.delete(T)}n.split=R.split.slice(),n.splitN=R.splitN,n.weldN=R.weldN;for(const T of R.pieces){const B={...T,poly:xc(T.poly),born:0};Ye(B,[0,5,0],[0,0,0,1]),n.pieces.set(B.id,B)}for(const T of R.merged){const B={...T,poly:xc(T.poly)};t.addFrozen(B),n.merged.push(B)}}}function ke(R){if(R){for(const T of R.joints){if(!t.has(T.a)||T.b!=="world"&&!t.has(T.b))continue;const B=fn(t.pose(T.a),T.la);n.joints.set(T.id,{...T,at:B}),t.joint(T.id,T.a,T.b,B,m(T)!=="seam")}for(const[T,B,Y]of R.beads)n.joints.has(T)&&n.beads.set(T,{a:B,pts:Y})}}return{can:d,cap:r,load:je,costOf:Ge,forget:I,note:L,polyOf:f,pieceOf:p,canSplit:u,canWeld:Rt,worldAt:_,jointsOf:g,jointKind:m,spots:M,nearJoint:C,stroke:Q,finish:Ce,preview:te,plan:$,addShards:xt,refreshStatics:()=>Ke.clear(),idle:be,splitPart:_e,cutContour:ze,cellCount:Xe,holeAt:(R,T,B,Y)=>ze(R,ra(T,B),Y,Y.map(()=>!0),"loop"),merge:St,mergeOldest:at,thaw:vt,calm:Tt,weld:Me,weldInfo:k,assembly:he,snapPose:Pe,snapshot:Ne,restoreBodies:Se,restoreJoints:ke}}const y_=[.105,.15,.006],M_=.005,w_={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]};function fd(n,e=[0,1,0]){const t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2];let i=[e[0]-n[0]*t,e[1]-n[1]*t,e[2]-n[2]*t];const s=Math.hypot(...i)||1;i=i.map(o=>o/s);const a=[[i[1]*n[2]-i[2]*n[1],i[2]*n[0]-i[0]*n[2],i[0]*n[1]-i[1]*n[0]],i,n],l=a[0][0]+a[1][1]+a[2][2];let c;if(l>0){const o=Math.sqrt(l+1)*2;c=[(a[1][2]-a[2][1])/o,(a[2][0]-a[0][2])/o,(a[0][1]-a[1][0])/o,o/4]}else if(a[0][0]>a[1][1]&&a[0][0]>a[2][2]){const o=Math.sqrt(1+a[0][0]-a[1][1]-a[2][2])*2;c=[o/4,(a[1][0]+a[0][1])/o,(a[2][0]+a[0][2])/o,(a[1][2]-a[2][1])/o]}else if(a[1][1]>a[2][2]){const o=Math.sqrt(1+a[1][1]-a[0][0]-a[2][2])*2;c=[(a[1][0]+a[0][1])/o,o/4,(a[2][1]+a[1][2])/o,(a[2][0]-a[0][2])/o]}else{const o=Math.sqrt(1+a[2][2]-a[0][0]-a[1][1])*2;c=[(a[2][0]+a[0][2])/o,(a[2][1]+a[1][2])/o,o/4,(a[0][1]-a[1][0])/o]}return c}function S_({S:n,C:e,phys:t,ev:i,mut:s}){n.notes=new Map,n.noteHeld=null;for(const d of e.statics)if(d.kind==="note"){const h=w_[Ps[e.prefabOf[d.prefab].wall]],f=[(d.x0+d.x1)/2,(d.y0+d.y1)/2,(d.z0+d.z1)/2];n.notes.set(d.prefab,{id:d.prefab,on:"world",p:[f[0]+h[0]*.009,f[1],f[2]+h[2]*.009],q:fd(h)})}function r(d){const h=n.notes.get(d);if(!h||n.noteHeld===d)return null;if(h.on==="world")return{p:h.p,q:h.q};const f=t.pose(h.on);return f?{p:fn(f,h.p),q:wi(f.q,h.q)}:null}function a(d){return!n.notes.has(d)||n.noteHeld?!1:(n.noteHeld=d,i("note_take",{id:d}),!0)}function l(d,h){const f=n.noteHeld;if(!f||!d||!d.at||!d.n||s.has("noteloose"))return!1;const p=Math.abs(d.n[1])>.8?[h[0],0,h[2]]:[0,1,0],u=[0,1,2].map(M=>d.at[M]+d.n[M]*M_),_=fd(d.n,p),g=d.kind==="part"?d.id:null,m=g&&t.pose(g);return n.notes.set(f,m?{id:f,on:g,p:Rn(m,u),q:wi(Gi(m.q),_)}:{id:f,on:"world",p:u,q:_}),n.noteHeld=null,i("note_stick",{id:f,on:g||d.kind+":"+d.id}),!0}function c(d,h,f){for(const p of n.notes.values())if(p.on===d){const u=fn(f,p.p),_=wi(f.q,p.q),g=h(p.p),m=t.pose(g.id);Object.assign(p,{on:g.id,p:Rn(m,u),q:wi(Gi(m.q),_)})}}function o(d,h){for(const f of n.notes.values())f.on===d&&Object.assign(f,{on:"world",p:fn(h,f.p),q:wi(h.q,f.q)})}return{pose:r,take:a,stick:l,split:c,toFixed:o,ids:()=>[...n.notes.keys()],snapshot:()=>[...n.notes.values()].map(d=>({id:d.id,on:d.on,p:d.p.slice(),q:d.q.slice()})),restore(d){for(const h of d||[])n.notes.set(h.id,{...h})}}}const Ho={cut:.6,weld:1.2};function E_({S:n,C:e,ev:t,mut:i,nicheOfPanel:s}){Object.assign(n,{cableBreaks:new Map,cableLinks:[]});for(const v of e.cables)v.broken&&n.cableBreaks.set(v.id,[v.broken.slice()]);const r=()=>{n.cablesCut=new Set([...n.cableBreaks].filter(([,v])=>v.length).map(([v])=>v)),n.cableCutAt=Object.fromEntries([...n.cableBreaks].filter(([,v])=>v.length).map(([v,S])=>[v,S[S.length-1]]))};r();const a=Object.entries(e.nodes).filter(([,v])=>v.kind==="breaker").map(([v])=>v),l=new Map;for(const[v,S]of e.edges)l.set(v,[...l.get(v)||[],S]),l.set(S,[...l.get(S)||[],v]);const c=new Map,o=a.map(v=>(c.set(v,0),v));for(;o.length;){const v=o.shift();for(const S of l.get(v)||[])c.has(S)||(c.set(S,c.get(v)+1),o.push(S))}const d=v=>(l.get(v)||[]).filter(S=>(c.get(S)??99)<(c.get(v)??99)),h=v=>(l.get(v)||[]).filter(S=>(c.get(S)??-1)>(c.get(v)??99)),f=v=>n.cablesCut.has(v);function p(){const v=new Map,S=(A,L)=>{v.set(A,[...v.get(A)||[],L]),v.set(L,[...v.get(L)||[],A])};for(const[A,L]of e.edges)f(A)||f(L)||S(A,L);if(!i.has("cableweldfake"))for(const A of n.cableLinks)for(const L of d(A.from))for(const I of h(A.to))S(L,I);const E=new Set,b=[...n.breakers].filter(([,A])=>A).map(([A])=>A);for(;b.length;){const A=b.shift();if(!E.has(A)){E.add(A);for(const L of v.get(A)||[])!E.has(L)&&!n.breakers.has(L)&&b.push(L)}}return E}function u(v){const S=s(v),E=[];if(!S)return E;const b=A=>A[0]>S.x0-1e-6&&A[0]<S.x1+1e-6&&A[2]>S.z0-1e-6&&A[2]<S.z1+1e-6;for(const A of e.cables){const L=(n.cableBreaks.get(A.id)||[]).find(b);if(L){E.push({id:A.id,at:L,brk:!0,cut:!0});continue}for(let I=1;I<A.pts.length;I++){const F=A.pts[I-1],D=A.pts[I];if(Math.max(F[0],D[0])<S.x0||Math.min(F[0],D[0])>S.x1||Math.max(F[2],D[2])<S.z0||Math.min(F[2],D[2])>S.z1)continue;const K=Math.max(S.x0+.05,Math.min(S.x1-.05,(S.x0+S.x1)/2)),U=Math.max(S.z0+.05,Math.min(S.z1-.05,(S.z0+S.z1)/2));E.push({id:A.id,at:[F[0]===D[0]?F[0]:K,F[1],F[2]===D[2]?F[2]:U],brk:!1,cut:f(A.id)});break}}return E}function _(v,S){if((n.cableBreaks.get(v.id)||[]).some(L=>Math.hypot(L[0]-v.at[0],L[2]-v.at[2])<.1))return 1;const E="cable:"+v.id+":"+v.panel,b=(n.cutProg.get(E)||0)+S;if(n.cutProg.set(E,b),b<Ho.cut)return b/Ho.cut;n.cutProg.delete(E);const A=n.cableBreaks.get(v.id)||[];return A.push(v.at.slice()),n.cableBreaks.set(v.id,A),r(),t("cable_cut",{id:v.id,under:v.panel}),1}function g(v,S){if(!v||v.kind!=="cable")return null;const E=u(v.panel),b=E.find(A=>A.id===v.id);if(!b)return{why:"не здесь"};if(b.brk){const A=s(v.panel),L=D=>D[0]>A.x0-1e-6&&D[0]<A.x1+1e-6&&D[2]>A.z0-1e-6&&D[2]<A.z1+1e-6,I=(n.cableBreaks.get(v.id)||[]).some(D=>!L(D)),F=E.find(D=>D.id!==v.id&&D.brk&&d(D.id).some(S));return I&&F&&!n.cableLinks.some(D=>D.from===F.id&&D.to===v.id)?{verb:"link",from:F.id,to:v.id,with:F.id}:{verb:"join"}}return{why:b.cut?"не здесь":"цел"}}function m(v,S,E){const b=g(v,E);if(!b||b.why)return{why:b?b.why:"не здесь"};const A="cweld:"+v.id+":"+v.panel,L=(n.cutProg.get(A)||0)+S;if(n.cutProg.set(A,L),L<Ho.weld)return{prog:L/Ho.weld,verb:b.verb};n.cutProg.delete(A);const I=s(v.panel),F=D=>D[0]>I.x0-1e-6&&D[0]<I.x1+1e-6&&D[2]>I.z0-1e-6&&D[2]<I.z1+1e-6;if(b.verb==="join")i.has("cableweldfake")||(n.cableBreaks.set(v.id,(n.cableBreaks.get(v.id)||[]).filter(D=>!F(D))),r()),t("cable_weld",{id:v.id,how:"join",under:v.panel});else{const D=(n.cableBreaks.get(b.from)||[]).find(F),K=(n.cableBreaks.get(b.to)||[]).find(F);n.cableLinks.push({from:b.from,to:b.to,a:D,b:K}),t("cable_weld",{id:b.to,from:b.from,how:"link",under:v.panel})}return{prog:1,verb:b.verb}}const M=()=>({breaks:[...n.cableBreaks],links:n.cableLinks.map(v=>({...v}))});function C(v){v&&(n.cableBreaks=new Map(v.breaks.map(([S,E])=>[S,E.map(b=>b.slice())])),n.cableLinks=v.links.map(S=>({...S})),r())}return{powered:p,exposed:u,cutAt:_,weld:m,info:g,snapshot:M,restore:C,feedOf:d,loadOf:h}}const Or={crateL:1.9,pallet:1.7,crate:.65,tank:.25,leg:.1,top:.6,leaf:.3,plate:.15,debris:.1,plank:.45,sheet:.4,side:.45,door:1.5,monitor:.35,pad:.1,tube:.2,tray:.2,jbox:.25,shard:.05},Ht={wheel:6,reach:2.3,cutRange:2.6,blast:14,cover:.15,pull:40,eject:.45,legKick:1.6,pullMin:3,hatchBurn:.7,light:.3,push:2.4,cableCut:.6,doorTime:.6,cabTime:.45,cabAngle:1.85,body:80,seam:320,arm:.5,impact:5,life:.05,strain:.75,lift:18,drag:1.5,dragForce:700,dragFar:2.4,aimCone:.026},T_={safe:2.6,perM:22,stun:.35,stunMax:2.5,regen:12,wait:5},A_=.05,hd=Math.PI/2,or=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),pd=n=>[0,Math.sin(n/2),0,Math.cos(n/2)];function md(n,e,t,i,s){const r=[-i[0],-i[1],-i[2],i[3]],a=Jt(r,[n[0]-t[0],n[1]-t[1],n[2]-t[2]]),l=Jt(r,e);let c=0,o=1e9;for(let d=0;d<3;d++){if(Math.abs(l[d])<1e-9){if(a[d]<-s[d]||a[d]>s[d])return null;continue}let h=(-s[d]-a[d])/l[d],f=(s[d]-a[d])/l[d];if(h>f&&([h,f]=[f,h]),c=Math.max(c,h),o=Math.min(o,f),c>o)return null}return c>1e-4?c:null}function gd(n,e){const t=[],i=(d,h,f,p,u,_)=>{h-d>1e-4&&p-f>1e-4&&_-u>1e-4&&t.push({...n,x0:d,x1:h,y0:f,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}const dl=(n,e,t,i)=>{const s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=s[0]*e[0]+s[1]*e[1]+s[2]*e[2],a=s[0]**2+s[1]**2+s[2]**2-i*i;if(a>0&&r>0)return null;const l=r*r-a;if(l<0)return null;const c=-r-Math.sqrt(l);return c>0?c:.001};function R_(n,e,t,{log:i=()=>{},mut:s=new Set,pieces:r=0,seam:a=0,fall:l=null,pieceScale:c=1}={}){const o={t:0,joints:new Map,cutProg:new Map,held:null,heldAt:0,opens:new Map,doors:new Map,windows:new Map,tanks:new Map,cablesCut:new Set,breakers:new Map,p:1,kicks:[],removed:[],burned:[],carry:new Set,drag:!1,slide:new Map,anchored:new Set,sparks:[],strain:null,hp:100,hurtT:9,stun:0,peak:null,exit:!1,leaf:new Map,hatchOpen:new Map,plates:new Map,events:[],evN:0,deaths:0,flash:0,ejected:[],partKind:new Map,partSm:new Map},d=(x,y={})=>{const z={t:+o.t.toFixed(2),kind:x,...y};return o.events.push(z),o.evN++,o.events.length>400&&o.events.shift(),i(z),z};if(t.kind==="rapier"&&!n.doorBodies){n.doorBodies=!0;for(const x of n.doors)if(x.kind==="slide"){const y=x.box,z=[(y.x1-y.x0)/2,(y.y1-y.y0)/2,(y.z1-y.z0)/2].map((W,xe)=>W-(xe===1?.006:.004)),O=[(y.x0+y.x1)/2,(y.y0+y.y1)/2,(y.z0+y.z1)/2];n.parts.push({id:y.id,prefab:x.id,kind:"door",shape:"box",h:z,p:O,yaw:0,mass:40,free:!1,mat:"steelDark"});for(const[W,xe]of[-1,1].entries())n.joints.push({id:`${x.id}.rail${W}`,prefab:x.id,a:y.id,b:"world",at:x.along==="z"?[O[0],y.y1-.06,O[2]+xe*(z[2]-.08)]:[O[0]+xe*(z[0]-.08),y.y1-.06,O[2]],strength:1.2,kind:"rail"})}n.statics=n.statics.filter(x=>!(x.kind==="door"&&n.doors.some(y=>y.id===x.door&&y.kind==="slide"))),n.screenBoxes=n.statics.filter(x=>x.kind==="screen").map(x=>({...x,side:(n.prefabOf[x.prefab]||{}).wall}));for(const x of n.screenBoxes){const y=[(x.x1-x.x0)/2,(x.y1-x.y0)/2,(x.z1-x.z0)/2],z=[(x.x0+x.x1)/2,(x.y0+x.y1)/2,(x.z0+x.z1)/2],O=x.side==="W"||x.side==="E",W=O?2:0,xe=x.side==="W"||x.side==="S"?-1:1;n.parts.push({id:x.id,prefab:x.prefab,kind:"monitor",shape:"box",h:y,p:z,yaw:0,mass:Ls.mass,free:!1,mat:"steelDark",side:x.side});for(const[X,[G,we]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const re=z.slice();re[W]+=G*(y[W]-.05),re[1]+=we*(y[1]-.05),re[O?0:2]-=xe*y[O?0:2],n.joints.push({id:`${x.id}.mt${X}`,prefab:x.prefab,a:x.id,b:"world",at:re,strength:Ls.strength,kind:"mount"})}n.joints.push({id:`${x.id}.hook`,prefab:x.prefab,a:x.id,b:"world",at:z.slice(),strength:.5,kind:"hook"})}n.statics=n.statics.filter(x=>x.kind!=="screen"),n.base=n.statics.slice()}const h=t.kind==="rapier"?u_(n):[],f=new Map(h.map(x=>[x.id,x]));n.tiles=h,n.openNiches=[];for(const x of n.statics)x.kind!=="note"&&t.addStatic(x);for(const x of n.parts)t.addPart(x,{fixed:!x.free}),o.partKind.set(x.id,x.kind),o.partSm.set(x.id,Or[x.kind]??.3);for(const x of n.joints)t.joint(x.id,x.a,x.b,x.at),o.joints.set(x.id,{...x,la:t.has(x.a)?Rn(t.pose(x.a),x.at):null});const p=S_({S:o,C:n,phys:t,ev:d,mut:s}),u=b_({S:o,C:n,phys:t,ev:d,mut:s,cap:r||Math.round((e.budget&&e.budget.pieces||Ft.cap)*c),onSplit:(x,y,z,O)=>{p.split(x,y,z),o.plates.has(x)&&o.plates.delete(x),g(x,O),M(x,O),ie(x,O)},onMerge:(x,y)=>p.toFixed(x,y),onBorn:x=>_.eject([x],"рождение"),onWeld:(x,y)=>{o.held&&(o.carry.has(x)||o.carry.has(y))&&wn()}}),_=l_({S:o,C:n,phys:t,mut:s,ev:d});for(const x of n.parts)x.hinge&&o.leaf.set(x.id,{cab:x.prefab,hinge:x.hinge,p:x.p.slice(),q:[0,0,0,1],h:x.h});function g(x,y){const z=o.leaf.get(x);if(!z)return;o.leaf.delete(x);const O=S(z.hinge,(o.opens.get(z.cab)||{}).open||0),W=Gi(O);for(const xe of y){const X=t.pose(xe),G=Jt(W,[0,1,2].map(we=>X.p[we]-z.hinge.at[we]));o.leaf.set(xe,{cab:z.cab,hinge:z.hinge,p:G.map((we,re)=>we+z.hinge.at[re]),q:wi(W,X.q),h:t.half(xe)})}}for(const x of n.doors){const y=n.parts.find(z=>z.prefab===x.id&&z.kind==="door");y&&o.slide.set(y.id,{door:x.id,along:x.along,len:x.along==="z"?x.box.z1-x.box.z0:x.box.x1-x.box.x0,p:y.p.slice(),q:[0,0,0,1]})}const m=(x,y)=>{const z=y*(x.len-.1);return[x.p[0]+(x.along==="x"?z:0),x.p[1],x.p[2]+(x.along==="z"?z:0)]};function M(x,y){const z=o.slide.get(x);if(!z)return;o.slide.delete(x);const O=o.doors.get(z.door),W=O.open*(z.len-.1);O.cut=!0;for(const xe of y){const X=t.pose(xe);o.slide.set(xe,{...z,p:[X.p[0]-(z.along==="x"?W:0),X.p[1],X.p[2]-(z.along==="z"?W:0)],q:X.q.slice()})}}const C=x=>o.slide.has(x)&&u.jointsOf(x).some(y=>y.kind==="rail"),v=x=>x?x.kind==="static"&&o.doors.has(x.id)?x.id:x.kind==="part"&&C(x.id)?o.slide.get(x.id).door:"":"",S=(x,y)=>pd(y*Ht.cabAngle*(x.side===0?-1:1)*x.sg*(x.along==="x"?1:-1)),E=x=>o.leaf.has(x)&&u.jointsOf(x).some(y=>y.kind==="hinge"),b=x=>u.jointsOf(x).some(y=>y.kind!=="hinge"),A=x=>{const y=o.leaf.get(x);if(y)return E(x)?y.cab:"";const z=(n.parts.find(O=>O.id===x)||o.pieces.get(x)||{}).prefab;return o.opens.has(z)&&u.jointsOf(x).some(O=>O.kind==="dowel")?z:""};for(const x of n.opens)o.opens.set(x.id,{...x,open:0,want:0});for(const x of n.doors)o.doors.set(x.id,{...x,open:0,want:0});for(const x of n.windows)o.windows.set(x.id,{...x,hp:x.strength,broken:!1});for(const x of n.parts)x.tank&&o.tanks.set(x.id,{id:x.id,...x.tank,heat:0,gone:!1});const L=new Map;for(const x of n.parts)x.lift&&(L.set(x.id,{...x.lift,y:x.lift.y0,want:0,pt:x,stop:""}),t.setKinematic(x.id,!0));const I=x=>x?x.kind==="part"&&L.has(x.id)?x.id:x.kind==="static"&&x.box&&x.box.lift?x.box.lift:"":"";function F(x){const y=L.get(x);return y?St(x)?(y.want=y.want?0:1,y.stop="",d("lift_go",{id:x,up:!!y.want}),!0):(d("lift_dead",{id:x}),!1):!1}const D=(x,y)=>{const z=x.pt.p,O=x.pt.h;return!!y&&y.x>z[0]-O[0]-.1&&y.x<z[0]+O[0]+.1&&y.z>z[2]-O[2]-.1&&y.z<z[2]+O[2]+.1&&Math.abs(y.y-(x.y+O[1]))<.1};function K(x,y){for(const[z,O]of L){if(!t.has(z)||!St(z))continue;const W=O.want?O.y1:O.y0;if(Math.abs(W-O.y)<1e-4)continue;const xe=Math.sign(W-O.y)*Math.min(Math.abs(W-O.y),O.speed*x),X=O.pt.p,G=O.pt.h,we=[X[0],O.y+xe,X[2]],re=D(O,y),Ve=y&&!re&&y.x>X[0]-G[0]-En.r&&y.x<X[0]+G[0]+En.r&&y.z>X[2]-G[2]-En.r&&y.z<X[2]+G[2]+En.r&&y.y<O.y&&y.y+(y.h||En.stand)>O.y-G[1]+xe,Je=t.bodyOverlaps?t.bodyOverlaps(z,we,[0,0,0,1],ct=>ct!==z&&(xe<0||o.anchored.has(ct))).filter(ct=>ct.depth>.01):[],Ue=t.overlaps(z,we,[0,0,0,1],ct=>{const Qe=n.statics.find(Dt=>Dt.id===ct);return!!Qe&&Qe.kind!=="note"&&!Qe.lift}).filter(ct=>ct.depth>.01);if(xe<0&&Ve||Je.length||Ue.length){const ct=Ve?"игрок":Je.length?Je[0].id:Ue[0].id;O.stop!==ct&&(O.stop=ct,d("lift_blocked",{id:z,by:ct}));continue}O.stop="",O.y+=xe,t.moveKinematic(z,we,[0,0,0,1]),re&&(y.y=O.y+G[1],y.vy=0,y.ground=!0),Math.abs(W-O.y)<1e-4&&d("lift_stop",{id:z,up:!!O.want})}}for(const[x,y]of Object.entries(n.nodes))y.kind==="breaker"&&o.breakers.set(x,y.on!==!1);const U=new Set(e.trap?Uv(e.trap,n.hatches).danger:[]),$=s_({panels:[...n.panels,...h]}),oe=new Map([...n.panels,...h].map(x=>[x.id,x])),Q=(x,y)=>x.tile?ia(x,y):lc(x,y),Ce=x=>x.tile?xa(x):wa(x),te=f_({S:o,C:n,room:e,phys:t,ev:d,mut:s,cutter:u});o.openTiles=[],o.filled=new Set,o.hulls=new Map;function be(){if(t.kind!=="rapier")return;const x=[...o.openTiles.map(X=>xa(f.get(X))),...[...o.hulls.values()].map(X=>X.through)],y=X=>["floor","ceil","wall"].includes(X.kind)?x.reduce((G,we)=>G.flatMap(re=>gd(re,we)),[X]):[X],z=n.base.flatMap(X=>{const G=y(X);return G.length===1&&G[0]===X?[X]:G.map((we,re)=>({...we,id:`${X.id}~${re}`,of:X.id}))}),O=X=>`${X.id}:${X.x0},${X.x1},${X.y0},${X.y1},${X.z0},${X.z1}`,W=new Map(n.statics.map(X=>[X.id,O(X)])),xe=new Map(z.map(X=>[X.id,O(X)]));for(const[X,G]of W)xe.get(X)!==G&&n.statics.find(we=>we.id===X).kind!=="note"&&t.removeStatic(X);for(const X of z)W.get(X.id)!==xe.get(X.id)&&X.kind!=="note"&&t.addStatic(X);n.statics=z,n.openNiches=x,B.key=null,_.refresh(),u.refreshStatics(),o.carveN=(o.carveN||0)+1}function _e(x){const y=f.get(x);!y||y.hull||(o.openTiles.includes(x)||o.openTiles.push(x),o.filled.has(x)||(o.filled.add(x),Oe(y)),be())}function Le(x){const y=o.openTiles.indexOf(x);y>=0&&(o.openTiles.splice(y,1),be())}function Oe(x){const y=x.side==="F"&&n.cables.some(z=>z.pts.some((O,W)=>W&&!(Math.max(O[0],z.pts[W-1][0])<x.u0||Math.min(O[0],z.pts[W-1][0])>x.u1||Math.max(O[2],z.pts[W-1][2])<x.v0||Math.min(O[2],z.pts[W-1][2])>x.v1)));if(!s.has("nofill"))for(const{part:z,clips:O}of d_(x,y))n.parts.push(z),t.addPart(z,{fixed:!0}),o.partKind.set(z.id,z.kind),o.partSm.set(z.id,Or[z.kind]??.2),O.forEach((W,xe)=>{const X={id:`${z.id}.c${xe}`,prefab:x.id,a:z.id,b:"world",at:W,strength:.35,kind:"clip"};X.la=Rn(t.pose(z.id),W),n.joints.push(X),o.joints.set(X.id,X),t.joint(X.id,X.a,"world",W)})}function ie(x,y){const z=String(x).split("#")[0],O=n.parts.find(ct=>ct.id===z);if(!O||O.kind!=="outersheet"||o.windows.has(z))return;const W=n.prefabOf[O.prefab]||{},xe=W.wall||"N",X=xe==="W"||xe==="E"?2:0,G=X===2?0:2,we=O.p[X]-O.h[X],re=O.p[X]+O.h[X],Ve=O.p[1]-O.h[1],Je=O.p[1]+O.h[1],Ue={id:z+".breach",x0:O.p[0]-O.h[0],x1:O.p[0]+O.h[0],y0:Ve,y1:Je,z0:O.p[2]-O.h[2],z1:O.p[2]+O.h[2]};for(const ct of y)t.has(ct)&&(he(ct),o.ejected.push(ct),d("ejected",{id:ct,window:z}));o.windows.set(z,{id:z,side:xe,a0:we,a1:re,y0:Ve,y1:Je,strength:9,hp:0,broken:!0,hull:!0,at:O.p.slice(),box:Ue,face:O.p[G]}),o.flash=Math.max(o.flash,.3),d("hull_off",{id:z,face:G===0?"x":"z",outer:!0})}function ze(x){const y=f.get(x);if(!y||o.hulls.has(x))return;$.take(x);const z=y.tileOf,O=zs(y,-.4,.02),W={...O},xe=ur(y);o.hulls.set(x,{id:x,through:W});const X=y.side==="W"||y.side==="E"?"x":"z",G=zs(y,-.06,-.02);o.windows.set(x,{id:x,side:y.side,a0:y.u0,a1:y.u1,y0:y.v0,y1:y.v1,strength:9,hp:0,broken:!0,hull:!0,at:[y.x,(y.v0+y.v1)/2,y.z],box:G}),be();const we="plate:"+x,re=sa({...y}),Ve=[y.x-xe[0]*.3,y.y,y.z-xe[2]*.3];t.addPart({id:we,kind:"plate",shape:"box",h:re,p:Ve,q:[0,0,0,1],mass:8},{}),o.partKind.set(we,"plate"),o.partSm.set(we,Or.plate),o.plates.set(we,x),t.release(we),t.velocity(we,xe.map(Je=>-Je*6)),o.flash=Math.max(o.flash,.25),d("hull_off",{id:x,face:X,tile:z})}function Fe(x){const y=x.side==="W"||x.side==="E"?2:0,z=y===2?0:2,O=x.face??{W:0,E:n.size[0],S:0,N:n.size[2]}[x.side],W=x.side==="W"||x.side==="S"?1:-1,xe=6;let X=0;const G=t.bodies().filter(we=>o.anchored.has(we)&&u.jointsOf(we).some(re=>u.jointKind(re)==="seam")).map(we=>({s:t.pose(we),P:u.polyOf(we),bb:t.aabb(we)}));for(let we=0;we<xe;we++)for(let re=0;re<xe;re++){const Ve=x.a0+(x.a1-x.a0)*(we+.5)/xe,Je=x.y0+(x.y1-x.y0)*(re+.5)/xe,Ue=[0,Je,0];Ue[y]=Ve,Ue[z]=O+W*.6;const ct=[0,0,0];ct[z]=-W,G.some(Qe=>qr(Rn(Qe.s,Ue),Jt(Gi(Qe.s.q),ct),Qe.P,1.1))&&X++}return X/(xe*xe)}let Xe=0;function Ge(){if(!(o.t<Xe)){Xe=o.t+.25;for(const x of o.windows.values())if(x.broken){const y=s.has("noseal")?0:Fe(x);x.cover=y;const z=y>=.9;z!==!!x.sealed&&(x.sealed=z,d(z?"sealed":"unsealed",{id:x.id,cover:+y.toFixed(2)}))}}}const je=(x,y)=>{const z=t.half(x),O=z.map(X=>2*X).sort((X,G)=>G-X),W=Math.max(y.a1-y.a0,y.y1-y.y0),xe=Math.min(y.a1-y.a0,y.y1-y.y0);return O[1]<W&&O[2]<xe&&!(O[1]>xe&&O[0]>W)},mt=n.size[0]*n.size[1]*n.size[2],Ye=E_({S:o,C:n,ev:d,mut:s,nicheOfPanel:x=>{const y=oe.get(x);return y&&y.face==="+y"?Ce(y):null}}),xt=()=>Ye.powered();let ht=xt();const at=new Set(n.edges.flat()),St=x=>!at.has(x)||ht.has(x),vt=()=>{const x=ht;ht=xt();for(const y of at)x.has(y)!==ht.has(y)&&!o.breakers.has(y)&&d(ht.has(y)?"power_on":"power_off",{id:y})},Nt=x=>[...o.joints.values()].some(y=>y.a===x||y.b===x);function Tt(x,y="резак"){const z=o.joints.get(x);if(!z)return!1;o.joints.delete(x),o.beads.delete(x),t.unjoint(x),d("joint_cut",{id:x,prefab:z.prefab,why:y});const O=W=>[...o.joints.values()].filter(xe=>xe.a===W||xe.b===W).length;for(const W of[z.a,z.b]){if(W==="world"||!t.has(W))continue;const xe=o.partKind.get(W),X=xe==="top"?3:1;if(O(W)<X&&!(t.kind==="rapier"&&u.assembly(W).world)){t.release(W);const G=t.pose(W),we=t.mass(W)||1;if(G&&xe==="leg"&&z.kind==="weld"){const re=n.parts.find(Dt=>Dt.id===z.a)||{},Ve=re.p||G.p,Je=G.p[0]-Ve[0],Ue=G.p[2]-Ve[2],ct=Math.hypot(Je,Ue)||1,Qe=t.half(W)[1];o.kicks.push({id:W,v:[Je/ct*we*Ht.legKick,0,Ue/ct*we*Ht.legKick],at:[G.p[0],G.p[1]-Qe*.9,G.p[2]]})}G&&xe==="leaf"&&o.kicks.push({id:W,v:[(Math.random()-.5)*we*.4,0,(Math.random()-.5)*we*.4],at:G.p}),d("part_free",{id:W})}}return!0}let nn="";function We(x=!1){if(t.kind!=="rapier")return;const y=`${o.joints.size}:${o.weldN}:${o.splitN}:${o.removed.length}:${o.held}`;if(y===nn&&!x)return;nn=y;for(const W of[...o.joints.values()])(!t.has(W.a)||W.b!=="world"&&!t.has(W.b))&&(o.joints.delete(W.id),o.beads.delete(W.id));const z=new Set,O=new Set;for(const W of o.joints.values())if(!z.has(W.a)){const xe=u.assembly(W.a);for(const X of xe.ids)z.add(X),xe.world&&!o.carry.has(X)&&O.add(X)}for(const W of O)t.anchor(W,!0);for(const W of o.anchored)!O.has(W)&&t.has(W)&&t.anchor(W,!1);o.anchored=O}function Ke(x){if(!x||!x.ground)return null;let y=null,z=.05;for(const O of o.extra||[])O.id&&t.has(O.id)&&x.x>O.x0-.23&&x.x<O.x1+.23&&x.z>O.z0-.23&&x.z<O.z1+.23&&Math.abs(O.y1-x.y)<z&&(z=Math.abs(O.y1-x.y),y=O.id);return y}function ut(x){const y=t.aabb(x),z=[];if(y)for(const O of t.bodies()){if(O===x)continue;const W=t.aabb(O);W&&Math.abs(W.y1-y.y0)<.035&&y.x0<W.x1&&y.x1>W.x0&&y.z0<W.z1&&y.z1>W.z0&&z.push(O)}return z}function dt(x,y=0){const z=new Map,O=(xe,X,G)=>{z.has(xe)||z.set(xe,[]),z.get(xe).push({m:X,at:G})},W=Ke(x);if(W){let xe=Ht.body;for(const G of o.carry)o.drag||(xe+=t.mass(G)||0);let X=W;for(let G=0;G<6&&X&&!o.anchored.has(X);G++)X=ut(X)[0];X&&O(X,xe*(1+y/Ht.impact),[x.x,x.y,x.z])}for(const xe of t.bodies()){if(o.anchored.has(xe)||o.carry.has(xe))continue;let X=xe;for(let G=0;G<6&&X&&!o.anchored.has(X);G++)X=ut(X)[0];X&&O(X,t.mass(xe)||0,t.pose(xe).p)}return z}const se=a||e.budget&&e.budget.seam||Ht.seam;function Ot(x,y=0){const z=dt(x,y),O=[],W=new Set;for(const xe of o.anchored){if(W.has(xe))continue;const X=u.assembly(xe);for(const re of X.ids)W.add(re);const G=[...X.js].filter(re=>u.jointKind(re)==="seam"),we=[...X.js].filter(re=>re.b==="world").length;for(const re of G){let Ve=X.ids,Je=1;if(re.b==="world")Je=1/we;else{const Dt=j=>{const de=new Set([j]),ne=[j];let ee=!1;for(;ne.length;){const pe=ne.pop();for(const ve of X.js)if(!(ve===re||ve.a!==pe&&ve.b!==pe)){if(ve.b==="world"){ee=!0;continue}for(const De of[ve.a,ve.b])de.has(De)||(de.add(De),ne.push(De))}}return{ids:[...de],w:ee}},w=Dt(re.a),V=Dt(re.b);if(w.w===V.w)continue;Ve=w.w?V.ids:w.ids}const Ue=u.worldAt(re);let ct=0;const Qe=(Dt,w)=>{ct+=Dt*(1+Math.hypot(w[0]-Ue[0],w[2]-Ue[2])/Ht.arm)};for(const Dt of Ve){Qe(t.mass(Dt)||0,t.pose(Dt).p);for(const w of z.get(Dt)||[])Qe(w.m,w.at)}O.push({j:re,at:Ue,load:ct*Je,k:ct*Je/se})}}return O}let pt=0;function lt(x,y=0){if(!o.beads.size){o.strain=null;return}if(!(o.t<pt&&!y)){pt=o.t+.2,o.strain=null;for(const z of Ot(x,y))z.k>1&&!s.has("strongseam")?(qe(z.at,34),Tt(z.j.id,"перегруз"),d("seam_broke",{id:z.j.id,load:Math.round(z.load),cap:se,at:z.at.map(O=>+O.toFixed(2))}),o.flash=Math.max(o.flash,.12),We(!0)):z.k>Ht.strain&&(qe(z.at,3),(!o.strain||z.k>o.strain.k)&&(o.strain={k:z.k,id:z.j.id,t:o.t}))}}const qe=(x,y)=>{o.sparks.push({at:x.slice(),n:y,t:o.t,seed:o.sparkN=(o.sparkN||0)+1}),o.sparks.length>6&&o.sparks.shift()},Rt={...T_,...n.fall||{},...l||{}};function H(x,y){if(!y||y.ground===void 0)return;if(o.stun=Math.max(0,o.stun-x),o.hurtT+=x,o.hurtT>Rt.wait&&o.hp<100&&(o.hp=Math.min(100,o.hp+Rt.regen*x)),!y.ground){o.peak=o.peak===null?y.y:Math.max(o.peak,y.y);return}if(o.peak===null)return;const z=o.peak-y.y,O=Ke(y);if(o.peak=null,z<.05)return;o.anchored.size&&lt(y,Math.sqrt(28*z));const W=z-Rt.safe;if(W<=0||s.has("nofall"))return;const xe=Math.round(W*Rt.perM);o.hp=Math.max(0,o.hp-xe),o.hurtT=0,o.stun=Math.min(Rt.stunMax,W*Rt.stun+.3),o.hurt=1,d("fall",{h:+z.toFixed(2),dmg:xe,hp:Math.round(o.hp),on:O||"пол"}),o.hp<=0&&(o.deaths++,o.hp=100,o.stun=0,o.held&&Xi(),d("death",{cause:"fall",h:+z.toFixed(2)}),y.respawn&&y.respawn())}function J(x){if(!o.held||s.has("rideheld"))return;const y=Ke(x);if(!y||o.anchored.has(y))return;const z=new Set([y]),O=[y];for(;O.length;){const W=O.pop();if(o.carry.has(W)){wn(),d("ride_off",{id:W});return}for(const xe of ut(W))!z.has(xe)&&!o.anchored.has(xe)&&(z.add(xe),O.push(xe))}}function k(){if(o.drag)return{speed:.42,jump:.35};if(!o.held)return{speed:1,jump:1};let x=0;for(const y of o.carry)x+=t.mass(y)||0;return{speed:Math.max(.35,1-.45*(o.partSm.get(o.held)??.3)),jump:Math.max(.45,1-x/45)}}function P(x){if(!o.held||o.drag)return!1;o.turn=((o.turn??-1)+1)%3;const y=t.half(o.held),z=[0,1,2].sort((Qe,Dt)=>y[Dt]-y[Qe]),O=Math.abs(Math.sin(x.yaw))>Math.abs(Math.cos(x.yaw))?[-Math.sign(Math.sin(x.yaw)),0,0]:[0,0,-Math.sign(Math.cos(x.yaw))],W=[0,1,0],xe=[O[1]*W[2]-O[2]*W[1],O[2]*W[0]-O[0]*W[2],O[0]*W[1]-O[1]*W[0]],X=o.turn===0?[O,xe,W]:o.turn===1?[xe,O,W]:[W,xe,O],G=[];z.forEach((Qe,Dt)=>{G[Qe]=X[Dt]}),G[0][0]*(G[1][1]*G[2][2]-G[1][2]*G[2][1])-G[0][1]*(G[1][0]*G[2][2]-G[1][2]*G[2][0])+G[0][2]*(G[1][0]*G[2][1]-G[1][1]*G[2][0])<0&&(G[z[2]]=G[z[2]].map(Qe=>-Qe));const re=(Qe,Dt)=>G[Dt][Qe],Ve=re(0,0)+re(1,1)+re(2,2);let Je;if(Ve>0){const Qe=Math.sqrt(Ve+1)*2;Je=[(re(2,1)-re(1,2))/Qe,(re(0,2)-re(2,0))/Qe,(re(1,0)-re(0,1))/Qe,Qe/4]}else if(re(0,0)>re(1,1)&&re(0,0)>re(2,2)){const Qe=Math.sqrt(1+re(0,0)-re(1,1)-re(2,2))*2;Je=[Qe/4,(re(0,1)+re(1,0))/Qe,(re(0,2)+re(2,0))/Qe,(re(2,1)-re(1,2))/Qe]}else if(re(1,1)>re(2,2)){const Qe=Math.sqrt(1+re(1,1)-re(0,0)-re(2,2))*2;Je=[(re(0,1)+re(1,0))/Qe,Qe/4,(re(1,2)+re(2,1))/Qe,(re(0,2)-re(2,0))/Qe]}else{const Qe=Math.sqrt(1+re(2,2)-re(0,0)-re(1,1))*2;Je=[(re(0,2)+re(2,0))/Qe,(re(1,2)+re(2,1))/Qe,Qe/4,(re(1,0)-re(0,1))/Qe]}const Ue=t.pose(o.held),ct=wi(Je,Gi(Ue.q));for(const Qe of o.carry){const Dt=t.pose(Qe),w=Jt(ct,[0,1,2].map(V=>Dt.p[V]-Ue.p[V]));t.setPose(Qe,Qe===o.held?Ue.p:[0,1,2].map(V=>Ue.p[V]+w[V]),Qe===o.held?Je:wi(ct,Dt.q),!1),Qe===o.held&&t.moveKinematic(Qe,Ue.p,Je)}return d("turn",{id:o.held,mode:o.turn}),!0}const q=()=>n.statics.filter(x=>x.kind!=="glass"&&x.kind!=="note"&&!(x.kind==="door"&&(o.doors.get(x.door)||{}).open>.5));function Me(x,y){const z=[y[0]-x[0],y[1]-x[1],y[2]-x[2]],O=Math.hypot(...z);if(O<.001)return!1;const W=z.map(X=>X/O);return!!rr(x,W,q(),O-.05)}function he(x){(o.held===x||o.carry&&o.carry.has(x))&&wn(),t.remove(x),o.removed.push(x),s.has("keepgone")||u.forget(x)}function Pe(x){const y=o.tanks.get(x);if(!y||y.gone)return;const z=t.pose(x),O=z?z.p:[0,0,0];y.gone=!0,y.at=O.slice(),(o.held===x||o.carry.has(x))&&wn(),he(x);const W=Ht.blast*y.charge,xe=[];for(const X of t.bodies()){const G=t.pose(X);if(!G)continue;const we=or(G.p,O),re=Me(O,G.p)?Ht.cover:1,Ve=W/(1+we*we)*re;if(we>y.radius||Ve<.2)continue;const Je=we>.001?[(G.p[0]-O[0])/we,(G.p[1]-O[1])/we+.3,(G.p[2]-O[2])/we]:[0,1,0];Nt(X)||t.release(X),t.impulse(X,Je.map(Ue=>Ue*Ve*(t.mass(X)||1))),xe.push(X)}for(const[X,G]of[...o.joints]){const we=u.worldAt(G),re=or(we,O);W/(1+re*re)*(Me(O,we)?Ht.cover:1)>=G.strength*ll.blastK&&Tt(X,"взрыв")}for(const X of o.windows.values()){if(X.broken)continue;const G=or(X.at,O);W/(1+G*G)*(Me(O,X.at)?Ht.cover:1)>=X.strength*ll.blastK*.8&&Ne(X.id,"взрыв")}o.flash=1,o.blast={at:O,K:W,t:o.t},d("explode",{id:x,at:O.map(X=>+X.toFixed(2)),hit:xe.length})}function Ne(x,y){const z=o.windows.get(x);!z||z.broken||(z.broken=!0,z.hp=0,t.setStatic(x,!1),d("window_broken",{id:x,why:y}))}function Se(x){const y=o.doors.get(x);return!y||y.open>=1?!1:(y.want=1,y.manual=!0,d("door_wheel",{id:x,powered:St(x)}),!0)}function ke(x){const y=o.doors.get(x);return y?y.kind==="sealed"?(d("door_sealed",{id:x}),!1):St(x)?(y.want=y.want?0:1,d(y.want?"door_open":"door_close",{id:x}),!0):(d("door_dead",{id:x}),!1):!1}function R(x){const y=o.opens.get(x);return y?([...o.leaf].some(([z,O])=>O.cab===x&&E(z)&&b(z))&&d("cab_welded",{id:x}),y.want=y.want?0:1,d(y.want?"cab_open":"cab_close",{id:x}),!0):!1}function T(x){return o.breakers.has(x)?(o.breakers.set(x,!o.breakers.get(x)),d("breaker",{id:x,on:o.breakers.get(x)}),vt(),!0):!1}let B={key:null,boxes:null};function Y(){const x=n.panels.filter(W=>$.view(W.id).plate!=="on").map(W=>W.id),y=x.join(",")+"|"+(o.carveN||0);if(B.key===y)return B.boxes;const z=x.map(W=>Ce(oe.get(W)));let O=n.statics;return z.length&&(O=n.statics.flatMap(W=>W.kind==="floor"||W.kind==="ceil"||W.kind==="wall"?z.reduce((xe,X)=>xe.flatMap(G=>gd(G,X)),[W]):[W])),B={key:y,boxes:O},O}const Z=new Map;for(const x of h)if(!x.hull)for(let y=x.u0+.25;y<x.u1;y+=.5)for(let z=x.v0+.25;z<x.v1;z+=.5)Z.set(`${x.side}:${Math.floor(y/.5)}:${Math.floor(z/.5)}`,x);function ge(x,y,z){const O=x.box.kind;if(!h.length||!["wall","floor","ceil"].includes(O))return x;const W=[0,1,2].map(Ue=>y[Ue]+z[Ue]*x.t),xe=O==="wall"?x.box.side:O==="floor"?"F":"C",[X,G]=xe==="W"||xe==="E"?[W[2],W[1]]:"SN".includes(xe)?[W[0],W[1]]:[W[0],W[2]],we={W:W[0],E:n.size[0]-W[0],S:W[2],N:n.size[2]-W[2],F:W[1],C:n.size[1]-W[1]}[xe];if(Math.abs(we)>.02)return{...x,box:{...x.box,kind:"truss"},id:"truss"};if("WESN".includes(xe)&&n.portals.find(ct=>ct.side===xe&&X>ct.a0-.13&&X<ct.a1+.13&&G>ct.y0-.02&&G<ct.y1+.13))return{...x,box:{...x.box,kind:"gate"},id:"gate"};const re=Z.get(`${xe}:${Math.floor(X/.5)}:${Math.floor(G/.5)}`);if(!re)return{...x,box:{...x.box,kind:"truss"},id:"truss",shell:O};const Ve=$.view(re.id);if(Ve.seated)return{kind:"plate",id:re.id,t:x.t,n:x.n,seated:!0,box:x.box};if(Ve.plate!=="on")return s.has("rimwall")?x:{...x,box:{...x.box,kind:"truss"},id:"truss"};const Je=[0,1,2,3].find(Ue=>!Ve.bolts[Ue]&&or(ia(re,Ue),W)<ci.bolt);return Je!==void 0?{kind:"bolt",id:re.id,i:Je,t:x.t,n:x.n,box:x.box}:{kind:"plate",id:re.id,t:x.t,n:x.n,box:x.box}}function me(x,y,z=Ht.cutRange){const O=[],W=rr(x,y,Y().filter(X=>X.kind!=="note").filter(X=>X.kind!=="glass"||!(o.windows.get(X.id)||{}).broken).filter(X=>!(X.kind==="door"&&(o.doors.get(X.door)||{}).open>.5)),z);W&&O.push(ge({kind:"static",id:W.box.prefab||W.box.of||W.box.id,box:W.box,t:W.t,n:W.n},x,y));for(const X of o.openTiles){const G=f.get(X+".hull");if(!G)continue;const we=$.view(G.id);if(we.plate!=="on")continue;const re=rr(x,y,[zs(G,-.01,.012)],z);if(!re)continue;const Ve=[0,1,2].map(Ue=>x[Ue]+y[Ue]*re.t),Je=[0,1,2,3].find(Ue=>!we.bolts[Ue]&&or(ia(G,Ue),Ve)<ci.bolt);O.push(Je!==void 0?{kind:"bolt",id:G.id,i:Je,t:re.t-.001,n:ur(G)}:{kind:"plate",id:G.id,t:re.t-.001,n:ur(G)})}for(const X of t.bodies()){if(X===o.held||o.carry.has(X))continue;const G=t.pose(X),we=t.poly(X);if(!we&&md(x,y,G.p,G.q,t.half(X))===null)continue;const re=qr(Rn(G,x),Jt([-G.q[0],-G.q[1],-G.q[2],G.q[3]],y),we||u.polyOf(X),z);re&&O.push({kind:"part",id:X,t:re.t,n:Jt(G.q,re.n),cut:re.cut})}for(const X of o.merged){const G=qr(Rn(X,x),Jt([-X.q[0],-X.q[1],-X.q[2],X.q[3]],y),X.poly,z);G&&O.push({kind:"static",id:X.id,box:{kind:"scrap"},t:G.t,n:Jt(X.q,G.n)})}for(const X of p.ids()){const G=p.pose(X);if(!G)continue;const we=md(x,y,G.p,G.q,y_);we!==null&&we<z&&O.push({kind:"note",id:X,t:we-.004})}for(const X of n.panels){const G=$.view(X.id);if(G.plate==="on"&&!G.seated){for(let Ve=0;Ve<4;Ve++)if(!G.bolts[Ve]){const Je=dl(x,y,lc(X,Ve),.06);Je!==null&&Je<z&&O.push({kind:"bolt",id:X.id,i:Ve,t:Je-.02})}const we=Zu(X),re=rr(x,y,[we],z);re&&O.push({kind:"plate",id:X.id,t:re.t,n:re.n})}else if(G.seated){const we=rr(x,y,[Zu(X)],z);we&&O.push({kind:"plate",id:X.id,t:we.t,seated:!0})}else for(const we of He(X.id)){const re=dl(x,y,we.at,.1);re!==null&&re<z&&O.push({kind:"cable",id:we.id,panel:X.id,at:we.at,t:re})}}for(const X of o.openTiles)if(f.get(X).side==="F")for(const G of He(X)){const we=dl(x,y,G.at,.1);we!==null&&we<z&&O.push({kind:"cable",id:G.id,panel:X,at:G.at,t:we})}for(const X of n.hatches){const G=s.has("nohatch")?0:A_,we={x0:X.x0-G,x1:X.x1+G,y0:-.02,y1:.012,z0:X.z0-G,z1:X.z1+G},re=rr(x,y,[we],z);re&&O.push({kind:"hatch",id:X.id,t:re.t,number:X.number,n:[0,1,0]})}O.sort((X,G)=>X.t-G.t);const xe=O[0]||null;return xe&&(xe.at=xe.at||[x[0]+y[0]*xe.t,x[1]+y[1]*xe.t,x[2]+y[2]*xe.t]),xe}function ue(x,y){const z=[-x[2],0,x[0]],O=Math.hypot(...z)||1,W=Math.hypot(...z)<1e-6?[1,0,0]:z.map(X=>X/O),xe=[W[1]*x[2]-W[2]*x[1],W[2]*x[0]-W[0]*x[2],W[0]*x[1]-W[1]*x[0]];return[...Array(8).keys()].map(X=>{const G=X*hd/2,we=[0,1,2].map(Ve=>x[Ve]+y*(Math.cos(G)*W[Ve]+Math.sin(G)*xe[Ve])),re=Math.hypot(...we);return we.map(Ve=>Ve/re)})}function Te(x,y,z=Ht.cutRange){o.ray={o:x,d:y};const O=me(x,y,z);if(O&&O.kind!=="static"&&!((O.kind==="plate"||O.kind==="bolt")&&O.box)||s.has("seethrough"))return O;let W=null;for(const xe of ue(y,.012)){const X=me(x,xe,z);X&&X.kind==="part"&&X.t<(O?O.t:99)-.05&&(!W||X.t<W.t)&&(W=X)}return W||O}function Ae(x,y,z=Ht.reach){const O=me(x,y,z);if(o.held||o.noteHeld||tt(O)||s.has("noaid"))return O;const W=t.bodies().filter(X=>o.pieces.has(X)&&$t(X)&&Math.min(...t.half(X))<.08&&or(t.pose(X).p,x)<z+.5);let xe=null;if(W.length)for(const X of ue(y,Ht.aimCone))for(const G of W){const we=t.pose(G),re=qr(Rn(we,x),Jt(Gi(we.q),X),u.polyOf(G),z);re&&(!xe||re.t<xe.t)&&!(O&&O.t<re.t-.15)&&(xe={kind:"part",id:G,t:re.t,n:Jt(we.q,re.n),at:x.map((Ve,Je)=>Ve+X[Je]*re.t)})}return xe||O}const He=x=>Ye.exposed(x),$e=x=>{const y=f.get(x);y&&y.hull&&$.loose(x)&&ze(x)};function Re(x,y,z=null,O="cut"){if(O==="weld"&&x&&x.kind==="cable"){const W=Ye.weld(x,y,St);return W.prog>=1&&vt(),W.why?"":"кабель"}if(O==="weld"&&!(x&&x.kind==="plate"&&x.seated))return!x&&!o.held||u.weld(x,y).why?"":"сварка";if(!x)return"";if(x=qt(x),x.kind==="bolt"){const W=$.cut(x.id,x.i,y);return W!==null&&W>=1&&(d("bolt_cut",{id:x.id,i:x.i}),$e(x.id)),"болт"}if(x.kind==="plate"){const W=$.view(x.id);if(W.seated)return $.weld(x.id,y)>=1&&(d("panel_weld",{id:x.id}),Le(x.id)),"шов";const xe=W.bolts.findIndex(X=>!X);return xe>=0&&$.cut(x.id,xe,y)>=1&&(d("bolt_cut",{id:x.id,i:xe}),$e(x.id)),"болт"}if(x.kind==="cable")return Ye.cutAt(x,y)>=1&&vt(),"кабель";if(x.kind==="static"){const W=o.windows.get(x.id);return W&&!W.broken?(W.hp-=y,W.hp<=0&&Ne(W.id,"резак"),"стекло"):""}if(x.kind==="part"){const W=o.tanks.get(x.id);if(W)return W.heat+=y,W.heat>=W.fuse&&Pe(W.id),"баллон";if(o.t-(o.cutT??-9)>.12&&(o.cutLock=null),o.cutT=o.t,o.cutLock&&o.cutLock.has(x.id)&&!s.has("nolock"))return"крепление";const xe=o.evN,X=()=>{for(const Je of o.events.slice(-(o.evN-xe)||o.events.length))if(Je.kind==="split"||Je.kind==="joint_cut")if(o.cutLock=o.cutLock||new Set,Je.kind==="split")for(const Ue of Je.into)o.cutLock.add(Ue);else o.cutLock.add(x.id)},G=u.nearJoint(x.id,x.at),we=o.stroke&&o.stroke.id===x.id;if(z&&u.canSplit(x.id)&&(we||!G))return u.stroke(x,z.o,z.d,y),o.evN>xe&&X(),"деталь";const re=G;if(!re)return"";const Ve=(o.cutProg.get(re.id)||0)+y*ll.cutRate;return o.cutProg.set(re.id,Ve),Ve>=re.strength&&(Tt(re.id),u.note("крепление",x.id,{out:re.kind}),z&&X()),"крепление"}return""}function et(x){if(!x)return"";const y=x.id;if(x.kind==="static")return o.breakers.has(y)?(T(y),"щиток"):x.box&&x.box.kind==="wheel"?(Se(x.box.door),"штурвал"):I(x)?(F(I(x)),"платформа"):v(x)?(ke(v(x)),"дверь"):o.opens.has(y)?(R(y),"шкаф"):"";if(x.kind==="note")return d("read",{id:y,key:n.prefabOf[y].text}),"запись";if(x.kind==="part"){const z=v(x);if(z)return ke(z),"дверь";const O=A(y);if(O)return R(O),"шкаф"}return""}function _t(x){if(!x)return"";if(x.kind==="static")return o.breakers.has(x.id)?"breaker":x.box&&x.box.kind==="wheel"?"wheel":I(x)?"lift":o.doors.has(x.id)?o.doors.get(x.id).want?"shut":"open":o.opens.has(x.id)?o.opens.get(x.id).want?"shut":"open":"";if(x.kind==="note")return"read";if(x.kind==="part"){const y=v(x);if(y)return o.doors.get(y).want?"shut":"open";const z=A(x.id);if(z)return o.opens.get(z).want?"shut":"open"}return""}const tt=x=>!!x&&!o.held&&!o.noteHeld&&(x.kind==="note"||x.kind==="plate"&&$.loose(x.id)&&!Et(x.id)||x.kind==="part"&&$t(x.id)||jt(x)),jt=x=>!!x&&x.kind==="static"&&!!x.box&&x.box.kind==="scrap",qt=x=>jt(x)&&u.thaw(x.id)?{...x,kind:"part",box:void 0}:x,en=x=>!!x&&(jt(x)||x.kind==="part"&&u.canSplit(x.id)||x.kind==="bolt"||x.kind==="cable"||x.kind==="plate"&&$.view(x.id).bolts.some(y=>!y)||x.kind==="static"&&o.windows.has(x.id)&&!o.windows.get(x.id).broken||x.kind==="part"&&(o.tanks.has(x.id)||u.nearJoint(x.id,x.at)));function it(x){if(!x)return null;if(x.kind==="bolt")return{verb:"снять"};if(x.kind==="plate")return x.seated?{verb:"прихватить"}:$.view(x.id).bolts.some(z=>!z)?{verb:"болты",n:$.view(x.id).bolts.filter(z=>!z).length}:{verb:"сорвать"};if(x.kind==="cable")return{verb:"перерезать"};if(x.kind==="note")return null;if(jt(x))return{verb:"резать"};if(x.kind==="static"){const z=o.windows.get(x.id);return z&&!z.broken?{verb:"разбить"}:{verb:"нет",shell:!!x.box&&["wall","floor","ceil","stub","truss","gate"].includes(x.box.kind)}}if(x.kind==="hatch")return{verb:"нет"};if(o.tanks.has(x.id))return{verb:"взорвётся"};const y=u.nearJoint(x.id,x.at);return y&&!(o.stroke&&o.stroke.id===x.id)?{verb:"снять",j:y}:Zt(x.id)?{verb:"сорвать"}:{verb:u.canSplit(x.id)?"резать":"нет"}}function Wt(x){if(!x||x.kind!=="part"||!t.has(x.id))return null;const y=u.assembly(x.id);if(!$t(x.id)){const z=u.jointsOf(x.id).filter(xe=>xe.kind!=="hook"),O=z.length?z:[...y.js],W=O.length?u.jointKind(O[0]):"";return W?{why:"держится",kind:W,n:O.length}:null}return hn(x.id)?{why:"тяжело"}:null}function gt(x){if(!x)return 0;if(x.kind==="part"&&o.tanks.has(x.id))return o.tanks.get(x.id).heat/o.tanks.get(x.id).fuse;if(o.weld&&x.kind==="part")return o.weld.prog;if(o.stroke&&o.stroke.id===x.id)return o.stroke.prog;if(x.kind==="part"){const y=u.nearJoint(x.id,x.at);return y?(o.cutProg.get(y.id)||0)/y.strength:0}if(x.kind==="cable")return Math.max(o.cutProg.get("cable:"+x.id+":"+x.panel)||0,o.cutProg.get("cweld:"+x.id+":"+x.panel)||0)/Ht.cableCut;if(x.kind==="static"&&o.windows.has(x.id)){const y=o.windows.get(x.id);return 1-y.hp/y.strength}return 0}const Et=x=>{const y=f.get(x);if(!y)return!1;const z=zs(y,-.05,.06);return[...o.joints.values()].some(O=>O.b==="world"&&u.jointKind(O)==="seam"&&(W=>W[0]>z.x0&&W[0]<z.x1&&W[1]>z.y0&&W[1]<z.y1&&W[2]>z.z0&&W[2]<z.z1)(u.worldAt(O)))},Zt=x=>o.screens.has(x)&&!te.mounted(x)&&u.jointsOf(x).every(y=>y.kind==="hook")&&u.jointsOf(x).length>0,$t=x=>{if(!x||!t.has(x)||L.has(x))return!1;if(Zt(x))return!0;const y=u.assembly(x);return!y.world&&(y.ids.length===1||y.piece||!y.bolts)},hn=x=>{const y=u.assembly(x);return y.mass>Ht.lift&&(y.ids.length>1||o.pieces.has(x))&&t.kind==="rapier"},Jn=x=>!u.jointsOf(x).length;function Wi(x,y){o.held=x,o.turn=-1,o.drag=!y,o.carry=new Set(u.assembly(x).ids);for(const z of o.carry)t.carry(z,!0)}function wn(){for(const z of o.carry)t.carry(z,!1);const x=o.held,y=o.drag;o.carry=new Set,o.held=null,o.drag=!1,x&&t.has(x)&&!y&&t.setKinematic(x,!1)}function Hs(x){if(o.noteHeld)return!1;if(o.held)return Xi();if(!x)return!1;if(x=qt(x),x.kind==="note")return p.take(x.id);if(x.kind==="plate"&&$.loose(x.id)&&Et(x.id))return d("plate_welded",{id:x.id}),!1;if(x.kind==="plate"&&$.loose(x.id)){$.take(x.id);const y=oe.get(x.id),z="plate:"+x.id,O=y.tile||y.face==="+y"||y.face==="-y"?[0,0,0,1]:y.face[1]==="x"?pd(hd):[0,0,0,1],W=y.tile?sa(y):y.face[1]==="y"?[un.w/2,.012,un.w/2]:y.face[1]==="x"?[.012,un.w/2,un.w/2]:[un.w/2,un.w/2,.012];return t.addPart({id:z,kind:"plate",shape:"box",h:W,p:y.tile?[0,1,2].map(xe=>[y.x,y.y,y.z][xe]+ur(y)[xe]*.03):[y.x,y.y+.02,y.z],q:O,mass:y.tile?Math.max(2,ci.mass*(y.u1-y.u0)*(y.v1-y.v0)):3},{}),y.tile&&_e(y.id),o.partKind.set(z,"plate"),o.partSm.set(z,Or.plate),o.plates.set(z,x.id),d("panel_off",{id:x.id}),Wi(z,!0),t.setKinematic(z,!0,s.has("ghostplate")&&y.tile),!0}if(x.kind==="part"&&$t(x.id)){const y=x.id;if(Zt(y)){for(const O of u.jointsOf(y))Tt(O.id,"захват");te.calm(y)}const z=hn(y);return Wi(y,!z),z||t.setKinematic(y,!0,!!(o.pieces.get(y)||{}).mate&&!s.has("rambo")),d(z?"drag":"grab",{id:y}),!0}return!1}function Xi(x=null){const y=o.held,z=[...o.carry],O=o.drag;if(!y)return!1;if(wn(),O)return d("drop",{id:y}),!0;const W=o.plates.get(y);if(W&&!x){const X=t.pose(y);if(!(oe.get(W)||{}).hull&&$.seat(W,X.p))return t.remove(y),o.plates.delete(y),d("panel_seat",{id:W}),!0}if(!x&&o.screens.has(y)&&te.seat(y))return!0;o.screens.has(y)&&te.calm(y);const xe=!x&&u.snapPose(y);return xe?(t.setPose(y,xe.p,xe.q,!1),t.velocity(y,[0,0,0]),d("snap",{id:y,to:o.pieces.get(y).mate.id}),!0):(_.eject(z.length?z:[y],"отпущен"),x&&t.velocity(y,x),d(x?"throw":"drop",{id:y}),!0)}function ws(x,y=1){if(!o.held)return!1;const z=o.held;return Xi(Ev(x,o.partSm.get(z)??.3,y))}function Fn(x){const y=Math.cos(x.pitch),z=[-Math.sin(x.yaw)*y,Math.sin(x.pitch),-Math.cos(x.yaw)*y],O=t.half(o.held)||[.2,.2,.2],W=Math.max(...O),xe=Ju.dist+W,X=Math.max(xe*y,En.r+Math.hypot(O[0],O[2])*.75+.05),G=Math.max(x.y+Math.min(...O),x.y+x.eye-Ju.drop+z[1]*xe);return[x.x-Math.sin(x.yaw)*X,G,x.z-Math.cos(x.yaw)*X]}function Er(x,y){const z=x.hinge,O=[x.p[0]-z.at[0],x.p[1]-z.at[1],x.p[2]-z.at[2]],W=S(z,y),xe=Jt(W,O);return{p:[z.at[0]+xe[0],z.at[1]+xe[1],z.at[2]+xe[2]],q:wi(W,x.q||[0,0,0,1])}}function Tr(x,y){const z=o.held,O=t.pose(z),W=Fn(y);if(!O)return wn();const xe=[W[0]-O.p[0],W[2]-O.p[2]],X=Math.hypot(...xe);if(X>Ht.dragFar)return d("drop",{id:z,why:"далеко"}),wn();const G=u.assembly(z).mass,we=Math.min(Ht.drag,X*4),re=X>.02?we/X:0,Ve=[xe[0]*re-O.v[0],xe[1]*re-O.v[2]],Je=Math.hypot(...Ve)*G/x,Ue=Math.min(1,Ht.dragForce/(Je||1));t.impulse(z,[Ve[0]*G*Ue,0,Ve[1]*G*Ue])}function Vs(x,y){o.t+=x;for(const G of o.doors.values()){const we=G.open,re=G.box;!G.want&&G.open>.5&&y&&y.x>re.x0-En.r&&y.x<re.x1+En.r&&y.z>re.z0-En.r&&y.z<re.z1+En.r&&(G.want=1,d("door_blocked",{id:G.id}));const Ve=[...o.slide].filter(([Je,Ue])=>Ue.door===G.id&&t.has(Je)&&C(Je));if(Ve.some(([Je])=>u.jointsOf(Je).some(Ue=>Ue.kind!=="rail"))&&G.want!==G.open&&(G.want=G.open,d("door_welded",{id:G.id})),G.open+=Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/(G.manual&&!St(G.id)?Ht.wheel:Ht.doorTime)),we!==G.open)for(const[Je,Ue]of Ve)t.moveKinematic(Je,m(Ue,G.open),Ue.q);we>.5!=G.open>.5&&t.setStatic(G.box.id,G.open<=.5)}for(const G of o.opens.values()){const we=G.open+Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/Ht.cabTime),re=[];let Ve=!1;for(const[Je,Ue]of o.leaf)Ue.cab===G.id&&t.has(Je)&&E(Je)&&(b(Je)&&(Ve=!0),re.push([Je,Ue,Er(Ue,we)]));if(Ve){G.want=G.open;continue}if(!(y&&we!==G.open&&!s.has("thruleaf")&&re.some(([,Je,Ue])=>pc([y.x,Math.max(Ue.p[1]-Je.h[1],Math.min(Ue.p[1]+Je.h[1],y.y+.6)),y.z],Ue,Je.h)<En.r-.02))){G.open=we;for(const[Je,,Ue]of re)t.moveKinematic(Je,Ue.p,Ue.q)}}if(u.idle(),u.calm(),Ge(),We(),K(x,y),J(y),H(x,y),lt(y),n.climb&&y&&!o.exit){const G=n.portals.find(re=>re.id===n.climb.exit),we=G&&{W:-y.x,E:y.x-n.size[0],S:-y.z,N:y.z-n.size[2]}[G.side];G&&we>.2&&y.y>G.y0-.1&&(o.exit=!0,d("exit",{id:G.id}))}o.held&&y&&(o.drag?Tr(x,y):t.moveKinematic(o.held,_.hold([o.held,...[...o.carry].filter(G=>G!==o.held)],Fn(y)),null));let z=0,O=0;for(const G of o.windows.values())G.broken&&!G.sealed&&(z+=(G.a1-G.a0)*(G.y1-G.y0)*(1-.8*(G.cover||0)));for(const G of n.portals){const we=o.doors.get(G.id);!we||we.open>.5?O+=(G.a1-G.a0)*(G.y1-G.y0):we.cut&&(O+=.4)}const W=2.4*z*o.p,xe=2.4*O*(1-o.p)*.3;if(o.p=Math.max(0,Math.min(1,o.p+(xe-W)*x*8/mt)),z===0&&o.p<1&&!s.has("nolife")&&(o.p=Math.min(1,o.p+Ht.life*x)),o.flow=W,z>0&&o.p>.02)for(const G of o.windows.values()){if(!G.broken||G.sealed)continue;const we=G.box||n.statics.find(re=>re.id===G.id);for(const re of t.bodies()){if(re===o.held||o.anchored.has(re))continue;const Ve=t.pose(re),Je=[Math.max(we.x0,Math.min(Ve.p[0],we.x1)),Math.max(we.y0,Math.min(Ve.p[1],we.y1)),Math.max(we.z0,Math.min(Ve.p[2],we.z1))],Ue=[Je[0]-Ve.p[0],Je[1]-Ve.p[1]+.25,Je[2]-Ve.p[2]],ct=Math.hypot(...Ue)||1,Qe=Ht.pull*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+ct*ct);Qe<Ht.pullMin||(Nt(re)||t.release(re),t.impulse(re,Ue.map(Dt=>Dt/ct*Qe*x*(t.mass(re)||1))),Math.hypot(Je[0]-Ve.p[0],Je[1]-Ve.p[1],Je[2]-Ve.p[2])<Ht.eject&&je(re,G)&&(he(re),o.ejected.push(re),d("ejected",{id:re,window:G.id})))}if(y){const re=[G.at[0]-y.x,G.at[2]-y.z],Ve=Math.hypot(...re)||1,Je=Ht.pull*.35*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+Ve*Ve);y.kx=(y.kx||0)+re[0]/Ve*Je*x,y.kz=(y.kz||0)+re[1]/Ve*Je*x}}for(const G of o.windows.values()){if(G.broken)continue;const we=n.statics.find(re=>re.id===G.id);for(const re of t.bodies()){if(re===o.held)continue;const Ve=t.pose(re),Je=Math.hypot(...Ve.v),Ue=t.aabb(re);if(Je>5&&Ue.x0<we.x1+.05&&Ue.x1>we.x0-.05&&Ue.y0<we.y1&&Ue.y1>we.y0&&Ue.z0<we.z1+.05&&Ue.z1>we.z0-.05){Ne(G.id,"удар "+re);break}}}for(const G of n.hatches){if(!U.has(G.id)&&!s.has("alltrap"))continue;let we=o.hatchOpen.get(G.id)||0;for(const re of t.bodies()){if(re===o.held)continue;const Ve=t.pose(re);Ve.p[0]>G.x0&&Ve.p[0]<G.x1&&Ve.p[2]>G.z0&&Ve.p[2]<G.z1&&Ve.p[1]<.6&&(we||d("hatch_open",{id:G.id,by:re}),we=Math.max(we,.01),(Ve.p[1]<-.05||o.t-(o.hatchSeen?.[re]??o.t)>Ht.hatchBurn)&&(he(re),o.burned.push({id:re,hatch:G.id}),o.flash=Math.max(o.flash,.6),d("burned",{id:re,hatch:G.id})),o.hatchSeen=o.hatchSeen||{},re in o.hatchSeen||(o.hatchSeen[re]=o.t))}y&&y.x>G.x0&&y.x<G.x1&&y.z>G.z0&&y.z<G.z1&&y.y<.1&&(we||d("hatch_open",{id:G.id,by:"player"}),we=Math.max(we,.01),o.deaths++,d("death",{cause:"hatch",id:G.id}),y.respawn&&y.respawn()),we&&(we=Math.min(1,we+x/.35)),we&&we>=1&&![...t.bodies()].some(re=>{const Ve=t.pose(re);return Ve.p[0]>G.x0&&Ve.p[0]<G.x1&&Ve.p[2]>G.z0&&Ve.p[2]<G.z1})&&o.t-(o.hatchClose?.[G.id]??0)>2&&(o.hatchClose=o.hatchClose||{},o.hatchClose[G.id]=o.t,we=0,d("hatch_close",{id:G.id})),o.hatchOpen.set(G.id,we)}if(y){const G=y.input||{},we=Math.abs(G.forward||0)+Math.abs(G.strafe||0)>.1,re=G.forward||0,Ve=G.strafe||0,Je=Math.sin(y.yaw),Ue=Math.cos(y.yaw),ct=[-Je*re+Ue*Ve,-Ue*re-Je*Ve];if(we)for(const Qe of t.bodies()){if(Qe===o.held||(o.partSm.get(Qe)??1)>Ht.light||!Jn(Qe))continue;const Dt=t.aabb(Qe);if(!Dt||Dt.y0>y.y+.6||Dt.y1<y.y+.02||Dt.x0>y.x+.6||Dt.x1<y.x-.6||Dt.z0>y.z+.6||Dt.z1<y.z-.6)continue;const w=t.pose(Qe),V=Math.max(Dt.y0,Math.min(Dt.y1,y.y+.3));if(pc([y.x,V,y.z],w,t.half(Qe),ae(Qe))>En.r+.05)continue;const de=w.p[0]-y.x,ne=w.p[2]-y.z,ee=Math.hypot(de,ne)||1,pe=[de/ee,ne/ee];if(pe[0]*ct[0]+pe[1]*ct[1]<.2)continue;const ve=w.v[0]*pe[0]+w.v[2]*pe[1];ve<Ht.push&&!s.has("nopush")&&t.velocity(Qe,[w.v[0]+pe[0]*(Ht.push-ve),Math.max(w.v[1],.3),w.v[2]+pe[1]*(Ht.push-ve)])}t.setPlayer({x:y.x,y:y.y,z:y.z,h:y.h||En.stand})}const X=t.step(x);if(te.step(),o.kicks.length)for(const G of o.kicks.splice(0))t.has(G.id)&&t.impulseAt(G.id,G.v,G.at);for(const G of t.bodies()){if(G===o.held||o.carry.has(G)&&!o.drag)continue;const we=t.aabb(G);if(!we||we.x0>-.01&&we.z0>-.01&&we.x1<n.size[0]+.01&&we.z1<n.size[2]+.01&&we.y0>-.06&&we.y1<n.size[1]+.01||_.depth(G)<.02)continue;const re=u.assembly(G);!re.world&&!o.ejected.includes(G)&&_.eject(re.ids,"сеть")}for(const G of t.bodies())t.pose(G).p[1]<-3&&(he(G),d("lost",{id:G}));return o.flash=Math.max(0,o.flash-x*2),X}function N(x){const y=n.statics.filter(O=>!(O.kind==="glass"&&(o.windows.get(O.id)||{}).broken)&&!(O.kind==="door"&&(o.doors.get(O.door)||{}).open>.5)&&O.kind!=="note"),z=[];if(!s.has("ghost"))for(const O of t.bodies()){if((O===o.held||o.carry.has(O))&&!s.has("rideheld"))continue;const W=t.aabb(O);W&&z.push(...hc(O,t.pose(O),t.half(O),W,x?x.x:0,x?x.z:0,ae(O)))}for(const O of o.merged)O.bb=O.bb||Ie(O),z.push(...hc(O.id,O,null,O.bb,x?x.x:0,x?x.z:0,O.poly.cells?O.poly:O.poly.faces));return o.extra=z,{col:{boxes:y,circles:[]},extra:z,soft:[]}}const ae=x=>{const y=t.poly(x);return y?y.cells?y:y.faces:null};function Ie(x){const y={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const z of x.poly.faces)for(const O of z.v){const W=fn(x,O);y.x0=Math.min(y.x0,W[0]),y.x1=Math.max(y.x1,W[0]),y.y0=Math.min(y.y0,W[1]),y.y1=Math.max(y.y1,W[1]),y.z0=Math.min(y.z0,W[2]),y.z1=Math.max(y.z1,W[2])}return y}function ye(){return{v:1,room:n.id,t:+o.t.toFixed(3),p:+o.p.toFixed(4),joints:[...o.joints.keys()],cut:[...o.cutProg].map(([x,y])=>[x,+y.toFixed(3)]),panels:[...n.panels.map(x=>x.id),...h.filter(x=>{const y=$.view(x.id);return y.plate!=="on"||y.seated||y.bolts.some(z=>z)}).map(x=>x.id)].map(x=>({id:x,...$.view(x)})),tiles:o.openTiles.slice(),filled:[...o.filled],hulls:[...o.hulls.keys()],screens:te.snapshot(),cables:[...o.cablesCut],cablesNet:Ye.snapshot(),lifts:[...L].map(([x,y])=>[x,+y.y.toFixed(4),y.want]),manual:[...o.doors].filter(([,x])=>x.manual).map(([x])=>x),breakers:[...o.breakers],doors:[...o.doors].map(([x,y])=>[x,y.want]),opens:[...o.opens].map(([x,y])=>[x,y.want]),windows:[...o.windows].filter(([,x])=>x.broken).map(([x])=>x),tanks:[...o.tanks].map(([x,y])=>[x,+y.heat.toFixed(3),y.gone]),hp:Math.round(o.hp),exit:o.exit,cut2:u.snapshot(),notes:p.snapshot(),leaf:[...o.leaf].filter(([x])=>o.pieces.has(x)).map(([x,y])=>[x,y.cab,y.hinge,y.p,y.q]),slide:[...o.slide].filter(([x])=>o.pieces.has(x)),removed:o.removed.slice(),burned:o.burned.slice(),ejected:o.ejected.slice(),plates:[...o.plates],bodies:t.bodies().map(x=>{const y=t.pose(x);return{id:x,p:y.p.map(z=>+z.toFixed(4)),q:y.q.map(z=>+z.toFixed(5)),sleep:y.sleep,free:$t(x)}})}}function Ee(x){if(!x||x.room!==n.id)throw new Error("снимок другой комнаты");o.t=x.t,o.p=x.p;for(const y of[...o.joints.keys()])x.joints.includes(y)||(o.joints.delete(y),t.unjoint(y));o.cutProg=new Map(x.cut);for(const y of x.panels){for(let z=0;z<4;z++)y.bolts[z]&&$.cut(y.id,z,99);y.plate==="off"&&$.take(y.id),y.plate==="off"&&y.seated}for(const y of x.filled||[]){o.filled.add(y),Oe(f.get(y));for(const z of[...o.joints.values()].filter(O=>O.prefab===y))x.joints.includes(z.id)||(o.joints.delete(z.id),t.unjoint(z.id))}o.openTiles=(x.tiles||[]).slice(),be();for(const y of x.hulls||[])ze(y),t.remove("plate:"+y),o.plates.delete("plate:"+y);te.restore(x.screens);for(const[y,z,O]of x.lifts||[]){const W=L.get(y);W&&(W.y=z,W.want=O,t.moveKinematic(y,[W.pt.p[0],z,W.pt.p[2]],[0,0,0,1]))}for(const y of x.manual||[]){const z=o.doors.get(y);z&&(z.manual=!0)}x.cablesNet?Ye.restore(x.cablesNet):(o.cableBreaks=new Map((x.cables||[]).map(y=>[y,[[0,-.16,0]]])),o.cablesCut=new Set(x.cables)),o.breakers=new Map(x.breakers);for(const[y,z]of x.doors){const O=o.doors.get(y);O&&(O.want=O.open=z,t.setStatic(O.box.id,z<=.5))}for(const[y,z]of x.opens){const O=o.opens.get(y);O&&(O.want=O.open=z)}for(const y of x.windows)(x.hulls||[]).includes(y)||Ze(y);for(const[y,z,O]of x.tanks){const W=o.tanks.get(y);W&&(W.heat=z,W.gone=O)}o.removed=x.removed.slice(),o.burned=x.burned.slice(),o.ejected=x.ejected.slice();for(const y of x.removed)t.has(y)&&t.remove(y);for(const[y,z]of x.plates){const O=x.bodies.find(xe=>xe.id===y),W=oe.get(z);!O||!W||(t.addPart({id:y,kind:"plate",shape:"box",h:W.tile?sa(W):W.face[1]==="y"?[un.w/2,.012,un.w/2]:W.face[1]==="x"?[.012,un.w/2,un.w/2]:[un.w/2,un.w/2,.012],p:O.p,q:O.q,mass:3},{}),o.partKind.set(y,"plate"),o.partSm.set(y,Or.plate),o.plates.set(y,z))}u.restoreBodies(x.cut2);for(const y of x.bodies)t.has(y.id)&&(y.free&&t.release(y.id),t.setPose(y.id,y.p,y.q));u.restoreJoints(x.cut2);for(const y of x.bodies)t.has(y.id)&&t.setPose(y.id,y.p,y.q);p.restore(x.notes),We(!0),x.hp!==void 0&&(o.hp=x.hp),o.exit=!!x.exit;for(const y of[...o.leaf.keys()])t.has(y)||o.leaf.delete(y);for(const y of[...o.slide.keys()])t.has(y)||(o.doors.get(o.slide.get(y).door).cut=!0,o.slide.delete(y));for(const[y,z]of x.slide||[])t.has(y)&&o.slide.set(y,z);for(const[y,z,O,W,xe]of x.leaf||[])t.has(y)&&o.leaf.set(y,{cab:z,hinge:O,p:W,q:xe,h:t.half(y)});vt(),d("restored",{bodies:x.bodies.length,joints:x.joints.length})}function Ze(x){const y=o.windows.get(x);y&&(y.broken=!0,y.hp=0,t.setStatic(x,!1))}return{S:o,C:n,phys:t,panels:$,danger:U,weld:(x,y)=>u.weld(x,y),cutter:u,notes:p,shell:_,doorOf:v,anchors:We,standing:Ke,seamLoads:Ot,seamCap:se,fallRule:Rt,burden:k,turnHeld:P,grabbable:$t,heavy:hn,grabInfo:Wt,cutInfo:it,aimGrip:Ae,aimWeld:Te,isScrap:jt,boltAt:(x,y)=>Q(oe.get(x),y),tiles:h,tileOf:x=>f.get(x),monitors:te,screenOn:x=>St(x)&&te.on(x),coverOf:Fe,blowHull:ze,letGo:wn,powered:()=>ht,isOn:St,aim:me,cut:Re,use:et,grab:Hs,drop:Xi,throwHeld:ws,step:Vs,playerCol:N,usable:_t,canGrab:tt,canCut:en,progress:gt,explode:Pe,cutJoint:Tt,toggleDoor:ke,toggleBreaker:T,toggleCab:R,breakWindow:Ne,snapshot:ye,restore:Ee,exposedCables:He,holdPoint:Fn,cableInfo:x=>Ye.info(x,St),cables:Ye,lifts:L,toggleLift:F,crank:Se,liftOf:I}}const C_={lineH:.085};function $r(n){if(n.attributes.aMkHalf)return n;n.computeBoundingBox();const e=n.boundingBox,t=n.attributes.position.count,i=new Float32Array(t*3),s=new Float32Array(t*3),r=(e.max.x-e.min.x)/2,a=(e.max.y-e.min.y)/2,l=(e.max.z-e.min.z)/2,c=(e.max.x+e.min.x)/2,o=(e.max.y+e.min.y)/2,d=(e.max.z+e.min.z)/2;for(let h=0;h<t;h++)i[h*3]=r,i[h*3+1]=a,i[h*3+2]=l,s[h*3]=c,s[h*3+1]=o,s[h*3+2]=d;return n.setAttribute("aMkHalf",new bn(i,3)),n.setAttribute("aMkMid",new bn(s,3)),n}const xd=7,vd=n=>Object.keys(n.attributes).sort().join(",");function P_(n,e=new Set){const t=new Map,i=new Map,s=new WeakMap;let r=!0;function a(v){let S=s.get(v);return S||(S=v.index?v.toNonIndexed():v,s.set(v,S)),S}function l(v,S){let E=t.get(v);if(E&&E.attrs!==vd(S))return null;if(!E){const b=new lp(16,4096,0,v);b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,b.perObjectFrustumCulled=!1,b.sortObjects=!1,b.userData.batch=!0,n.add(b),E={bm:b,attrs:vd(S),geo:new Map,n:0,verts:0,cap:16,vcap:4096},t.set(v,E)}return E}function c(v,S){if(v.n+1>v.cap&&(v.cap*=2,v.bm.setInstanceCount(v.cap)),v.verts+S>v.vcap){for(;v.verts+S>v.vcap;)v.vcap*=2;v.bm.setGeometrySize(v.vcap,0)}}function o(v){if(!v.isMesh||v.isInstancedMesh||v.userData.batch||i.has(v)||Array.isArray(v.material)||!v.geometry)return;const S=v.material.userData&&v.material.userData.mk?$r(a(v.geometry)):a(v.geometry),E=l(v.material,S);if(!E)return;let b=E.geo.get(S);b===void 0?(c(E,S.attributes.position.count),b=E.bm.addGeometry(S),E.geo.set(S,b),E.verts+=S.attributes.position.count):c(E,0);const A=E.bm.addInstance(b);E.n++,i.set(v,{b:E,iid:A,g:S}),e.has("twice")||v.layers.set(xd)}const d=v=>v.traverse(o);function h(v){const S=i.get(v);if(S){if(S.b.bm.deleteInstance(S.iid),S.b.n--,![...i.values()].some(E=>E!==S&&E.g===S.g)){const E=S.b.geo.get(S.g);E!==void 0&&(S.b.bm.deleteGeometry(E),S.b.geo.delete(S.g),S.b.verts-=S.g.attributes.position.count)}i.delete(v),v.layers.set(0)}}const f=v=>v.traverse(h),p=v=>{for(let S=v;S;S=S.parent)if(!S.visible)return!1;return!0};function u(){if(r){n.updateMatrixWorld();for(const[v,S]of i)S.b.bm.setMatrixAt(S.iid,v.matrixWorld),S.b.bm.setVisibleAt(S.iid,p(v))}}function _(){r=!1;for(const v of t.values())v.bm.visible=!1;for(const v of i.keys())v.layers.set(0)}function g(){r=!0;for(const v of t.values())v.bm.visible=!0;if(!e.has("twice"))for(const v of i.keys())v.layers.set(xd);u()}const m=()=>r?[...i.keys()].filter(v=>v.layers.isEnabled(0)).length:0;return{adopt:d,drop:f,sync:u,off:_,on:g,stats:()=>({batches:[...t.values()].filter(v=>v.n>0).length,members:i.size,doubled:m()}),has:v=>i.has(v)}}const fl={move:.012,turn:.02};function k_(n,e=new Set){const t=new Map;let i=0;const s=r=>{i++,n(r[0],r[2])};return{see(r,a){const l=t.get(r);if(!a){l&&(t.delete(r),e.has("stillshadow")||s(l.p));return}if(!l){t.set(r,{p:a.p.slice(),q:a.q.slice()}),e.has("stillshadow")||s(a.p);return}const c=Math.hypot(a.p[0]-l.p[0],a.p[1]-l.p[1],a.p[2]-l.p[2]),o=1-Math.abs(a.q[0]*l.q[0]+a.q[1]*l.q[1]+a.q[2]*l.q[2]+a.q[3]*l.q[3]);c<fl.move&&o<fl.turn*fl.turn/8||(e.has("stillshadow")||(s(l.p),c>.5&&s(a.p)),l.p=a.p.slice(),l.q=a.q.slice())},sweep(r){for(const a of[...t.keys()])if(!r(a)){const l=t.get(a);t.delete(a),e.has("stillshadow")||s(l.p)}},touched:()=>i}}const sn={bevel:0},Bn=Math.PI/2,vc=new An,Vo=new An,hl=new le,L_={wood:9071173,orange:13132830,teal:3112838,white:14276559,steel:11910338,steelDark:4869458,pad:10129258,copper:11036474,yellow:13672480,glass:10470616,O2:3108792,N2:3948356,H2:12071978};function ln(n,e,t){Ds(e[2],n.quaternion),t&&n.quaternion.multiply(vc.set(t[0],t[1],t[2],t[3])),ti(e[0],e[1],e[2],n.position)}function yr(n,e,t){const i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new Zo(i);return s.colorSpace=Nn,s.anisotropy=4,s}function _d(n,e,t,i){const r=Math.round(e*256),a=Math.round(t*256);return yr(r,a,(l,c,o)=>{if(l.fillStyle=i?"#06121a":"#020304",l.fillRect(0,0,c,o),!i||!n)return;const d=C_.lineH*256,h=Math.round(d*.72);l.font=`600 ${h}px ui-monospace, Menlo, monospace`,l.textBaseline="top",l.fillStyle="#ffcf6a",l.fillText(n.title,10,6),l.fillStyle="#9fe3e6",(n.rows||[]).forEach((f,p)=>l.fillText(f,10,6+d*(p+1))),l.fillStyle="rgba(160,230,255,0.05)";for(let f=0;f<o;f+=4)l.fillRect(0,f,c,1)})}function I_(n,e){return yr(Math.round(n*200),Math.round(e*200),(t,i,s)=>{t.fillStyle="#05070a",t.fillRect(0,0,i,s),t.strokeStyle="rgba(190,215,230,0.55)",t.lineWidth=1.5;const r=[i*.56,s*.54];for(let a=0;a<14;a++){const l=a/14*Math.PI*2+Math.sin(a*5)*.2;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[0]+Math.cos(l)*i*.7,r[1]+Math.sin(l)*i*.7),t.stroke()}for(const a of[.08,.17])t.beginPath(),t.arc(r[0],r[1],i*a,0,7),t.stroke()})}function D_(n){return yr(256,360,(e,t,i)=>{e.fillStyle="#e8e0c8",e.fillRect(0,0,t,i),e.fillStyle="rgba(80,60,30,0.15)";for(let l=0;l<18;l++)e.fillRect(14,30+l*18,t-28,1);e.fillStyle="#2a2a33",e.font="15px Georgia, serif";const s=String(n||"").split(" ");let r="",a=34;for(const l of s){const c=r?r+" "+l:l;if(e.measureText(c).width>t-30){if(e.fillText(r,16,a),a+=18,r=l,a>i-12)break}else r=c}a<=i-12&&e.fillText(r,16,a)})}function z_(n){return yr(256,256,(e,t,i)=>{e.fillStyle="#4a4d52",e.fillRect(0,0,t,i),e.strokeStyle="#c9a227",e.lineWidth=10,e.strokeRect(12,12,t-24,i-24),e.fillStyle="#d8b030",e.font="bold 92px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function N_(n,e,{scene:t,lang:i="ru",tier:s={},mut:r=new Set,mk:a=null}={}){const l=lo[n.kit],[c,o,d]=n.size,h=e.texts[i]||e.texts.ru,f=W1([0,0,0],[c,o,d]),p={lamp:Di(13624063,3.2),lampWarm:Di(16765600,3),emerg:Di(16722458,2.6),glowWarm:Di(16756832,4),lampOff:new _n({color:1776671,roughness:.6,metalness:.2})},u=r.has("nichelamp")?{emissive:2303788,emissiveIntensity:1}:{},_={niche:new _n({color:9080982,roughness:.65,metalness:.3,...u}),nicheFrame:new _n({color:11055288,roughness:.45,metalness:.5})},g={...a?{}:X1(f),lamp:p.lamp,emerg:p.emerg,glowWarm:p.glowWarm,..._},m=a?a.levelMats():null,M=a?{tints:a.tints}:{};m&&Object.assign(g,m);const C=new Is,v=P_(C,r);C.userData.room=n.id,t.add(C);const S=[],E=new li(M),b=n.hatches.map(w=>({x0:w.x0,x1:w.x1,y0:-.36,y1:.001,z0:w.z0,z1:w.z1,id:w.id})),A=w=>[...n.portals.filter(V=>V.side===w).map(V=>({a0:V.a0,a1:V.a1,y0:V.y0,y1:V.y1})),...n.windows.filter(V=>V.side===w).map(V=>({a0:V.a0,a1:V.a1,y0:V.y0,y1:V.y1}))],L=l.dado,I=(n.base||n.statics).filter(w=>["floor","ceil","wall","stub"].includes(w.kind));let F=null;function D(w){const V=w&&w.S,j=V?V.openTiles.map(w.tileOf):[],de=new li(M);li.holes=[...n.niches.map(ee=>({...ee})),...b,...j.map(ee=>({...xa(ee),id:ee.id})),...V?[...V.hulls.values()].map(ee=>({...ee.through,id:ee.id})):[]];try{for(const ee of I)ee.kind==="floor"||ee.kind==="stub"&&ee.id.endsWith("_floor")?de.slab("floor",ee.x0,ee.y0,ee.z0,ee.x1,ee.y1,ee.z1,{bevel:0}):ee.kind==="ceil"||ee.kind==="stub"&&ee.id.endsWith("_ceil")?de.slab("ceil",ee.x0,ee.y0,ee.z0,ee.x1,ee.y1,ee.z1,{bevel:0}):(ee.kind==="wall"||ee.kind==="stub")&&de.slab("wall",ee.x0,ee.y0,ee.z0,ee.x1,ee.y1,ee.z1,{bevel:0})}finally{li.holes=null}for(const[ee,pe,ve,De]of[["W","x",.012,d],["E","x",c-.012,d],["S","z",.012,c],["N","z",d-.012,c]]){const fe=j.filter(nt=>nt.side===ee).map(nt=>({a0:nt.u0+.02,a1:nt.u1-.02,y0:0,y1:9,v0:nt.v0,v1:nt.v1})),ce=nt=>{const wt=nt.sort((ot,Lt)=>ot.a0-Lt.a0),kt=[];for(const ot of wt){const Lt=kt[kt.length-1];Lt&&ot.a0<=Lt.a1+.02?(Lt.a1=Math.max(Lt.a1,ot.a1),Lt.y1=Math.max(Lt.y1,ot.y1)):kt.push({...ot})}return kt},Be=A(ee).filter(nt=>nt.y0<L).map(nt=>({...nt,a0:nt.a0-.1,a1:nt.a1+.1,y0:0,y1:L+.1})),st=(nt,wt,kt)=>ce([...nt,...fe.filter(ot=>ot.v0<kt&&ot.v1>wt)]);de.wall("wallDark",pe,ve,0,De,.08,L,.024,st(Be,.08,L)),de.wall("steelDark",pe,ve,0,De,0,.08,.03,st(Be.map(nt=>({...nt,y1:.2})),0,.08)),de.wall("steel",pe,ve,0,De,L,L+.03,.03,st(A(ee).filter(nt=>nt.y0<L+.03).map(nt=>({...nt,a0:nt.a0-.12,a1:nt.a1+.12,y0:0,y1:9})),L,L+.03))}for(const ee of j){const pe=xa(ee),ve=ur(ee),De=.012,fe=w.tileOf(ee.id+".hull"),ce=fe&&V.hulls.has(fe.id);for(const[bt,vn]of[["x",0],["y",1],["z",2]]){const jn=pe[bt+"0"],pn=pe[bt+"1"],ui=(qi,cs)=>{const us={...pe};us[bt+"0"]=qi,us[bt+"1"]=cs,de.slab("niche",us.x0,us.y0,us.z0,us.x1,us.y1,us.z1,{bevel:0})};if(ve[vn]){const qi=ve[vn]>0?jn:pn;ce||ui(qi-De/2,qi+De/2)}else ui(jn,jn+De),ui(pn-De,pn)}if(fe&&!ce){const bt=zs(fe,.004,.02);de.slab("steel",bt.x0,bt.y0,bt.z0,bt.x1,bt.y1,bt.z1,{bevel:0})}const Be=ve.findIndex(bt=>bt),st="xyz"[Be],nt=ve[Be]>0?pe[st+"1"]:pe[st+"0"],wt=["x","y","z"].filter(bt=>bt!==st),kt=.04,ot=.035,Lt=(bt,vn,jn)=>{const pn={...pe};pn[st+"0"]=ve[Be]>0?nt-ot:nt,pn[st+"1"]=ve[Be]>0?nt:nt+ot,pn[bt+"0"]=vn,pn[bt+"1"]=jn,de.slab("nicheFrame",pn.x0,pn.y0,pn.z0,pn.x1,pn.y1,pn.z1,{bevel:0})};for(const bt of wt)Lt(bt,pe[bt+"0"]+De,pe[bt+"0"]+De+kt),Lt(bt,pe[bt+"1"]-De-kt,pe[bt+"1"]-De);if(!ve[1]&&r.has("nichelamp")){const bt={...pe},vn=wt.find(jn=>jn!=="y");bt.y0=pe.y1-De-.016,bt.y1=pe.y1-De,bt[vn+"0"]=pe[vn+"0"]+.05,bt[vn+"1"]=pe[vn+"1"]-.05,bt[st+"0"]=ve[Be]>0?nt-.05:nt+.03,bt[st+"1"]=ve[Be]>0?nt-.03:nt+.05,de.slab("lamp",bt.x0,bt.y0,bt.z0,bt.x1,bt.y1,bt.z1,{bevel:0})}}const ne=de.build(g);ne.userData.room=n.id,F&&(C.remove(F),F.traverse(ee=>{ee.isMesh&&ee.geometry.dispose()})),F=ne,C.add(ne)}D(null);for(let w=l.beam/2;w<c;w+=l.beam)E.box("steelDark",w,o-.06,d/2,.14,.12,d,sn);E.pipe("steel",[.25,o-.22,.2],[.25,o-.22,d-.2],.05,{seg:10}),E.pipe("copper",[.42,o-.18,.2],[.42,o-.18,d-.2],.03,{seg:8});for(const w of n.portals){const de=(w.a0+w.a1)/2,ne=w.a1-w.a0,ee=(ve,De,fe,ce)=>{if(w.along==="z"){const Be=w.side==="W"?.025:c-.025;E.box("orange",Be,De,ve,.05,ce,fe,sn)}else{const Be=w.side==="S"?.025:d-.025;E.box("orange",ve,De,Be,fe,ce,.05,sn)}};ee(w.a0-.12/2,(w.y0+w.y1)/2,.12,w.y1-w.y0),ee(w.a1+.12/2,(w.y0+w.y1)/2,.12,w.y1-w.y0),ee(de,w.y1+.12/2,ne+2*.12,.12);const pe=w.along==="z"?[w.side==="W"?.03:c-.03,w.y0+.3,w.a0-.3]:[w.a0-.3,w.y0+.3,w.side==="S"?.03:d-.03];E.box("emerg",pe[0],pe[1],pe[2],w.along==="z"?.02:.2,.05,w.along==="z"?.2:.02,sn)}for(const w of n.windows){const j=w.side==="W"||w.side==="E"?"z":"x",de={W:0,E:c,S:0,N:d}[w.side],ne=w.side==="W"||w.side==="S"?1:-1,ee=.04,pe=(w.a0+w.a1)/2,ve=w.a1-w.a0,De=(fe,ce,Be,st)=>j==="z"?E.box("steel",de+ne*ee/2,ce,fe,ee,st,Be,sn):E.box("steel",fe,ce,de+ne*ee/2,Be,st,ee,sn);De(w.a0-.06/2,(w.y0+w.y1)/2,.06,w.y1-w.y0+2*.06),De(w.a1+.06/2,(w.y0+w.y1)/2,.06,w.y1-w.y0+2*.06),De(pe,w.y0-.06/2,ve+2*.06,.06),De(pe,w.y1+.06/2,ve+2*.06,.06),De(pe,w.y0-.1,ve+.3,.05)}for(const w of n.statics)w.kind==="screen"&&E.slab("steelDark",w.x0-(w.x1-w.x0>.2?.03:0),w.y0-.03,w.z0-(w.z1-w.z0>.2?.03:0),w.x1+(w.x1-w.x0>.2?.03:0),w.y1+.03,w.z1+(w.z1-w.z0>.2?.03:0),sn),w.kind==="cabinet"&&E.slab(w.mat,w.x0,w.y0,w.z0,w.x1,w.y1,w.z1,sn);for(const w of n.parts)if(w.hinge){const V=w.hinge,j=V.sg;((ne,ee,pe)=>{for(const ve of V.ys){const De=(V.along==="x"?V.at[0]:V.at[2])+ne,fe=V.along==="x"?V.at[2]:V.at[0],ce=fe-j*.036,Be=ce+j*pe;V.along==="x"?E.slab("steel",De-ee/2,V.at[1]+ve-.05,Math.min(ce,Be),De+ee/2,V.at[1]+ve+.05,Math.max(ce,Be),sn):E.slab("steel",Math.min(ce,Be),V.at[1]+ve-.05,De-ee/2,Math.max(ce,Be),V.at[1]+ve+.05,De+ee/2,sn)}})(V.side===0?-.006:.006,.012,.04)}for(const w of n.joints)w.kind==="rivet"&&E.box("steelDark",w.at[0],w.at[1],w.at[2],.05,.05,.05,sn);for(const w of n.fixtures)E.box("steelDark",w.x,w.y-.04,w.z,w.w+.1,.08,w.l+.1,sn);const K=new Set(n.keys.map(w=>w.id)),U=new Map,$=w=>{const V=K.has(w.id)?w.id:K.has(w.prefab)?w.prefab:null;if(!V)return E;U.has(V)||U.set(V,new li(M));const j=U.get(V),de=.002;return{slab:(ne,ee,pe,ve,De,fe,ce,Be)=>{E.slab(ne,ee,pe,ve,De,fe,ce,Be),j.slab(ne,ee-de,pe-de,ve-de,De+de,fe+de,ce+de,Be)}}};for(const w of n.statics){const V=$(w);if(w.kind==="shelf"&&E.slab(w.mat||"steel",w.x0,w.y0,w.z0,w.x1,w.y1,w.z1,{bevel:.006}),w.kind==="button"&&(V.slab("steelDark",w.x0+.03,w.y0,w.z0+.03,w.x1-.03,w.y1-.1,w.z1-.03,sn),V.slab("red",w.x0,w.y1-.1,w.z0,w.x1,w.y1,w.z1,sn)),w.kind==="wheel"){const j=[w.x1-w.x0,w.y1-w.y0,w.z1-w.z0],de=j.indexOf(Math.min(...j)),[ne,ee]=[0,1,2].filter(st=>st!==de),pe=[w.x0,w.y0,w.z0],ve=[w.x1,w.y1,w.z1],De=.035,fe=(st,nt,wt,kt)=>{const ot=pe.slice(),Lt=ve.slice();ot[ne]=st,Lt[ne]=nt,ot[ee]=wt,Lt[ee]=kt,V.slab("yellow",ot[0],ot[1],ot[2],Lt[0],Lt[1],Lt[2],sn)},ce=(pe[ne]+ve[ne])/2,Be=(pe[ee]+ve[ee])/2;fe(pe[ne],ve[ne],pe[ee],pe[ee]+De),fe(pe[ne],ve[ne],ve[ee]-De,ve[ee]),fe(pe[ne],pe[ne]+De,pe[ee],ve[ee]),fe(ve[ne]-De,ve[ne],pe[ee],ve[ee]),fe(ce-.012,ce+.012,pe[ee],ve[ee]),fe(pe[ne],ve[ne],Be-.012,Be+.012)}if(w.kind==="rail"){const j=w.x1-w.x0>w.z1-w.z0?"x":"z",de=w[j+"0"],ne=w[j+"1"],ee=w.draw||"steel",pe=(ve,De,fe,ce)=>j==="x"?V.slab(ee,ve,fe,w.z0,De,ce,w.z1,sn):V.slab(ee,w.x0,fe,ve,w.x1,ce,De,sn);pe(de,ne,w.y1-.05,w.y1),pe(de,ne,w.y0+.48,w.y0+.52);for(let ve=de;ve<=ne-.03+1e-6;ve+=Math.max(.3,(ne-de)/Math.max(1,Math.round((ne-de)/.5))))pe(ve,Math.min(ne,ve+.04),w.y0,w.y1);pe(ne-.04,ne,w.y0,w.y1)}else w.draw&&V.slab(w.draw,w.x0,w.y0,w.z0,w.x1,w.y1,w.z1,w.bevel?{bevel:w.bevel}:sn);if(w.kind==="pipe"){const j={W:[w.off,null],E:[c-w.off,null],S:[null,w.off],N:[null,d-w.off]}[w.side],de=ne=>j[0]!==null?[j[0],w.y,ne]:[ne,w.y,j[1]];E.pipe(w.mat==="copper"?"copper":w.mat,de(w.a0),de(w.a1),w.r,{seg:10});for(let ne=w.a0+.25;ne<w.a1;ne+=1){const ee=de(ne),pe={W:[0,null],E:[c,null],S:[null,0],N:[null,d]}[w.side];pe[0]!==null?E.slab("steelDark",Math.min(pe[0],ee[0]),w.y-.02,ne-.03,Math.max(pe[0],ee[0]),w.y+.02,ne+.03,sn):E.slab("steelDark",ne-.03,w.y-.02,Math.min(pe[1],ee[2]),ne+.03,w.y+.02,Math.max(pe[1],ee[2]),sn)}}}for(const w of n.hatches){const j=b.find(de=>de.id===w.id);E.slab("steel",w.x0-.05,-.004,w.z0-.05,w.x1+.05,.006,w.z0,sn),E.slab("steel",w.x0-.05,-.004,w.z1,w.x1+.05,.006,w.z1+.05,sn),E.slab("steel",w.x0-.05,-.004,w.z0,w.x0,.006,w.z1,sn),E.slab("steel",w.x1,-.004,w.z0,w.x1+.05,.006,w.z1,sn);for(const[de,ne,ee,pe]of[[j.x0,j.x1,j.z0,j.z0+.012],[j.x0,j.x1,j.z1-.012,j.z1],[j.x0,j.x0+.012,j.z0,j.z1],[j.x1-.012,j.x1,j.z0,j.z1]])E.slab("steelDark",de,j.y0,ee,ne,-.004,pe,sn);E.slab("steelDark",j.x0,j.y0,j.z0,j.x1,j.y0+.012,j.z1,sn)}for(const w of n.panels){const V=wa(w),j={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]}[w.face],de=.012;for(const[ne,ee]of[["x",0],["y",1],["z",2]]){const pe=V[ne+"0"],ve=V[ne+"1"],De=(fe,ce)=>{const Be={...V};Be[ne+"0"]=fe,Be[ne+"1"]=ce,E.slab("steelDark",Be.x0,Be.y0,Be.z0,Be.x1,Be.y1,Be.z1,{bevel:0})};if(j[ee]){const fe=j[ee]>0?pe:ve;De(fe-de/2,fe+de/2)}else De(pe,pe+de),De(ve-de,ve)}}const oe=E.build(g);oe.userData.room=n.id,C.add(oe);const Q=new Map;for(const[w,V]of U){const j=V.build(g);j.userData.room=n.id,j.userData.key=w,j.visible=!1,C.add(j),Q.set(w,j)}const Ce=w=>{for(const V of Q.values())V.visible=w},te=new nv(t,{spots:3,points:3});s.spots&&te.setTier(s);const be=new Map;for(const w of n.lights)be.set(w.id,te.add({...w,pos:w.pos.slice(),to:w.to.slice(),reach:30}));for(const w of n.portals){const V={W:[-1.2,w.y1-.2,(w.a0+w.a1)/2],E:[c+1.2,w.y1-.2,(w.a0+w.a1)/2],S:[(w.a0+w.a1)/2,w.y1-.2,-1.2],N:[(w.a0+w.a1)/2,w.y1-.2,d+1.2]}[w.side];te.add({kind:"point",pos:V,color:l.stub.light,power:3,dist:5,reach:30})}if(o>5)for(let w=1.6;w<o-1;w+=3.2)te.add({kind:"point",pos:[c/2,w,d-.25],color:13623551,power:4,dist:6,reach:30});te.add({kind:"point",pos:[c/2,.4,d/2],color:16724e3,power:1.6,dist:9,reach:30,prio:.5,name:"emergency"});const _e=w=>{const V=(n.voids||[]).find(j=>w.x0>=j.x0-.1&&w.x1<=j.x1+.1);return V?(V.z0+V.z1)/2:(w.z0+w.z1)/2},Le=r.has("ductdark")?[]:n.statics.filter(w=>w.kind==="ductlamp").map(w=>te.add({kind:"point",pos:[(w.x0+w.x1)/2,w.y0-.12,_e(w)],color:16738888,power:3.2,dist:3.2,reach:30,prio:5,name:"duct",off:!0})),Oe=w=>!!w&&(n.voids||[]).some(V=>w[0]>V.x0&&w[0]<V.x1&&w[2]>V.z0&&w[2]<V.z1&&w[1]>V.y0-.2&&w[1]<V.y1+.5),ie=new Map;for(const w of n.fixtures){const V=n.lights.find(de=>de.id===w.id),j=new Pt(new Yt(w.w-.06,.02,w.l-.06),V&&V.color===16765600?p.lampWarm:p.lamp);ln(j,[w.x,w.y-.09,w.z]),C.add(j),ie.set(w.id,{m:j,on:j.material})}const ze=new Map,Fe=new Map,Xe=a?null:Pf(),Ge=w=>{if(Fe.has(w))return Fe.get(w);if(a){const ne=a.material(w);return Fe.set(w,ne),ne}const V=L_[w]??(ac[w]?ac[w][1]:9080726),j=["steel","steelDark","O2","N2","H2"].includes(w),de=new _n({color:V,roughness:j?.45:.7,metalness:j?.7:.1,map:j?Xe.metal.map:Xe.paint.map,normalMap:j?Xe.metal.normalMap:Xe.paint.normalMap});return Fe.set(w,de),de},je={wood:["#b98d55","#7d5a30","#d9b27a"],board:["#cbb488","#8f7a52","#e6d4a8"],metal:["#9aa3ab","#5c646c","#dfe6ea"]},mt=new Map;function Ye(w){if(mt.has(w))return mt.get(w);const[V,j,de]=je[w],ne=yr(128,128,(ee,pe,ve)=>{ee.fillStyle=V,ee.fillRect(0,0,pe,ve);let De=7;const fe=()=>(De=De*16807%2147483647,De/2147483647);if(w==="metal")for(let ce=0;ce<260;ce++)ee.fillStyle=fe()<.5?j:de,ee.globalAlpha=.12+fe()*.25,ee.fillRect(fe()*pe,Math.floor(fe()*ve),10+fe()*50,1);else for(let ce=0;ce<420;ce++)ee.fillStyle=fe()<.6?j:de,ee.globalAlpha=.2+fe()*.4,w==="wood"?ee.fillRect(fe()*pe,fe()*ve,1+fe()*2,8+fe()*26):ee.fillRect(fe()*pe,fe()*ve,2+fe()*6,1+fe()*3);ee.globalAlpha=1});return ne&&(ne.wrapS=ne.wrapT=gr,S.push(ne)),mt.set(w,ne),ne}const xt=w=>["steel","steelDark","copper","glass"].includes(w)?"metal":w==="white"?"board":"wood",ht=new Map;function at(w){if(ht.has(w))return ht.get(w);if(a){const de=a.material(w,{cut:!0});return ht.set(w,de),de}const V=Ge(w).clone(),j=Ye(xt(w));return V.onBeforeCompile=de=>{de.uniforms.uCutMap={value:j},de.vertexShader=`attribute float aCut;
varying float vCut;
varying vec2 vCutUv;
`+de.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vCut = aCut; vCutUv = uv;`),de.fragmentShader=`uniform sampler2D uCutMap;
varying float vCut;
varying vec2 vCutUv;
`+de.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if (vCut > 0.5) diffuseColor.rgb = texture2D(uCutMap, vCutUv).rgb;`)},V.customProgramCacheKey=()=>"roomcut",ht.set(w,V),V}function St(w){const V=[],j=[],de=[],ne=[],ee=new It,pe=new le;for(const{poly:De,m:fe}of w){fe&&ee.getNormalMatrix(fe);for(const ce of De.faces){const Be=pe.set(...ce.n);fe&&Be.applyMatrix3(ee).normalize();const st=Be.x,nt=Be.y,wt=Be.z;for(let kt=1;kt+1<ce.v.length;kt++)for(const ot of[ce.v[0],ce.v[kt],ce.v[kt+1]])pe.set(ot[0],ot[1],ot[2]),fe&&pe.applyMatrix4(fe),V.push(pe.x,pe.y,pe.z),j.push(st,nt,wt),de.push(ot[3],ot[4]),ne.push(ce.cut?1:0)}}const ve=new gn;return ve.setAttribute("position",new zt(V,3)),ve.setAttribute("normal",new zt(j,3)),ve.setAttribute("uv",new zt(de,2)),ve.setAttribute("aCut",new zt(ne,1)),ve}const vt=new Map;let Nt=!1;const Tt=new Set;function nn(w){let V;if(w.shape==="cyl"){const de=w.h[0],ne=w.h[1],ee=[new Ni(de,de,ne*2-.1,18,1),new es(de,18,8,0,Math.PI*2,0,Bn),new Ni(.025,.03,.08,10)];ee[1].translate(0,ne-.05,0),ee[2].translate(0,ne+.03,0),V=new gn;const pe=ee.map(ce=>ce.toNonIndexed()),ve=[],De=[],fe=[];for(const ce of pe)ve.push(...ce.attributes.position.array),De.push(...ce.attributes.normal.array),fe.push(...ce.attributes.uv.array);V.setAttribute("position",new zt(ve,3)),V.setAttribute("normal",new zt(De,3)),V.setAttribute("uv",new zt(fe,2))}else{const de=w.h.map(ne=>ne.toFixed(3)).join(",");V=ze.get(de),V||(V=new Yt(w.h[0]*2,w.h[1]*2,w.h[2]*2),V.setAttribute("aCut",new zt(new Float32Array(V.attributes.position.count),1))),ze.set(de,V)}const j=new Pt(V,mc.has(w.kind)?at(w.mat||w.kind):Ge(w.mat||w.kind));return j.castShadow=!0,j.receiveShadow=!0,j.userData.part=w.id,j.userData.prefab=w.prefab,C.add(j),vt.set(w.id,j),j}function We(w,V){const j=w.hinge,de=j.along==="x",ne=de?w.h[0]:w.h[2],ee=w.h[1],pe=j.sg,ve=w.h[de?2:0],De=j.side===0?1:-1,fe=bt=>{const vn=[],jn=[],pn=[];for(const qi of bt){const cs=qi.toNonIndexed();vn.push(...cs.attributes.position.array),jn.push(...cs.attributes.normal.array),pn.push(...cs.attributes.uv.array)}const ui=new gn;return ui.setAttribute("position",new zt(vn,3)),ui.setAttribute("normal",new zt(jn,3)),ui.setAttribute("uv",new zt(pn,2)),ui},ce=(bt,vn,jn,pn,ui,qi)=>{const cs=de?new Yt(pn,ui,qi):new Yt(qi,ui,pn);return cs.translate(de?bt:jn,vn,de?jn:bt),cs},Be=pe*(ve+.004),st=.035,nt=fe([ce(0,ee-st,Be,2*ne,2*st,.008),ce(0,-ee+st,Be,2*ne,2*st,.008),ce(-ne+st,0,Be,2*st,2*ee,.008),ce(ne-st,0,Be,2*st,2*ee,.008)]),wt=new Pt(nt,V.material);wt.castShadow=!1,wt.receiveShadow=!0,V.add(wt);const kt=de?j.at[0]-w.p[0]:j.at[2]-w.p[2];de?j.at[2]-w.p[2]:j.at[0]-w.p[0];const ot=[ce(De*(ne-.07),.05,pe*(ve+.035),.018,.16,.018),ce(De*(ne-.07),.12,pe*(ve+.018),.014,.014,.036),ce(De*(ne-.07),-.02,pe*(ve+.018),.014,.014,.036)];for(const bt of j.ys)ot.push(ce(kt+De*.035,bt,pe*(ve+.004),.06,.09,.006));const Lt=new Pt(fe(ot),Ge("yellow"));Lt.castShadow=!1,Lt.receiveShadow=!0,V.add(Lt)}for(const w of n.parts){const V=nn(w);w.hinge&&We(w,V),v.adopt(V)}const Ke=new Map;for(const w of n.doors){if(n.parts.some(de=>de.prefab===w.id&&de.kind==="door"))continue;const V=w.box,j=new Pt(new Yt(V.x1-V.x0,V.y1-V.y0,V.z1-V.z0),Ge(w.kind==="sealed"?"red":"steelDark"));j.castShadow=!0,j.receiveShadow=!0,j.userData.door=w.id,C.add(j),v.adopt(j),Ke.set(w.id,{m:j,d:w})}const ut=new Map,dt=l.wallT;for(const w of n.portals){const V=w.a1-w.a0,j=w.along==="z"?new Yt(dt+.1,.012,V):new Yt(V,.012,dt+.1),de={W:[-dt/2,(w.a0+w.a1)/2],E:[c+dt/2,(w.a0+w.a1)/2],S:[(w.a0+w.a1)/2,-dt/2],N:[(w.a0+w.a1)/2,d+dt/2]}[w.side],ne=w.y0>0,ee=ne?w.along==="z"?new Yt(.05,.16,V):new Yt(V,.16,.05):j,pe=new Pt(ee,ne?p.lampWarm:Ge("yellow"));pe.receiveShadow=!0,ln(pe,ne?w.along==="z"?[w.side==="W"?.02:c-.02,w.y0-.09,de[1]]:[de[0],w.y0-.09,w.side==="S"?.02:d-.02]:[de[0],.006,de[1]]),C.add(pe),ut.set(w.id,pe)}const se=new _n({color:10470616,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),Ot=new Map;for(const w of n.windows){const V=n.statics.find(de=>de.id===w.id),j=new Pt(new Yt(V.x1-V.x0,V.y1-V.y0,V.z1-V.z0),se);ln(j,[(V.x0+V.x1)/2,(V.y0+V.y1)/2,(V.z0+V.z1)/2]),j.userData.window=w.id,C.add(j),Ot.set(w.id,j)}const pt=yr(512,256,(w,V,j)=>{w.fillStyle="#01030a",w.fillRect(0,0,V,j);for(let de=0;de<260;de++){const ne=Math.random();w.fillStyle=`rgba(${200+ne*55},${210+ne*45},255,${.3+ne*.7})`,w.fillRect(Math.random()*V,Math.random()*j,ne>.92?2:1,ne>.92?2:1)}});for(const w of n.windows){const V=new Pt(new ns((w.a1-w.a0)*3,(w.y1-w.y0)*3),new bs({map:pt,toneMapped:!1})),j=3,de={W:[-j,null],E:[c+j,null],S:[null,-j],N:[null,d+j]}[w.side],ne=(w.a0+w.a1)/2,ee=(w.y0+w.y1)/2,pe=de[0]!==null?[de[0],ee,ne]:[ne,ee,de[1]],ve={W:Bn,E:-Bn,S:0,N:Math.PI}[w.side];ln(V,pe,[0,Math.sin(ve/2),0,Math.cos(ve/2)]),C.add(V)}const lt=new Map;for(const w of n.texts){const V=n.statics.find(fe=>fe.id===w.id)||(n.screenBoxes||[]).find(fe=>fe.id===w.id),j=n.prefabOf[w.id],de=j.wall,ne={W:Bn,E:-Bn,S:0,N:Math.PI}[de],ee=.004,pe={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[de],ve=de==="W"?V.x1:de==="E"?V.x0:(V.x0+V.x1)/2,De=de==="S"?V.z1:de==="N"?V.z0:(V.z0+V.z1)/2;if(w.kind==="screen"){const fe=_d(h[w.key],w.w,w.h,!0),ce=new Pt(new ns(w.w,w.h),new bs({map:fe,toneMapped:!1,color:16777215}));ln(ce,[ve+pe[0]*ee,(V.y0+V.y1)/2,De+pe[1]*ee],[0,Math.sin(ne/2),0,Math.cos(ne/2)]),ce.userData.screen=w.id,C.add(ce),lt.set(w.id,{m:ce,texOn:fe,texOff:_d(null,w.w,w.h,!1),texBad:I_(w.w,w.h),t:w,at:[ve+pe[0]*ee,(V.y0+V.y1)/2,De+pe[1]*ee],yaw:[0,Math.sin(ne/2),0,Math.cos(ne/2)],body:n.parts.some(Be=>Be.id===w.id&&Be.kind==="monitor")?w.id:null,home:[(V.x0+V.x1)/2,(V.y0+V.y1)/2,(V.z0+V.z1)/2]}),fe&&S.push(fe)}else{const fe=D_(h[w.key]),ce=new Pt(new ns(.21,.3),new _n({map:fe,roughness:.9,metalness:0,emissive:2761750,emissiveIntensity:.4}));ln(ce,[ve+pe[0]*ee,(V.y0+V.y1)/2,De+pe[1]*ee],[0,Math.sin(ne/2),0,Math.cos(ne/2)]),ce.userData.note=w.id,C.add(ce),lt.set(w.id,{m:ce,note:!0,t:w})}}const qe=new Map,Rt=new Map;for(const w of n.statics.filter(V=>V.kind==="breaker")){const V=new Pt(new Yt(.05,.16,.05),Ge("red")),j=n.prefabOf[w.prefab],de={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[j.wall],ne=j.wall==="W"?w.x1:j.wall==="E"?w.x0:(w.x0+w.x1)/2,ee=j.wall==="S"?w.z1:j.wall==="N"?w.z0:(w.z0+w.z1)/2;V.userData.base=[ne+de[0]*.04,(w.y0+w.y1)/2,ee+de[1]*.04],V.userData.side=j.wall;const pe=new Pt(new Yt(j.wall==="W"||j.wall==="E"?.005:w.x1-w.x0,.04,j.wall==="W"||j.wall==="E"?w.z1-w.z0:.005),Ge("yellow"));ln(pe,[ne+de[0]*.003,w.y1-.05,ee+de[1]*.003]),C.add(pe),C.add(V),qe.set(w.prefab,V);const ve=new Pt(new Yt(w.x1-w.x0,w.y1-w.y0,w.z1-w.z0),Ge("steelDark"));ln(ve,[(w.x0+w.x1)/2,(w.y0+w.y1)/2,(w.z0+w.z1)/2]),ve.castShadow=!0,ve.receiveShadow=!0,C.add(ve),Rt.set(w.prefab,ve)}const H=new Map;for(const w of n.hatches){const V=z_(w.number),j=new Pt(new Yt(w.x1-w.x0-.02,.03,w.z1-w.z0-.02),new _n({map:V,roughness:.6,metalness:.5}));j.receiveShadow=!0,j.userData.hatch=w.id,C.add(j),H.set(w.id,{m:j,h:w})}const J=new Pt(new ns(.85,.85),p.glowWarm);J.visible=!1,C.add(J);const k={plate:new _n({color:8094344,metalness:.55,roughness:.5,vertexColors:!0}),bolt:new _n({color:11910338,metalness:.8,roughness:.35}),head:new _n({color:2369323,metalness:.4,roughness:.5})};a&&(k.plate=a.material("steel_bare",{vertex:!0}),k.bolt=a.material("steel_bare"),k.head=a.material("steel_bare:dark"));const P=(()=>{const w=un.w,V=.03,j=[[w,w,.018,0,0,.009,8094344]];for(const fe of[-1,1])j.push([w+2*V,V,.004,0,fe*(w/2+V/2),.002,14856732]),j.push([V,w,.004,fe*(w/2+V/2),0,.002,14856732]);const de=[],ne=[],ee=[],pe=[],ve=new Mt;for(const[fe,ce,Be,st,nt,wt,kt]of j){const ot=new Yt(fe,ce,Be).toNonIndexed();ot.translate(st,nt,wt),de.push(...ot.attributes.position.array),ne.push(...ot.attributes.normal.array),pe.push(...ot.attributes.uv.array),ve.set(kt);for(let Lt=0;Lt<ot.attributes.position.count;Lt++)ee.push(ve.r/.48,ve.g/.51,ve.b/.53)}const De=new gn;return De.setAttribute("position",new zt(de,3)),De.setAttribute("normal",new zt(ne,3)),De.setAttribute("uv",new zt(pe,2)),De.setAttribute("color",new zt(ee,3)),De})(),q=(()=>{const w=un.w,V=.035,j=[[w,V,.02,0,w/2-V/2,.01],[w,V,.02,0,-w/2+V/2,.01],[V,w,.02,w/2-V/2,0,.01],[V,w,.02,-w/2+V/2,0,.01]];for(let fe=0;fe<5;fe++)j.push([w-2*V,.022,.012,0,-w/2+V+(fe+.5)*(w-2*V)/5,.012,!0]);const de=[],ne=[],ee=[],pe=[],ve=new Mt(6120555);for(const[fe,ce,Be,st,nt,wt,kt]of j){const ot=new Yt(fe,ce,Be).toNonIndexed();kt&&ot.rotateX(.6),ot.translate(st,nt,wt),de.push(...ot.attributes.position.array),ne.push(...ot.attributes.normal.array),pe.push(...ot.attributes.uv.array);for(let Lt=0;Lt<ot.attributes.position.count;Lt++)ee.push(ve.r/.48,ve.g/.51,ve.b/.53)}const De=new gn;return De.setAttribute("position",new zt(de,3)),De.setAttribute("normal",new zt(ne,3)),De.setAttribute("uv",new zt(pe,2)),De.setAttribute("color",new zt(ee,3)),De})(),Me=new Map,he=w=>{if(w&&w.tile){const V=sa(w),j=V.map(de=>de.toFixed(3)).join();if(!Me.has(j)){const de=new Yt(V[0]*2,V[1]*2,V[2]*2);de.setAttribute("color",new zt(new Float32Array(de.attributes.position.count*3).fill(1),3)),Me.set(j,de)}return Me.get(j)}return w&&w.panel==="vent"?q:P},Pe=(w,V)=>n.panels.find(j=>j.id===V)||w.tileOf(V),Ne={"+y":[-Bn,0],"-y":[Bn,0],"+x":[0,Bn],"-x":[0,-Bn],"+z":[0,0],"-z":[0,Math.PI]},Se=new Map;for(const w of n.panels){const V=new Pt(he(w),k.plate),[j,de]=Ne[w.face],ne=new Un(j,de,0,"YXZ"),ee=new An().setFromEuler(ne),pe={"+y":[0,.003,0],"-y":[0,-.003,0],"+x":[.003,0,0],"-x":[-.003,0,0],"+z":[0,0,.003],"-z":[0,0,-.003]}[w.face];ln(V,[w.x+pe[0],w.y+pe[1],w.z+pe[2]],[ee.x,ee.y,ee.z,ee.w]),V.receiveShadow=!0,V.userData.panel=w.id,C.add(V),v.adopt(V),Se.set(w.id,{m:V,q:[ee.x,ee.y,ee.z,ee.w]})}const ke=new mi(new Ni(un.bolt*.6,un.bolt*.72,.014,6),k.head,Math.max(1,n.panels.length*4));ke.count=n.panels.length*4,C.add(ke);const R=n.tiles||[];R.filter(w=>!w.hull);const T=new mi(new Ni(.017,.021,.012,6),k.head,Math.max(1,R.length*4));T.castShadow=!1,T.frustumCulled=!1,C.add(T);const B=new le(0,1,0),Y=new le;let Z="";function ge(w){const V=w.S,j=`${V.evN}:${V.carveN||0}`;if(j===Z)return;Z=j;let de=0;for(const ne of R){if(ne.hull&&!(V.openTiles.includes(ne.tileOf)&&!V.hulls.has(ne.id)))continue;const ee=w.panels.view(ne.id);if(ee.plate==="on")for(let pe=0;pe<4;pe++){if(ee.bolts[pe])continue;const ve=ia(ne,pe),De=ur(ne);tt.position.copy(ti(ve[0]-De[0]*.014,ve[1]-De[1]*.014,ve[2]-De[2]*.014,hl)),tt.quaternion.copy(Ds(ve[2])).multiply(vc.setFromUnitVectors(B,Y.set(De[0],De[1],De[2]))),tt.scale.setScalar(1),tt.updateMatrix(),T.setMatrixAt(de++,tt.matrix)}}T.count=de,T.instanceMatrix.needsUpdate=!0,me!==(V.carveN||0)&&(me=V.carveN||0,D(w),it=!0)}let me=0;const ue={pad:[new Yt(1,1,1),"pad"],tray:[new Yt(1,1,1),"steelDark"],jbox:[new Yt(1,1,1),"yellow"],tubeC:[new Ni(.5,.5,1,8),"copper"],tubeS:[new Ni(.5,.5,1,8),"steel"]},Te={};for(const w of Object.keys(ue)){const V=new mi(ue[w][0],Ge(ue[w][1]),160);V.frustumCulled=!1,V.castShadow=!1,V.receiveShadow=!0,V.visible=!1,V.count=0,C.add(V),Te[w]=V}function Ae(w){const V={};for(const j of Object.keys(ue))V[j]=0;for(const j of n.parts){if(!j.fill)continue;const de=w.phys.pose(j.id);if(!de)continue;const ne=j.kind==="tube"?j.mat==="copper"?"tubeC":"tubeS":j.kind;if(V[ne]>=160)continue;ln(tt,de.p,de.q);const ee=j.h;if(j.kind==="tube"){const pe=ee.indexOf(Math.max(...ee));pe===0&&tt.quaternion.multiply(Vo.setFromAxisAngle(W,-Bn)),pe===2&&tt.quaternion.multiply(Vo.setFromAxisAngle(Y.set(1,0,0),Bn));const ve=Math.min(...ee)*2;tt.scale.set(ve,Math.max(...ee)*2,ve)}else tt.scale.set(ee[0]*2,ee[1]*2,ee[2]*2);tt.updateMatrix(),Te[ne].setMatrixAt(V[ne]++,tt.matrix)}for(const j of Object.keys(ue))Te[j].count=V[j],Te[j].visible=V[j]>0,V[j]&&(Te[j].instanceMatrix.needsUpdate=!0)}const He=new Map;function $e(w){for(const[V]of w.S.hulls){if(He.has(V))continue;const j=w.S.windows.get(V),de=new Pt(new ns((j.a1-j.a0)*6,(j.y1-j.y0)*6),new bs({map:pt,toneMapped:!1})),ne=3,ee={W:[-ne,null],E:[c+ne,null],S:[null,-ne],N:[null,d+ne]}[j.side],pe=(j.a0+j.a1)/2,ve=(j.y0+j.y1)/2,De={W:Bn,E:-Bn,S:0,N:Math.PI}[j.side];ln(de,ee[0]!==null?[ee[0],ve,pe]:[pe,ve,ee[1]],[0,Math.sin(De/2),0,Math.cos(De/2)]),C.add(de),He.set(V,de)}}const Re={live:new _n({color:12071978,roughness:.5,metalness:.1}),dead:new _n({color:2761252,roughness:.8})};let et=null;function _t(w=new Map,V=[]){et&&(C.remove(et),et.geometry.dispose());const j=new li(a?{tints:{...a.tints,rubber:["mk_cable",12071978]}}:{}),de=(ee,pe,ve)=>Math.abs((ee[0]===pe[0]?ee[0]:ve[0])-ve[0])<.001&&Math.abs((ee[2]===pe[2]?ee[2]:ve[2])-ve[2])<.001&&ve[0]>=Math.min(ee[0],pe[0])-.001&&ve[0]<=Math.max(ee[0],pe[0])+.001&&ve[2]>=Math.min(ee[2],pe[2])-.001&&ve[2]<=Math.max(ee[2],pe[2])+.001;for(const ee of n.cables){const pe=ee.pts,ve=w.get(ee.id)||[];for(let De=1;De<pe.length;De++){const fe=pe[De-1],ce=pe[De],Be=[ce[0]-fe[0],0,ce[2]-fe[2]],st=Math.hypot(Be[0],Be[2])||1,nt=[Be[0]/st,0,Be[2]/st],wt=ve.filter(ot=>de(fe,ce,ot)).map(ot=>(ot[0]-fe[0])*nt[0]+(ot[2]-fe[2])*nt[2]).sort((ot,Lt)=>ot-Lt);let kt=0;for(const ot of[...wt,st+.04]){const Lt=Math.min(st,ot-.04);Lt>kt+.001&&j.pipe("rubber",[fe[0]+nt[0]*kt,fe[1],fe[2]+nt[2]*kt],[fe[0]+nt[0]*Lt,fe[1],fe[2]+nt[2]*Lt],.022,{seg:8}),kt=ot+.04}}}for(const ee of V)ee.a&&ee.b&&j.pipe("rubber",[ee.a[0],ee.a[1]+.03,ee.a[2]],[ee.b[0],ee.b[1]+.03,ee.b[2]],.016,{seg:6});const ne=j.build(a?{mk_cable:m.mk_cable}:{cloth:Re.live});et=ne.children[0]||null,et&&(ne.remove(et),et.castShadow=!1,C.add(et))}_t(),new Xt;const tt=new xn;let jt="",qt="",en=0,it=!1;const Wt=k_((w,V)=>te.touch(w,V),r),gt=[],Et=new _n({color:11121079,roughness:.45,metalness:.3,emissive:2759180,emissiveIntensity:.8}),Zt=Di(16756832,5),$t=Math.max(1,n.joints.filter(w=>w.kind==="hinge").length),hn=Math.max(1,n.joints.filter(w=>w.kind!=="hinge"&&w.kind!=="rivet").length),Jn=new mi(new Ni(.013,.013,.1,10),Ge("yellow"),$t),Wi=new mi(new es(.011,8,6),k.bolt,hn),wn=new mi(new es(.021,12,8),Di(16753722,6),64);for(const w of[Jn,Wi,wn])w.frustumCulled=!1,w.castShadow=!1,w.visible=!1,w.count=0,C.add(w);let Hs=[];const Xi=w=>{Hs=w},ws=120,Fn=new mi(new es(.016,6,4),Di(16760944,9),ws);Fn.frustumCulled=!1,Fn.castShadow=!1,Fn.visible=!1,Fn.count=0,C.add(Fn);function Er(w){const V=w.S;let j=0;for(const de of V.sparks){const ne=V.t-de.t;if(!(ne<0||ne>.9))for(let ee=0;ee<de.n&&j<ws;ee++){const pe=Be=>{const st=Math.sin((ee+1)*12.9898+de.seed*78.233+Be*37.719)*43758.5453;return st-Math.floor(st)},ve=pe(0)*Math.PI*2,De=.6+pe(1)*2.2,fe=-.5+pe(2)*2.6,ce=.35+pe(3)*.55;ne>ce||(ln(tt,[de.at[0]+Math.cos(ve)*De*ne,de.at[1]+fe*ne-4.9*ne*ne,de.at[2]+Math.sin(ve)*De*ne],null),tt.scale.setScalar(1.2-ne/ce),tt.updateMatrix(),Fn.setMatrixAt(j++,tt.matrix))}}Fn.count=j,Fn.visible=j>0,j&&(Fn.instanceMatrix.needsUpdate=!0)}function Tr(w,V){const j=(pe,ve,De,fe,ce)=>{ln(tt,De,fe),tt.scale.setScalar(ce),tt.updateMatrix(),pe.setMatrixAt(ve,tt.matrix)};let de=0,ne=0,ee=0;for(const pe of w.S.joints.values())Tt.has(pe.prefab)||(pe.kind==="hinge"&&de<$t?j(Jn,de++,w.cutter.worldAt(pe),null,1):pe.kind==="dowel"&&ne<hn&&j(Wi,ne++,w.cutter.worldAt(pe),null,1));for(const pe of Hs)ee<64&&j(wn,ee++,pe.at,null,pe.hot?1.35+.25*Math.sin(V*9):.85);for(const[pe,ve]of[[Jn,de],[Wi,ne],[wn,ee]])pe.count=ve,pe.visible=ve>0,ve&&(pe.instanceMatrix.needsUpdate=!0)}const Vs=new es(.0075,8,6),N=480,ae=96,Ie=new mi(Vs,Et,N),ye=new mi(new es(.006,6,4),Zt,ae);for(const w of[Ie,ye])w.frustumCulled=!1,w.castShadow=!1,w.visible=!1,w.count=0,C.add(w);const Ee=480,Ze=new mi(new Yt(1,1,1),Di(5832602,4),Ee),x=Di(13623551,2.2),y=Ze.material;Ze.frustumCulled=!1,Ze.castShadow=!1,Ze.visible=!1,Ze.count=0,C.add(Ze);const z=new le,O=new le,W=new le(0,0,1),xe=new le,X={ok:{k:.0075,dash:0,gap:0},short:{k:.0035,dash:.018,gap:.016}};let G="";function we(w){const V=w.cutter.preview?w.cutter.preview():null,j=V&&w.phys.pose(V.id),de=X[V&&V.ok?"ok":"short"];let ne=0;const ee=(pe,ve)=>{const De=pe.distanceTo(ve);De<1e-4||ne>=Ee||(tt.position.copy(pe).add(ve).multiplyScalar(.5),tt.quaternion.setFromUnitVectors(W,xe.copy(ve).sub(pe).normalize()),tt.scale.set(de.k,de.k,De),tt.updateMatrix(),Ze.setMatrixAt(ne++,tt.matrix))};if(j)for(const[pe,ve]of V.plan){const De=fn(j,pe),fe=fn(j,ve);if(ti(De[0],De[1],De[2],z),ti(fe[0],fe[1],fe[2],O),!de.dash){ee(z,O);continue}const ce=z.distanceTo(O),Be=de.dash+de.gap,st=z.clone(),nt=O.clone();for(let wt=0;wt<ce&&ne<Ee;wt+=Be)ee(z.copy(st).lerp(nt,wt/ce),O.copy(st).lerp(nt,Math.min(ce,wt+de.dash)/ce))}Ze.material=V&&V.ok?y:x,G=ne?V.ok?"ok":"short":"",Ze.count=ne,Ze.visible=ne>0,ne&&(Ze.instanceMatrix.needsUpdate=!0)}function re(w){const V=w.S;for(const[De,fe]of V.pieces)if(!vt.has(De)){const ce=new Pt(St([{poly:fe.poly}]),at(fe.mat));ce.castShadow=!0,ce.receiveShadow=!0,ce.userData.part=De,ce.userData.prefab=fe.prefab,ce.userData.piece=!0,C.add(ce),v.adopt(ce),vt.set(De,ce)}for(const[De,fe]of vt)fe.userData.piece&&!V.pieces.has(De)&&(v.drop(fe),C.remove(fe),fe.geometry.dispose(),vt.delete(De));if(V.merged.length!==en){en=V.merged.length,it=!0;for(const ce of gt.splice(0))C.remove(ce),ce.geometry.dispose();const De=new Map,fe=new xn;for(const ce of V.merged){ln(fe,ce.p,ce.q),fe.updateMatrix();const Be=at(ce.mat);De.has(Be)||De.set(Be,[]),De.get(Be).push({poly:ce.poly,m:fe.matrix.clone()})}for(const[ce,Be]of De){const st=new Pt(St(Be),ce);st.receiveShadow=!0,st.castShadow=!0,C.add(st),gt.push(st)}}const j=(De,fe,ce)=>{tt.position.copy(ti(ce[0],ce[1],ce[2],hl)),tt.quaternion.identity(),tt.scale.setScalar(1),tt.updateMatrix(),De.setMatrixAt(fe,tt.matrix)};let de=0;const ne=(De,fe)=>{const ce=w.phys.pose(De);if(ce)for(let Be=0;Be<fe.length;Be++){const st=fe[Be],nt=fe[Be+1]||st,wt=Math.hypot(st[0]-nt[0],st[1]-nt[1],st[2]-nt[2]),kt=Math.max(1,Math.round(wt/.004));for(let ot=0;ot<kt&&de<N;ot++)j(Ie,de++,fn(ce,[0,1,2].map(Lt=>st[Lt]+(nt[Lt]-st[Lt])*ot/kt)))}};for(const[,De]of V.beads)ne(De.a,De.pts);Ie.count=de,Ie.visible=de>0,de&&(Ie.instanceMatrix.needsUpdate=!0),de=0;const ee=V.stroke,pe=V.weld,ve=ee?w.phys.pose(ee.id):pe?w.phys.pose(pe.a):null;if(we(w),ee&&ve){const De=Math.max(1,Math.ceil(ee.path.length/ae));for(let fe=0;fe<ee.path.length&&de<ae;fe+=De)j(ye,de++,fn(ve,ee.path[fe]))}else if(pe&&ve)for(const De of pe.path)de<ae&&j(ye,de++,fn(ve,De));ye.count=de,ye.visible=de>0,de&&(ye.instanceMatrix.needsUpdate=!0)}function Ve(w,V,j,de){const ne=w.S,ee=w.phys;re(w),Tr(w,V),Er(w),ge(w),Ae(w),$e(w);for(const[fe,ce]of lt)if(ce.body){const Be=ee.pose(fe);if(!Be){ce.m.visible=!1;continue}ce.m.visible=!Tt.has(fe);const st=fn(Be,[0,1,2].map(ot=>ce.at[ot]-ce.home[ot])),nt=new An(...Be.q).multiply(Vo.set(...ce.yaw));ln(ce.m,st,[nt.x,nt.y,nt.z,nt.w]);const wt=ne.screens.get(fe),kt=wt&&wt.broken?"b":w.screenOn(fe)?"1":"0";ce.st!==kt&&(ce.st=kt,ce.m.material.map=kt==="b"?ce.texBad:kt==="1"?ce.texOn:ce.texOff,ce.m.material.needsUpdate=!0)}for(const fe of w.notes.ids()){const ce=lt.get(fe),Be=w.notes.pose(fe);if(ce)if(ne.noteHeld===fe&&j&&de){const st=Math.cos(de.pitch),nt=[-Math.sin(de.yaw)*st,Math.sin(de.pitch),-Math.cos(de.yaw)*st],wt=[Math.cos(de.yaw),0,-Math.sin(de.yaw)],kt=new An().setFromEuler(new Un(de.pitch,de.yaw,0,"YXZ"));ce.m.visible=!0,ln(ce.m,[0,1,2].map(ot=>j[ot]+nt[ot]*.5+wt[ot]*.16-(ot===1?.14:0)),[kt.x,kt.y,kt.z,kt.w])}else ce.m.visible=!!Be&&!Tt.has(fe),Be&&ln(ce.m,Be.p,Be.q)}for(const[fe,ce]of vt){const Be=ee.pose(fe);if(!Be||Tt.has(ce.userData.prefab)){ce.visible=!1;continue}ce.visible=!0,ln(ce,Be.p,Be.q)}for(const[fe]of ne.plates)if(!vt.has(fe)){const ce=new Pt(he(Pe(w,ne.plates.get(fe))),k.plate);ce.castShadow=!0,C.add(ce),v.adopt(ce),vt.set(fe,ce),ce.userData.part=fe,ce.userData.plateLocal=!0}for(const[fe,ce]of vt)if(ce.userData.plateLocal){const Be=ee.pose(fe);if(!Be){v.drop(ce),C.remove(ce),vt.delete(fe);continue}const st=Pe(w,ne.plates.get(fe));if(st.tile){ce.visible=!0,ln(ce,Be.p,Be.q);continue}const nt=Se.get(st.id).q,wt=new An(...Be.q).multiply(Vo.set(...nt));ce.visible=!0,ln(ce,Be.p,[wt.x,wt.y,wt.z,wt.w])}for(const[fe,{m:ce,d:Be}]of Ke){const st=ne.doors.get(fe),nt=Be.box,wt=st.open*((Be.along==="z"?nt.z1-nt.z0:nt.x1-nt.x0)-.1);ln(ce,[(nt.x0+nt.x1)/2+(Be.along==="x"?wt:0),(nt.y0+nt.y1)/2,(nt.z0+nt.z1)/2+(Be.along==="z"?wt:0)])}for(const[fe,ce]of Ot)ce.visible=!ne.windows.get(fe).broken;const pe=[...w.powered()].sort().join(",")+"|"+[...ne.breakers].map(([fe,ce])=>fe+ce).join(",");if(pe!==jt){jt=pe;for(const[fe,ce]of be)ce.off=Nt||!w.isOn(fe);for(const[fe,ce]of ie)ce.m.material=w.isOn(fe)?ce.on:p.lampOff;for(const[fe,ce]of lt)!ce.note&&!ce.body&&(ce.m.material.map=w.isOn(fe)?ce.texOn:ce.texOff,ce.m.material.needsUpdate=!0);for(const[fe,ce]of qe){const Be=ne.breakers.get(fe)?-.5:.5,st=ce.userData.side;ln(ce,ce.userData.base,st==="W"||st==="E"?[0,0,Math.sin(Be/2),Math.cos(Be/2)]:[Math.sin(Be/2),0,0,Math.cos(Be/2)])}}const ve=JSON.stringify([[...ne.cableBreaks||[]],(ne.cableLinks||[]).length]);ve!==qt&&(qt=ve,_t(ne.cableBreaks||new Map,ne.cableLinks||[]));for(const[fe,{m:ce,h:Be}]of H){const st=ne.hatchOpen.get(fe)||0,nt=Be.x0+.01,wt=st*1.75,kt=(Be.x0+Be.x1)/2,ot=(Be.z0+Be.z1)/2,Lt=(Be.x1-Be.x0)/2,bt=[0,0,Math.sin(-wt/2),Math.cos(-wt/2)];if(ln(ce,[nt+Math.cos(wt)*Lt,-.016-Math.sin(wt)*Lt,ot],bt),w.danger.has(fe)){J.visible=st>.05;const vn=new An().setFromEuler(new Un(-Bn,0,0));ln(J,[kt,-.34,ot],[vn.x,vn.y,vn.z,vn.w])}}let De=0;for(const fe of n.panels){const ce=w.panels.view(fe.id),Be=Se.get(fe.id);Be.m.visible=ce.plate==="on";for(let st=0;st<4;st++){const nt=ce.plate==="on"&&!ce.bolts[st],wt=lc(fe,st),[kt,ot]=Ne[fe.face],Lt={"+y":[0,1,0],"-y":[0,-1,0],"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]}[fe.face],bt=.0075;tt.position.copy(ti(wt[0]+Lt[0]*bt,wt[1]+Lt[1]*bt,wt[2]+Lt[2]*bt,hl)),tt.quaternion.copy(Ds(wt[2])).multiply(vc.setFromEuler(new Un(kt+Bn,ot,0,"YXZ"))),tt.scale.setScalar(nt?1:1e-4),tt.updateMatrix(),ke.setMatrixAt(De++,tt.matrix)}}if(ke.instanceMatrix.needsUpdate=!0,te.spots.some(fe=>fe.castShadow&&fe.visible)){for(const[fe,ce]of vt)ce.castShadow&&Wt.see(fe,ce.visible?ee.pose(fe):null);Wt.sweep(fe=>vt.has(fe)||fe.startsWith("door:")||fe.startsWith("lid:"));for(const[fe]of Ke){const ce=ne.doors.get(fe),Be=ce.box;Wt.see("door:"+fe,{p:[(Be.x0+Be.x1)/2+ce.open*(Be.x1-Be.x0),0,(Be.z0+Be.z1)/2+ce.open*(Be.z1-Be.z0)],q:[0,0,0,1]})}for(const[fe,{h:ce}]of H)Wt.see("lid:"+fe,{p:[(ce.x0+ce.x1)/2,-(ne.hatchOpen.get(fe)||0),(ce.z0+ce.z1)/2],q:[0,0,0,1]});it&&(it=!1,r.has("stillshadow")||te.touch(c/2,d/2))}if(v.sync(),Le.length&&!Nt){const fe=Oe(j)?Le.map(ce=>[Math.hypot(ce.pos[0]-j[0],ce.pos[1]-j[1],ce.pos[2]-j[2]),ce]).sort((ce,Be)=>ce[0]-Be[0]).slice(0,3).map(ce=>ce[1]):[];for(const ce of Le)ce.off=!fe.includes(ce)}te.update(j?j[0]:c/2,j?j[2]:d/2,V)}function Je(){const w=new Map,V=(j,de)=>{de&&(w.has(j)||w.set(j,[]),w.get(j).push(de))};for(const j of n.keys){j.portal&&(V(j.id,(Ke.get(j.id)||{}).m),V(j.id,ut.get(j.id)));for(const[ce,Be]of vt)Be.userData.prefab===j.id&&V(j.id,Be);const de=lt.get(j.id);de&&V(j.id,de.m);const ne=H.get(j.id);ne&&V(j.id,ne.m);const ee=Ot.get(j.id);ee&&V(j.id,ee);const pe=qe.get(j.id);pe&&V(j.id,pe);const ve=Se.get(j.id);ve&&V(j.id,ve.m);const De=Rt.get(j.id);De&&V(j.id,De);const fe=Q.get(j.id);fe&&fe.traverse(ce=>{ce.isMesh&&V(j.id,ce)})}return w}function Ue(){let w=0,V=0;return C.traverse(j=>{if(j.isMesh&&j.visible&&!j.userData.batch){V++;const de=j.geometry,ne=de.index?de.index.count/3:de.attributes.position.count/3;w+=j.isInstancedMesh?ne*j.count:ne}}),{tris:Math.round(w),meshes:V,plan:G,planN:Ze.count,...v.stats()}}function ct(){t.remove(C),C.traverse(w=>{w.isMesh&&w.geometry.dispose()});for(const w of S)w.dispose();for(const w of[...te.spots,...te.points])t.remove(w),w.target&&t.remove(w.target),w.shadow&&w.shadow.map&&w.shadow.map.dispose()}function Qe(){Nt=!0;for(const w of te.defs)w.off=!0;C.traverse(w=>{w.isMesh&&w.material&&(w.material.isMeshBasicMaterial||w.material.userData.unlit)&&(w.visible=!1)}),oe.traverse(w=>{w.isMesh&&w.material.userData.unlit&&(w.visible=!1)})}function Dt(w){for(const V of w){Tt.add(V);for(const j of Je().get(V)||[])j.visible=!1,j.userData.gateHidden=!0}}return{group:C,staticGroup:oe,pool:te,update:Ve,keyMeshes:Je,stats:Ue,dispose:ct,marks:Xi,shade:Wt,partMesh:vt,mats:g,darken:Qe,hide:Dt,batch:v,idOnly:Ce}}const bi={cutter:'<svg viewBox="0 0 40 40"><path d="M8 26 L22 12 L28 18 L14 32 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 10 l6 -4 M30 14 l6 -2 M24 6 l2 -4" stroke="#ffb060" stroke-width="2.4" stroke-linecap="round"/></svg>',jump:'<svg viewBox="0 0 40 40"><path d="M20 30 V10 M11 18 L20 9 L29 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',crouch:'<svg viewBox="0 0 40 40"><path d="M20 9 V29 M11 21 L20 30 L29 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 34 H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',kick:'<svg viewBox="0 0 40 40"><path d="M12 8 L16 22 L28 26 L30 31 L14 31 L8 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M31 14 l4 -3 M32 19 h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 40 40"><path d="M14 11 V29 M26 11 V29" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 40 40"><path d="M9 16 V9 H16 M24 9 H31 V16 M31 24 V31 H24 M16 31 H9 V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 40 40"><path d="M12 22 V12 a2.5 2.5 0 0 1 5 0 V20 V9 a2.5 2.5 0 0 1 5 0 V20 V11 a2.5 2.5 0 0 1 5 0 V22 V16 a2.5 2.5 0 0 1 5 0 V25 c0 6 -4 10 -10 10 h-2 c-4 0 -7 -2 -9 -6 l-4 -7 a2.4 2.4 0 0 1 4 -2.5 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',use:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="3.5" fill="currentColor"/></svg>',throwI:'<svg viewBox="0 0 40 40"><path d="M9 30 Q14 12 31 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7 L32 10 L28 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',put:'<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 V31 M15 27 L20 32 L25 27 M8 35 H32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},U_=`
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
`;function Tn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function bd(n,e,t,i){const s=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 ${2*n+i+2} ${2*n+i+2}"><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="rgba(223,230,238,.18)"/><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="${t}" stroke-dasharray="${(s*e).toFixed(1)} ${s.toFixed(1)}" stroke-linecap="round"/></svg>`}function F_(n,e,{sim:t=null}={}){if(!document.getElementById("thud-css")){const r=Tn("style");r.id="thud-css",r.textContent=U_,document.head.appendChild(r)}const i=Tn("div");if(i.id="thud",t){const[r,a,l,c]=t;for(const[o,d]of[["l",r],["r",a],["b",l],["t",c]])n.style.setProperty("--sim-"+o,d+"px")}const s={cut:Tn("div","tbn cut",bi.cutter),jmp:Tn("div","tbn jmp",bi.jump),cro:Tn("div","tbn cro",bi.crouch),kck:Tn("div","tbn kck",bi.kick),pz:Tn("div","tbn pz",bi.pause),ghost:Tn("div","ghost"),ctx:Tn("div","ctx")};s.cut.dataset.act="cutter",s.jmp.dataset.act="jump",s.cro.dataset.act="crouch",s.kck.dataset.act="kick",s.pz.dataset.act="pause";for(const[r,a]of[["fire",s.cut],["jump",s.jmp],["crouch",s.cro],["kick",s.kck],["pause",s.pz]])a.dataset.key=r,a.classList.add("tb");return i.append(s.ghost,s.ctx,s.kck,s.cro,s.jmp,s.cut,s.pz),n.appendChild(i),{hud:i,E:s}}const dr={key:"drift.mob.v1",def:{sens:1,inv:!1,k:1,op:.9,mir:!1,txt:1},lim:{sens:[.4,2.5],k:[.85,1.3],op:[.35,1],txt:[.9,1.5]}};function yd(n){const e={...dr.def};try{const t=JSON.parse(n&&n.getItem(dr.key)||"null");if(t&&typeof t=="object")for(const i of Object.keys(e))typeof t[i]==typeof e[i]&&(e[i]=t[i])}catch{}for(const[t,[i,s]]of Object.entries(dr.lim))e[t]=Math.max(i,Math.min(s,+e[t]||dr.def[t]));return e}const zn={radius:56,deadIn:.12,deadOut:.08,runOn:.92,runOff:.8,runHold:.25,look:1.6,accel:.6,accelV:1500,ladderCone:.6,dbl:.3},Md="drift.mob.tut.v1",Br=["move","look","jump","crouch","use"];function O_(n,e,{input:t,onPause:i,onFull:s=null,haptic:r=()=>{},store:a=null,sim:l=null,mut:c=[]}={}){const o=new Set(c),{hud:d,E:h}=F_(n,e,{sim:o.has("nosafe")?null:l}),f=Tn("div","szone",'<div class="stick"></div>'),p=Tn("div","stk","<i></i>"),u=p.firstChild;h.ghost.remove(),d.prepend(f),d.appendChild(p);const _=Tn("div","",bd(43,0,"#ffb060",4)).firstChild;_.setAttribute("class","hr"),h.cut.appendChild(_);const g=_.lastChild,m=2*Math.PI*43,M=Tn("span","tag");M.hidden=!0,h.cro.appendChild(M);const C=Tn("div","hpb","<i></i>");d.appendChild(C);const v=Tn("div","tbn fsb off",bi.full);v.dataset.act="full",v.dataset.key="full",v.classList.add("tb"),d.appendChild(v);const S=We=>{We.stopPropagation(),We.cancelable&&We.preventDefault(),!v.classList.contains("off")&&s&&s()};v.addEventListener("pointerdown",We=>{We.stopPropagation(),t.setDevice("touch"),We.cancelable&&We.preventDefault()}),v.addEventListener("pointerup",S),v.addEventListener("click",S);let E=yd(a);const b=()=>{o.has("noset")||(d.style.setProperty("--k",o.has("smallbtn")?.5:E.k),d.style.setProperty("--op",E.op),n.style.setProperty("--txt",E.txt),d.classList.toggle("mir",!!E.mir),n.classList.toggle("mir",!!E.mir))};b();const A={act:"",text:"",hold:!1,ring:0,held:!1,ladder:!1,heat:0,over:!1,kickCd:0,slow:1,hp:1},L=new Map,I={downs:0,cancels:0,roles:{}};let F=!1,D=!1,K=-1,U=-1,$=!1,oe=[0,0];const Q=()=>performance.now()/1e3,Ce=(We,Ke)=>{try{We.setPointerCapture(Ke)}catch{}};function te(We){let Ke=(We.x-We.ox)/zn.radius,ut=(We.y-We.oy)/zn.radius,dt=Math.hypot(Ke,ut);dt>1&&(Ke/=dt,ut/=dt,dt=1),u.style.transform=`translate(${(Ke*zn.radius).toFixed(1)}px, ${(ut*zn.radius).toFixed(1)}px)`,!$&&dt>zn.deadIn?$=!0:$&&dt<zn.deadOut&&($=!1),o.has("nodead")&&($=dt>0);const se=$?Math.min(1,(dt-zn.deadOut)/(1-zn.deadOut))/Math.max(dt,1e-6):0;let Ot=Ke*se*dt,pt=-ut*se*dt;A.ladder&&Math.abs(Ot)<zn.ladderCone&&!o.has("noladdersnap")&&(Ot=0),oe=[Ot,pt];const lt=Q();dt>=zn.runOn?U<0&&(U=lt):dt<zn.runOff&&(U=-1);const qe=U>=0&&lt-U>=zn.runHold&&!o.has("norun");p.classList.toggle("run",qe),t.stick(Ot,pt,qe)}function be(){$=!1,U=-1,oe=[0,0],t.stick(0,0,!1),p.classList.remove("on","run"),u.style.transform=""}function _e(We,Ke,ut){const dt=Q(),se=Math.max(.001,dt-We.t),Ot=Ke-We.x,pt=ut-We.y,lt=Math.hypot(Ot,pt)/se,qe=1+zn.accel*Math.min(1,lt/zn.accelV),Rt=zn.look*E.sens*qe*(o.has("noslow")?1:A.slow);t.look(Ot*Rt,(E.inv?-pt:pt)*Rt),at+=Math.abs(Ot)+Math.abs(pt),We.t=dt}function Le(We,Ke,ut){if(We.pointerType==="mouse"||o.has("onefinger")&&L.size)return;t.setDevice("touch"),I.downs++,I.roles[Ke]=(I.roles[Ke]||0)+1;const dt={role:Ke,el:ut,x:We.clientX,y:We.clientY,t:Q(),ox:We.clientX,oy:We.clientY};if(L.set(We.pointerId,dt),ut&&Ce(ut,We.pointerId),Ke==="stick"){const se=innerWidth,Ot=innerHeight,pt=64;dt.ox=Math.max(pt+20,Math.min(se-pt-20,We.clientX)),dt.oy=Math.max(pt+20,Math.min(Ot-pt-20,We.clientY)),p.style.left=dt.ox+"px",p.style.top=dt.oy+"px",p.classList.add("on"),te(dt)}if(Ke==="cutter"&&(t.hold("cutter",!0),h.cut.classList.add("on")),Ke==="jump"&&(t.press("jump"),ze(h.jmp)),Ke==="kick"&&(t.press("kick"),ze(h.kck),r("kick")),Ke==="crouch"){const se=Q();D?(D=!1,F=!1):F&&K>=0&&se-K<zn.dbl&&!o.has("nocrawl")?D=!0:F=!F,K=se,t.hold("crouch",F),t.hold("crawl",D),Fe()}Ke==="pause"&&i&&i(),Ke==="use"&&(Ye.used=!0,A.hold?t.hold("interactHold",!0):t.press("interact"),ut.classList.add("on")),(Ke==="grab"||Ke==="put")&&(t.press("grab"),Ke==="put"&&r("throw")),Ke==="throw"&&(t.press("throw"),t.hold("throwHold",!0),r("throw")),Ke==="off"&&t.press("jump"),We.preventDefault()}function Oe(We){const Ke=L.get(We.pointerId);if(Ke){if(Ke.role==="stick"){Ke.x=We.clientX,Ke.y=We.clientY,te(Ke);return}(Ke.role==="look"||Ke.role==="cutter")&&(_e(Ke,We.clientX,We.clientY),Ke.x=We.clientX,Ke.y=We.clientY)}}function ie(We){const Ke=L.get(We.pointerId);Ke&&(We.type==="pointercancel"&&I.cancels++,L.delete(We.pointerId),Ke.role==="stick"&&be(),Ke.role==="cutter"&&(t.hold("cutter",!1),h.cut.classList.remove("on")),Ke.role==="use"&&(t.hold("interactHold",!1),Ke.el&&Ke.el.classList.remove("on")),Ke.role==="throw"&&t.hold("throwHold",!1))}function ze(We){We.classList.add("on"),setTimeout(()=>We.classList.remove("on"),140)}function Fe(){M.hidden=!(F||D),M.textContent=e(D?"mob.tag.crawl":"mob.tag.crouch"),h.cro.classList.toggle("on",F||D)}f.addEventListener("pointerdown",We=>Le(We,"stick",f));for(const[We,Ke]of[[h.cut,"cutter"],[h.jmp,"jump"],[h.cro,"crouch"],[h.kck,"kick"],[h.pz,"pause"]])We.addEventListener("pointerdown",ut=>{ut.stopPropagation(),Le(ut,Ke,We)});addEventListener("pointerdown",We=>{We.pointerType!=="touch"||L.has(We.pointerId)||(t.setDevice("touch"),!(We.target.closest&&We.target.closest("#thud .szone, #thud .tbn, #thud .pill, #thud .tut, .panel, .mscr, button, a, input"))&&(!n.classList.contains("mob")||n.classList.contains("paused")||Le(We,"look",null)))},!0),addEventListener("pointermove",Oe,!0),addEventListener("pointerup",ie,!0),o.has("nocancel")||addEventListener("pointercancel",ie,!0);const Xe=()=>{if(!o.has("noreset"))for(const[We]of[...L])ie({pointerId:We,type:"pointercancel"})};for(const We of["dblclick","contextmenu"])d.addEventListener(We,Ke=>Ke.preventDefault());let Ge="";function je(We,Ke,ut,dt,se,Ot){const pt=Tn("div","pill tb "+We,`<span class="ic">${Ke}${Ot?bd(18,0,"#84cbcd",3.5):""}</span><span>${ut}${dt?`<span class="pv">${dt}</span>`:""}</span>`);return pt.dataset.key=se==="use"?"e":se,pt.dataset.act=se,pt.addEventListener("pointerdown",lt=>{lt.stopPropagation(),Le(lt,se,pt)}),pt}function mt(){const We=[A.act,A.text,A.hold,A.held,A.ladder].join("|");if(We!==Ge){Ge=We;for(const[Ke,ut]of[...L])(ut.role==="use"||ut.role==="grab"||ut.role==="throw"||ut.role==="put"||ut.role==="off")&&ie({pointerId:Ke,type:"pointerup"});h.ctx.textContent="",!o.has("noctx")&&(A.act==="e"&&A.text&&h.ctx.appendChild(je(A.hold?"hold":"",bi.use,A.text,A.hold?e("mob.btn.hold"):"","use",A.hold)),A.held?(h.ctx.appendChild(je("",bi.throwI,e("mob.btn.throw"),"","throw")),h.ctx.appendChild(je("alt",bi.put,e("mob.btn.put"),"","put"))):A.act==="grip"&&h.ctx.appendChild(je("alt",bi.hand,e("mob.btn.grab"),A.text,"grab")),A.ladder&&h.ctx.appendChild(je("alt",bi.jump,e("mob.btn.off"),"","off")))}}const Ye={i:-1,done:!1,log:[]};try{Ye.done=!!(a&&a.getItem(Md))}catch{Ye.done=!1}let xt=null,ht=0,at=0,St=0;function vt(){if(xt&&xt.remove(),Ye.i>=Br.length){Ye.done=!0,xt=null;try{a&&a.setItem(Md,"1")}catch{}return}xt=Tn("div","tut",`<p>${e("mob.tut."+Br[Ye.i])}</p>`),xt.dataset.step=Br[Ye.i];const We=Tn("button","",e("mob.tut.skip"));We.type="button",We.addEventListener("pointerdown",Ke=>{Ke.stopPropagation(),Ye.log.push("skip"),Ye.i=Br.length,vt()}),xt.appendChild(We),d.appendChild(xt),ht=at=St=0}function Nt(We){if(Ye.done||o.has("notut"))return;if(Ye.i<0){Ye.i=0,vt();return}const Ke=Br[Ye.i];let ut=!1;St+=We,Ke==="move"&&(Math.hypot(oe[0],oe[1])>.3&&(ht+=We),ut=ht>1),Ke==="look"&&(ut=at>120),Ke==="jump"&&(ut=!!Ye.jumped),Ke==="crouch"&&(ut=!!Ye.crouched),Ke==="use"&&(ut=!!Ye.used||St>25),ut&&(Ye.log.push(Ke),Ye.i++,vt())}f.addEventListener("pointerdown",()=>{},!0),h.jmp.addEventListener("pointerdown",()=>{Ye.jumped=!0}),h.cro.addEventListener("pointerdown",()=>{Ye.crouched=!0});let Tt=Q();return{hud:d,E:h,zone:f,update(We){Object.assign(A,We);const Ke=Q(),ut=Math.min(.5,Ke-Tt);if(Tt=Ke,mt(),A.act==="e"&&A.hold){const dt=h.ctx.querySelector(".pill.hold .ring circle:last-child");if(dt){const se=2*Math.PI*18;dt.setAttribute("stroke-dasharray",`${(se*Math.max(0,Math.min(1,A.ring))).toFixed(1)} ${se.toFixed(1)}`)}}g.setAttribute("stroke-dasharray",`${(m*Math.max(0,Math.min(1,A.heat))).toFixed(1)} ${m.toFixed(1)}`),g.setAttribute("stroke",A.over?"#ff5a3a":"#ffb060"),h.cut.classList.toggle("over",!!A.over),h.cut.classList.toggle("hint",A.act==="cut"),h.kck.classList.toggle("cd",A.kickCd>0),C.firstChild.style.width=(Math.max(0,Math.min(1,A.hp))*100).toFixed(0)+"%";for(const dt of L.values())dt.role==="stick"&&te(dt);A.used&&(Ye.used=!0),n.classList.contains("mob")&&!n.classList.contains("paused")&&Nt(ut),d.dataset.ctx=h.ctx.children.length?[...h.ctx.children].map(dt=>dt.dataset.act).join(","):"",d.dataset.touches=String(L.size),d.dataset.crouch=D?"crawl":F?"1":"0"},settings:()=>({...E}),set(We,Ke){We==="reset"?E={...dr.def}:E={...E,[We]:Ke},E=yd({getItem:()=>JSON.stringify(E)}),b();try{a&&a.setItem(dr.key,JSON.stringify(E))}catch{}},releaseAll:Xe,setFull(We){const Ke=o.has("fsbtnalways")?!1:!We||o.has("nofsbtn");v.classList.toggle("off",Ke),n.style.setProperty("--fsw",Ke?"0px":"60px"),d.dataset.full=Ke?"":"1"},crouchState:()=>({crouch:F,crawl:D}),clearCrouch(){F=D=!1,t.hold("crouch",!1),t.hold("crawl",!1),Fe()},tut:Ye,stats:()=>({...I,touches:L.size,roles:[...L.values()].map(We=>We.role),stick:oe.slice()})}}const B_={"mob.mock.zone.move":"стик: где лёг палец","mob.mock.zone.look":"обзор: веди пальцем","mob.mock.verb.use":"Открыть","mob.mock.verb.use.sub":"торговый терминал","mob.mock.verb.wheel":"Крутить","mob.mock.verb.wheel.sub":"держи палец","mob.mock.crouch.tag":"вкл","mob.btn.grab":"Схватить","mob.btn.throw":"Бросить","mob.btn.put":"Положить","mob.btn.use":"Взаимодействовать","mob.btn.off":"Слезть","mob.btn.hold":"держи","mob.tag.crouch":"вкл","mob.tag.crawl":"ползу","mob.start.title":"Нажми, чтобы начать","mob.start.sub":"Касание включит звук и полный экран","mob.resume":"Нажми, чтобы продолжить","mob.rotate.title":"Поверни устройство","mob.rotate.sub":"ДРЕЙФ играется в альбомной ориентации","mob.a2hs":"Полный экран в Safari: «Поделиться», потом «На экран Домой», и открывай игру оттуда","mob.a2hs.close":"Понятно","mob.inapp":"Для полного экрана откройте игру кнопкой ▶️ в боте или в Safari","mob.tut.move":"Стик слева: положи палец и веди, чтобы идти. До упора - бег","mob.tut.look":"Правая половина экрана: веди пальцем, чтобы оглядеться","mob.tut.jump":"Кнопка со стрелкой вверх: прыжок","mob.tut.crouch":"Кнопка со стрелкой вниз: присесть. Двойное касание: ползти","mob.tut.use":"Когда рядом что-то можно сделать, над кнопками появится кнопка с действием","mob.tut.skip":"Пропустить","tab.controls":"Управление","mob.set.title":"Управление","mob.set.sens":"Чувствительность обзора","mob.set.inv":"Инверсия по вертикали","mob.set.size":"Размер кнопок","mob.set.alpha":"Прозрачность кнопок","mob.set.mirror":"Кнопки слева, стик справа","mob.set.text":"Размер текста","mob.set.on":"вкл","mob.set.off":"выкл","mob.set.reset":"Сбросить управление","mob.lost.title":"Картинка остановилась","mob.lost.sub":"Видеокарта сбросила игру. Прогресс сохранён на входе в последнюю комнату","mob.lost.restart":"Перезапустить","mob.lost.wait":"Восстанавливаю картинку…"},G_={"mob.mock.zone.move":"stick: wherever your thumb lands","mob.mock.zone.look":"look: drag","mob.mock.verb.use":"Open","mob.mock.verb.use.sub":"trade terminal","mob.mock.verb.wheel":"Turn","mob.mock.verb.wheel.sub":"keep holding","mob.mock.crouch.tag":"on","mob.btn.grab":"Grab","mob.btn.throw":"Throw","mob.btn.put":"Put down","mob.btn.use":"Interact","mob.btn.off":"Let go","mob.btn.hold":"hold","mob.tag.crouch":"on","mob.tag.crawl":"crawl","mob.start.title":"Tap to start","mob.start.sub":"This tap turns on sound and full screen","mob.resume":"Tap to continue","mob.rotate.title":"Rotate your device","mob.rotate.sub":"DRIFT is played in landscape","mob.a2hs":"Full screen in Safari: tap Share, then Add to Home Screen, and open the game from there","mob.a2hs.close":"Got it","mob.inapp":"For full screen, open the game with the ▶️ button in the bot or in Safari","mob.tut.move":"Stick on the left: put your thumb down and slide to walk. All the way: run","mob.tut.look":"Right half of the screen: drag to look around","mob.tut.jump":"Button pointing up: jump","mob.tut.crouch":"Button pointing down: crouch. Double tap: crawl","mob.tut.use":"When there is something to do nearby, a button with the action appears above the others","mob.tut.skip":"Skip","tab.controls":"Controls","mob.set.title":"Controls","mob.set.sens":"Look sensitivity","mob.set.inv":"Invert vertical look","mob.set.size":"Button size","mob.set.alpha":"Button opacity","mob.set.mirror":"Buttons left, stick right","mob.set.text":"Text size","mob.set.on":"on","mob.set.off":"off","mob.set.reset":"Reset controls","mob.lost.title":"The picture stopped","mob.lost.sub":"The graphics card reset the game. Progress is saved at the entrance to the last room","mob.lost.restart":"Restart","mob.lost.wait":"Restoring the picture…"},wd={ru:{grip:"Захват",cut:"Резак",weld:"Сварка",toWeld:"Режим: рез",toCut:"Режим: сварка",snap:"отпусти: встанет на место среза",refuse:{мелко:"слишком мелко","много кусков":"много обрезков - убери лишние на пол или в люк","в руках":"сначала положи",контур:"контур сам себя пересекает",объёмная:"вырез - только в плоской детали",сложно:"слишком сложный рез: веди линию проще",сбой:"рез не вышел, деталь цела"},short:"мало - доведи линию до края детали",cablev:{join:"кабель - сварить концы",link:"кабель - сварить с кабелем «{with}»",цел:"кабель цел","не здесь":"разрыв не здесь"},cutv:{снять:"снять",резать:"резать",прихватить:"прихватить",сорвать:"болты сняты: сорви захватом ({F})",перерезать:"перерезать",разбить:"разбить",взорвётся:"нагреть, взорвётся",нет:"не режется",болты:"болтов осталось {n}, они светятся"},shell:"не режется",weldv:"варить",seamHere:"стык: {R} - сварка",keyR:"R",keyF:"F",touchR:"«Режим»",touchF:"«Схватить»",world:"неподвижное",tooFar:"далеко",lead:"веди резаком: линия будущего реза",release:"отпусти - разрежет по линии",poly:"отпусти - разрежет по ломаной",hole:"отпусти - вырежет отверстие",weldno:{упирается:"не варится: упирается в {B}","нет касания":"не варится: нет касания","далеко от стыка":"не варится: далеко от стыка","не тот режим":"не тот режим: {R} - рез","не варится":"это не варится",окно:"к окну не варится",дверь:"к двери не варится",люк:"к люку не варится",прижми:"прижми деталь к стене или к другой детали",сварено:"сварено",держится:"уже держится",далеко:"не варится: далеко"},holds:"держится на {k} ({n})",heavy:"тяжело: потащишь волоком",dragging:"тяжело: тащишь волоком",strain:"шов трещит: {k} %",broke:"Шов порвался",fell:"Падение с {h} м: -{d}",died:"Разбилась. Начать сначала.",exit:"Выход. Отсек пройден.",done:"Отсек пройден",doneT:"Время {t} · путь: {p}",again:"Ещё раз",route:{weld:"сварка вверх",duct:"воздуховод",power:"питание",link:"перемычка",other:"свой"},ride:"На своей ноше не стоят: отпущена",turn:"Повернуть",hint:"WASD ход · мышь взгляд · F инструмент · R рез или сварка, с ношей - повернуть · ЛКМ действие · Q бросок · E взаимодействие · любая панель снимается с четырёх болтов",dead:"нет питания",close:"E или касание: закрыть",dying:"Люк открылся. Начать сначала.",touch:"слева ход, справа взгляд, Резак - срезать болты панелей, бросок на люк - проверить его",v:{open:"Открыть",shut:"Закрыть",breaker:"Рубильник",read:"Читать",wheel:"Крутить штурвал",lift:"Платформа"}},en:{grip:"Grab",cut:"Cutter",weld:"Welder",toWeld:"Mode: cut",toCut:"Mode: weld",snap:"release: it fits back on the cut",refuse:{мелко:"too small to cut","много кусков":"too many offcuts - clear some to the floor or the hatch","в руках":"put it down first",контур:"the outline crosses itself",объёмная:"holes only in flat parts",сложно:"too complex a cut: draw a simpler line",сбой:"the cut failed, the part is intact"},short:"too short - take the line to the edge of the part",cablev:{join:"cable - weld the ends",link:"cable - weld to «{with}»",цел:"the cable is whole","не здесь":"the break is not here"},cutv:{снять:"remove",резать:"cut",прихватить:"tack",сорвать:"bolts are off: pull it with the grip ({F})",перерезать:"sever",разбить:"break",взорвётся:"heat it, it will blow",нет:"cannot be cut",болты:"bolts left {n}, they glow"},shell:"cannot be cut",weldv:"weld",seamHere:"seam: {R} to weld",keyR:"R",keyF:"F",touchR:'"Mode"',touchF:'"Grab"',world:"fixed structure",tooFar:"too far",lead:"move the cutter: the line of the cut",release:"release to cut along the line",poly:"release to cut along the path",hole:"release to cut the hole out",weldno:{упирается:"no weld: it sits inside {B}","нет касания":"no weld: not touching","далеко от стыка":"no weld: far from the seam","не тот режим":"wrong mode: {R} to cut","не варится":"cannot be welded",окно:"no weld to a window",дверь:"no weld to a door",люк:"no weld to a hatch",прижми:"press the part against a wall or another part",сварено:"welded",держится:"already held",далеко:"no weld: too far"},holds:"held by {k} ({n})",heavy:"heavy: you will drag it",dragging:"heavy: dragging",strain:"the seam is cracking: {k}%",broke:"The seam tore",fell:"Fell {h} m: -{d}",died:"The fall was fatal. Starting over.",exit:"Exit. The compartment is cleared.",done:"Compartment cleared",doneT:"Time {t} · route: {p}",again:"Again",route:{weld:"welded steps",duct:"air duct",power:"power",link:"jumper cable",other:"your own"},ride:"You cannot stand on what you carry: dropped",turn:"Rotate",hint:"WASD move · mouse look · F tool · R cut or weld, rotate when carrying · LMB act · Q throw · E use · panels come off after four bolts",dead:"no power",close:"E or tap to close",dying:"The hatch opened. Starting over.",touch:"left side moves, right side looks, Cutter cuts panel bolts, throw something on a hatch to test it",v:{open:"Open",shut:"Close",breaker:"Breaker",read:"Read",wheel:"Turn the wheel",lift:"Lift"}}},Sd="drift.room.hint.v1",Ed="drift.mob.tut.v1";function H_(n,e,{fps:t=!1,input:i,coarse:s=!1,sim:r=null}={}){const a=wd[e]||wd.ru,l=n.createElement("div");l.id="rhud",l.innerHTML=`<div id="rx"></div><div id="rtgt"></div><div id="rbar"><i></i></div><div id="rhp"><i></i></div><div id="rtool"></div><div id="rhelp">${a.hint}</div>
    <div id="rnote" class="panel" hidden><div id="rnotet"></div><div id="rnotec">${a.close}</div></div><div id="rflash"></div><div id="rmsg" hidden></div><div id="rdone" hidden><b id="rdonet"></b><div id="rdones"></div><button id="rdoneb" type="button">${a.again}</button></div>
    <div id="rhint" hidden></div><button id="rmode" type="button">${a.toWeld}</button><button id="rturn" type="button">${a.turn}</button><pre id="rfps" ${t?"":"hidden"}></pre>`,n.body.appendChild(l);const c=v=>l.querySelector("#"+v),o=n.createElement("style");o.textContent=`#rhud{position:fixed;inset:0;pointer-events:none;font:13px/1.35 system-ui,sans-serif;color:#cfe2ff;z-index:5}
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
  html,body,canvas{touch-action:none;overscroll-behavior:none}`,n.head.appendChild(o);const d=n.createElement("div");d.id="ui",n.body.appendChild(d);const h=e==="en"?G_:B_,f=(()=>{try{return localStorage}catch{return null}})(),p={getItem:v=>v===Ed?"1":f?f.getItem(v):null,setItem:(v,S)=>{v!==Ed&&f&&f.setItem(v,S)}},u=n.documentElement,_=()=>!!(u.requestFullscreen&&n.fullscreenEnabled&&!n.fullscreenElement),g=O_(d,v=>h[v]??v,{input:i,onPause:()=>{},onFull:()=>{const v=u.requestFullscreen&&u.requestFullscreen();v&&v.catch&&v.catch(()=>{})},store:p,sim:r});g.setFull(_()),n.addEventListener("fullscreenchange",()=>g.setFull(_()));const m=v=>{const S=v==="touch";d.classList.toggle("mob",S),l.classList.toggle("mob",S),n.documentElement.dataset.roomInput=v};if(m(i.device),i.onDevice(m),s){let v=!1;try{v=!!(f&&f.getItem(Sd))}catch{}if(!v){const S=c("rhint");S.textContent=a.touch,S.hidden=!1,setTimeout(()=>{S.hidden=!0},14e3);try{f&&f.setItem(Sd,"1")}catch{}}}let M=!1;const C={root:l,ui:d,touch:g,tool(v,S){c("rtool").textContent=v==="cut"?S==="weld"?a.weld:a.cut:a.grip,c("rmode").textContent=S==="weld"?a.toCut:a.toWeld,c("rmode").classList.toggle("weld",S==="weld")},onMode(v){c("rmode").addEventListener("click",v)},target(v,S,E,b){c("rtgt").classList.toggle("no",!!b);const A=v?v+(E?" · "+a.dead:S&&i.device!=="touch"?" · E: "+S.toLowerCase():""):"";c("rtgt").textContent!==A&&(c("rtgt").textContent=A)},bar(v){const S=c("rbar");S.style.display=v>0&&v<1?"block":"none",S.firstChild.style.width=Math.round(v*100)+"%"},note(v){M=!!v,c("rnote").hidden=!v,c("rnotet").textContent=v||""},get noteOpen(){return M},hp(v){c("rhp").style.display=v<99.5?"block":"none",c("rhp").firstChild.style.width=Math.max(0,v)+"%"},carry(v){C.carrying!==v&&(C.carrying=v,l.classList.toggle("carry",v))},onTurn(v){c("rturn").addEventListener("click",v)},flash(v){c("rflash").style.opacity=String(Math.min(.85,v))},msg(v){const S=c("rmsg");S.hidden=!v,S.textContent=v||""},done(v,S){const E=Math.floor(v/60),b=Math.floor(v%60);c("rdonet").textContent=a.done,c("rdones").textContent=a.doneT.replace("{t}",E+":"+String(b).padStart(2,"0")).replace("{p}",a.route[S]||a.route.other),c("rdone").hidden=!1},fps(v){c("rfps").textContent=v},L:a};return c("rnote").addEventListener("click",()=>C.note("")),c("rdoneb").addEventListener("click",()=>location.reload()),C}const Td={ru:{flight:"пролёт трапа",gallery:"пол галереи",rail:"перила галереи",stairstub:"остаток трапа",coldbox:"холодильная камера",grille:"решётка воздуховода",outerwall:"внешний лист",ductlamp:"аварийный огонь",lift:"грузовая платформа",button:"кнопка платформы",wheel:"штурвал гермодвери",hermetic:"гермодверь",duct:"воздуховод",ductwall:"стенка воздуховода",outersheet:"внешний лист",wall:"обшивка",floor:"пол",ceil:"потолок",stub:"обшивка тамбура",door:"дверь",glass:"окно",breaker:"щиток",screen:"табло",note:"записка",cabinet:"каркас шкафа",shelf:"стеллаж",pipe:"труба",crate:"ящик",crateL:"большой ящик",tank:"баллон",top:"столешница",leg:"ножка стола",rod:"обрезок ножки",monitor:"табло",shard:"осколок",pad:"утеплитель",tube:"труба",tray:"кабельный лоток",jbox:"распредкоробка",truss:"несущий каркас",gate:"рама шлюза",tileW:"панель стены",tileF:"панель пола",tileC:"панель потолка",hull:"внешняя обшивка",hullBolt:"болт внешней обшивки",leaf:"дверца шкафа",side:"стенка шкафа",pallet:"поддон",plate:"снятая панель",plank:"полка",sheet:"лист обшивки",scrap:"обломок",piece:"{s}, кусок",frame:"{s}, каркас",hatch:"люк {n}",bolt:"болт панели",panel:"панель",vent:"вентрешётка",ventBolt:"винт решётки",cable:"кабель"},en:{flight:"stair flight",gallery:"gallery deck",rail:"gallery rail",stairstub:"stair remains",coldbox:"cold chamber",grille:"duct grille",outerwall:"outer skin",ductlamp:"emergency light",lift:"cargo lift",button:"lift button",wheel:"blast door wheel",hermetic:"blast door",duct:"air duct",ductwall:"duct wall",outersheet:"outer skin",wall:"plating",floor:"floor",ceil:"ceiling",stub:"passage plating",door:"door",glass:"window",breaker:"breaker",screen:"screen",note:"note",cabinet:"cabinet frame",shelf:"rack",pipe:"pipe",crate:"crate",crateL:"large crate",tank:"gas tank",top:"table top",leg:"table leg",rod:"rod offcut",monitor:"screen",shard:"shard",pad:"insulation",tube:"pipe",tray:"cable tray",jbox:"junction box",truss:"load-bearing frame",gate:"gate frame",tileW:"wall panel",tileF:"floor panel",tileC:"ceiling panel",hull:"outer plating",hullBolt:"outer plating bolt",leaf:"cabinet door",side:"cabinet wall",pallet:"pallet",plate:"loose panel",plank:"shelf",sheet:"plating sheet",scrap:"scrap",piece:"{s}, piece",frame:"{s}, frame",hatch:"hatch {n}",bolt:"panel bolt",panel:"panel",vent:"vent grille",ventBolt:"grille screw",cable:"cable"}},Wo={ru:{hinge:"петля",rivet:"заклёпка",weld:"крепление",dowel:"крепление",seam:"шов",rail:"рельс",clip:"хомут",mount:"болт кронштейна",many:{hinge:"петлях",rivet:"заклёпках",weld:"креплениях",dowel:"креплениях",seam:"шве",rail:"рельсе",clip:"хомутах",mount:"болтах кронштейна"}},en:{hinge:"hinge",rivet:"rivet",weld:"fastening",dowel:"fastening",seam:"seam",rail:"rail",clip:"clip",mount:"bracket bolt",many:{hinge:"hinges",rivet:"rivets",weld:"fastenings",dowel:"fastenings",seam:"the seam",rail:"the rail",clip:"clips",mount:"bracket bolts"}}};function V_(n,e,t,i,s){if(!i)return"";const r=Td[t]||Td.ru,a=l=>{const c=((e.texts||{})[t]||{})["name."+l];return typeof c=="string"?c:""};if(i.kind==="hatch")return a(i.id)||r.hatch.replace("{n}",String(i.number));if((i.kind==="bolt"||i.kind==="plate")&&/^t[wesnfc]\d/.test(i.id)){const l=i.id.endsWith(".hull"),c=i.id[1];return i.kind==="bolt"?l?r.hullBolt:r.bolt:l?r.hull:c==="f"?r.tileF:c==="c"?r.tileC:r.tileW}if(i.kind==="bolt"||i.kind==="plate"){const l=n.panels.find(o=>o.id===i.id),c=l&&l.panel==="vent";return i.kind==="bolt"?c?r.ventBolt:r.bolt:a(i.id)||(c?r.vent:r.panel)}if(i.kind==="cable")return a(i.id)||r.cable;if(i.kind==="note")return a(i.id)||r.note;if(i.kind==="part"){const l=String(i.id).split("#")[0],c=s&&s.get(i.id)==="door"?n.parts.find(d=>d.id===l):null,o=a(l)||c&&a(c.prefab)||r[s&&s.get(i.id)]||"";return o&&l!==i.id?r.piece.replace("{s}",o):o}return i.kind==="static"&&i.box&&i.box.kind==="cabinet"?a(i.id)?r.frame.replace("{s}",a(i.id)):r.cabinet:i.kind==="static"&&i.box&&i.box.kind==="door"&&n.doors.some(l=>l.id===i.box.door&&l.kind==="hermetic")?a(i.id)||r.hermetic:i.kind==="static"&&(a(i.id)||r[i.box?i.box.kind:""])||""}const W_=["ring.sec07.coldstore"],Bf=["panel_off","bolt_cut","joint_cut","split","part_free","cable_cut","cable_weld","weld","plate_welded","panel_weld","panel_seat","door_welded","grab","drop","turn","lift_go","lift_blocked","lift_dead","door_wheel","door_open","door_dead","hull_off","sealed","death","hatch_open","breaker","explode","window_broken","cut_refused","note_take","read"],ar={stall:180,stalls:4,seq:48,lift:1.5,duct:4,up:.25},X_=new Set(["bolt_cut","joint_cut","split","cable_cut"]),q_=new Set(["weld","cable_weld","plate_welded","panel_weld","door_welded"]),$_=new Set(Bf.filter(n=>!["grab","drop","turn","read","note_take","cut_refused","door_dead","lift_dead","lift_blocked"].includes(n)));function Y_({C:n,S:e,lifts:t=null,mut:i=new Set}){const s=!!(n&&n.climb&&Array.isArray(n.climb.paths)),r=s&&W_.includes(n.id),a=s&&n.portals.find(Oe=>Oe.id===n.climb.exit),l=s&&n.statics.find(Oe=>Oe.kind==="gallery"),c=s?l?l.y1:a&&a.y0||0:0,o=s&&n.voids||[];let d=0,h=0,f=!1,p=-99,u=-99,_=!1,g="",m=0,M=0,C=0,v=0,S=0,E=0,b=0,A=null,L=!1;const I=[],F=[],D=new Uint32Array(201),K=(Oe,ie)=>ie.x>Oe.x0&&ie.x<Oe.x1&&ie.z>Oe.z0&&ie.z<Oe.z1&&ie.y+.3>Oe.y0&&ie.y<Oe.y1,U=Oe=>{if(!t)return!1;for(const ie of t.values()){const ze=ie.pt.p,Fe=ie.pt.h;if(Oe.x>ze[0]-Fe[0]-.1&&Oe.x<ze[0]+Fe[0]+.1&&Oe.z>ze[2]-Fe[2]-.1&&Oe.z<ze[2]+Fe[2]+.1&&Math.abs(Oe.y-(ie.y+Fe[1]))<.2)return!0}return!1},$=()=>i.has("telpath")?"other":d-p<ar.lift?f?"link":"power":d-u<ar.duct?"duct":m>0?"weld":"other";function oe(Oe){const ie=Oe.kind;if(X_.has(ie)&&M++,q_.has(ie)&&m++,ie==="hull_off"&&C++,ie==="sealed"&&v++,ie==="death"&&S++,ie==="cable_weld"&&Oe.how==="link"&&(f=!0),$_.has(ie)&&Q(),!Bf.includes(ie))return;const ze=F[F.length-1];ze&&ze[0]===ie?ze[1]++:(F.push([ie,1]),F.length>ar.seq&&F.shift())}function Q(){b=d,A=null}function Ce(Oe,ie,ze){if(!s||L)return;d+=Oe,ze>0&&D[Math.min(200,Math.round(ze))]++;const Fe=e.evN||0;if(Fe>h){const Ge=e.events.slice(-Math.min(Fe-h,e.events.length));h=Fe;for(const je of Ge)oe(je)}if(!ie)return;U(ie)&&(p=d),o.some(Ge=>K(Ge,ie))&&(u=d);const Xe=ie.y>c-ar.up;if(Xe&&!_&&(g=$()),_=Xe,ie.y>E+.3&&(E=ie.y,Q()),d-b>=ar.stall&&(!A&&I.length<ar.stalls&&(A=[Math.round(ie.x*10),Math.round(ie.y*10),Math.round(ie.z*10),0],I.push(A)),A&&(A[3]=Math.min(86400,Math.round(d-b)))),e.exit)return Le("exit")}function te(){let Oe=0;for(const ze of D)Oe+=ze;if(!Oe)return 0;let ie=0;for(let ze=0;ze<=200;ze++)if(ie+=D[ze],ie>=.95*Oe)return ze;return 200}function be(Oe){const ie={v:1,room:n.id,path:Oe,sec:Math.min(86400,Math.round(d)),cuts:Math.min(1e5,M),welds:Math.min(1e5,m),breaches:Math.min(1e3,C),seals:Math.min(1e3,v),deaths:Math.min(1e3,S),fp95:te(),stalls:I.map(ze=>ze.slice())};return Oe==="other"&&(ie.seq=F.map(([ze,Fe])=>Fe>1?`${ze}*${Math.min(9999,Fe)}`:ze).join(",")),ie}let _e=null;function Le(Oe){if(!s||L||Oe!=="exit"&&d<5)return null;L=!0;const ie=be(Oe==="exit"?g||$():"none");return _e&&_e(ie,Oe),ie}return{on:s,known:r,frame:Ce,packet:be,finish:Le,get sent(){return L},set onSend(Oe){_e=Oe},path:()=>g}}function K_({cfg:n,dev:e,tier:t,send:i=null}){const s=String(n&&n.api||"").replace(/\/+$/,""),r=String(n&&n.bot||"");return!s||!r?null:(a,l)=>{const c=JSON.stringify({...a,bot:r,dev:e,tier:t});if(i)return i(s+"/drift/rev",c);try{l!=="exit"&&navigator.sendBeacon?navigator.sendBeacon(s+"/drift/rev",c):fetch(s+"/drift/rev",{method:"POST",body:c,keepalive:!0}).catch(()=>{})}catch{}return!0}}var pl={api:"https://rtc.harma.cc",bot:"theundertaker_test_bot",flavor:"test",url:"https://hara-apps.github.io/drift-test/",net:"https://net.harma.cc",ver:"ac33eec"};function J_(n=typeof location<"u"?location:null){const e=typeof pl<"u"&&pl?{...pl}:{api:"",bot:"",flavor:"none"};try{if(n&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname)){const t=new URLSearchParams(n.search);t.get("api")&&(e.api=t.get("api")),t.get("bot")&&(e.bot=t.get("bot"))}}catch{}return e.api=String(e.api||"").replace(/\/+$/,""),e}function j_(n=typeof location<"u"?location:null,{bench:e=!1,game:t=!0}={}){if(!t||!n)return!1;let i=!1;try{i=new URLSearchParams(n.search).has("api")}catch{i=!1}return/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname||"")||e?i:!0}const Ad=["всё","без теней","без постобработки","простой шейдер","без света комнаты","всё снова"];async function Z_(n){const{renderer:e,scene:t,post:i,el:s}=n,r=e.getContext(),a=new Uint8Array(4),l=E=>new Promise(b=>setTimeout(b,E)),c=(E,b)=>{b(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,a);const A=[];for(let L=0;L<E;L++){const I=performance.now();b(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,a),A.push(performance.now()-I)}return A.sort((L,I)=>L-I),A[A.length>>1]},o=new bs({color:8421504}),d=n.lights.filter(E=>E.castShadow),h=n.lights.map(E=>[E,E.visible]),f=E=>{for(const b of d)b.castShadow=E!=="без теней";t.overrideMaterial=E==="простой шейдер"?o:null;for(const[b,A]of h)b.visible=E==="без света комнаты"?!1:A;for(const b of d)b.shadow&&(b.shadow.needsUpdate=!0)},p=E=>()=>{for(const b of d)b.shadow&&(b.shadow.needsUpdate=!0);E==="без постобработки"?(e.setRenderTarget(null),e.clear(),e.render(t,n.camera)):n.renderScene()},u=[1,1.5,2].filter(E=>E<=Math.max(1,n.dprMax)+1e-6),_=[],g=n.views.length*u.length*Ad.length,m=E=>{s.textContent=E};for(const E of n.views)for(const b of u){e.setPixelRatio(b),e.setSize(innerWidth,innerHeight),i&&i.resize&&i.resize(),n.pose(E);for(const A of Ad){f(A),await l(30);const L=c(n.frames||15,p(A));_.push([E,b,A,L]),m(`ЗАМЕР ${_.length}/${g}
`+_.slice(-6).map(I=>`${I[0]}  ${I[1]}  ${I[2]}  ${I[3].toFixed(1)}`).join(`
`))}}f("всё");const M=r.getExtension("WEBGL_debug_renderer_info"),v=`ЗАМЕР КАДРА КОМНАТЫ (мс, без синхронизации с экраном; 16,7 мс = 60 к/с)
${M?r.getParameter(M.UNMASKED_RENDERER_WEBGL):r.getParameter(r.VERSION)}
экран ${innerWidth}x${innerHeight}, devicePixelRatio ${devicePixelRatio}, комната ${n.roomId}, уровень ${n.tier}
`+_.map(([E,b,A,L])=>`${String(E).padEnd(6)} dpr ${String(b).padEnd(3)} ${A.padEnd(20)} ${L.toFixed(1).padStart(6)}`).join(`
`)+`

Скопируйте этот текст или сделайте снимок экрана.`;document.documentElement.dataset.roomProbe=JSON.stringify(_),m(v);const S=document.createElement("button");return S.textContent="Скопировать таблицу",S.style.cssText="position:fixed;left:8px;bottom:40px;padding:8px 14px;font:14px system-ui;background:#05090d;color:#dfe6ee;border:1px solid #84cbcd;border-radius:5px;z-index:10",S.onclick=async()=>{try{await navigator.clipboard.writeText(v),S.textContent="Скопировано"}catch{const E=document.createElement("textarea");E.value=v,document.body.appendChild(E),E.select();try{document.execCommand("copy"),S.textContent="Скопировано"}catch{S.textContent="Выделите текст"}E.remove()}},document.body.appendChild(S),_}const Q_={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"wood_board",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},eb={paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c9c1ab",rough:[.55,.78],metal:0,normal:.8,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"steel_bare"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#3d4247"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#2f7f86",rough:[.5,.7],metal:0,normal:.8,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"steel_bare"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",rough:[.5,.7],metal:0,normal:.8,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"steel_bare"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.55,.75],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},tb={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},gi={aliases:Q_,materials:eb,cores:tb},nb={paint:{source:"https://ambientcg.com/view?id=Paint004",license:"CC0-1.0",credit:"ambientCG (Paint004), CC0",from:"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.7216,files:[{path:"mat/paint_512_c.webp",size:512,kind:"c",bytes:1954,sha256:"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{path:"mat/paint_512_n.webp",size:512,kind:"n",bytes:51638,sha256:"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{path:"mat/paint_512_orm.webp",size:512,kind:"orm",bytes:79328,sha256:"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{path:"mat/paint_1024_c.webp",size:1024,kind:"c",bytes:6134,sha256:"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{path:"mat/paint_1024_n.webp",size:1024,kind:"n",bytes:244270,sha256:"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{path:"mat/paint_1024_orm.webp",size:1024,kind:"orm",bytes:291056,sha256:"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},steel:{source:"https://ambientcg.com/view?id=Metal009",license:"CC0-1.0",credit:"ambientCG (Metal009), CC0",from:"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2976,files:[{path:"mat/steel_512_c.webp",size:512,kind:"c",bytes:15272,sha256:"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{path:"mat/steel_512_n.webp",size:512,kind:"n",bytes:3058,sha256:"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{path:"mat/steel_512_orm.webp",size:512,kind:"orm",bytes:32378,sha256:"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{path:"mat/steel_1024_c.webp",size:1024,kind:"c",bytes:54110,sha256:"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{path:"mat/steel_1024_n.webp",size:1024,kind:"n",bytes:52266,sha256:"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{path:"mat/steel_1024_orm.webp",size:1024,kind:"orm",bytes:116954,sha256:"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},tread:{source:"https://ambientcg.com/view?id=DiamondPlate001",license:"CC0-1.0",credit:"ambientCG (DiamondPlate001), CC0",from:"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2064,files:[{path:"mat/tread_512_c.webp",size:512,kind:"c",bytes:24566,sha256:"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{path:"mat/tread_512_n.webp",size:512,kind:"n",bytes:60100,sha256:"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{path:"mat/tread_512_orm.webp",size:512,kind:"orm",bytes:104578,sha256:"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{path:"mat/tread_1024_c.webp",size:1024,kind:"c",bytes:72022,sha256:"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{path:"mat/tread_1024_n.webp",size:1024,kind:"n",bytes:276818,sha256:"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{path:"mat/tread_1024_orm.webp",size:1024,kind:"orm",bytes:316304,sha256:"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},alu:{source:"https://ambientcg.com/view?id=Metal032",license:"CC0-1.0",credit:"ambientCG (Metal032), CC0",from:"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2424,files:[{path:"mat/alu_512_c.webp",size:512,kind:"c",bytes:1754,sha256:"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{path:"mat/alu_512_n.webp",size:512,kind:"n",bytes:548,sha256:"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{path:"mat/alu_512_orm.webp",size:512,kind:"orm",bytes:2542,sha256:"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{path:"mat/alu_1024_c.webp",size:1024,kind:"c",bytes:15470,sha256:"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{path:"mat/alu_1024_n.webp",size:1024,kind:"n",bytes:1948,sha256:"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{path:"mat/alu_1024_orm.webp",size:1024,kind:"orm",bytes:11818,sha256:"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},plastic:{source:"https://ambientcg.com/view?id=Plastic010",license:"CC0-1.0",credit:"ambientCG (Plastic010), CC0",from:"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.3813,files:[{path:"mat/plastic_512_c.webp",size:512,kind:"c",bytes:716,sha256:"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{path:"mat/plastic_512_n.webp",size:512,kind:"n",bytes:720,sha256:"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{path:"mat/plastic_512_orm.webp",size:512,kind:"orm",bytes:20420,sha256:"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{path:"mat/plastic_1024_c.webp",size:1024,kind:"c",bytes:2572,sha256:"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{path:"mat/plastic_1024_n.webp",size:1024,kind:"n",bytes:4656,sha256:"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{path:"mat/plastic_1024_orm.webp",size:1024,kind:"orm",bytes:88034,sha256:"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},fabric:{source:"https://ambientcg.com/view?id=Fabric045",license:"CC0-1.0",credit:"ambientCG (Fabric045), CC0",from:"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:.6,mean:.5477,files:[{path:"mat/fabric_512_c.webp",size:512,kind:"c",bytes:77034,sha256:"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{path:"mat/fabric_512_n.webp",size:512,kind:"n",bytes:156840,sha256:"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{path:"mat/fabric_512_orm.webp",size:512,kind:"orm",bytes:51314,sha256:"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{path:"mat/fabric_1024_c.webp",size:1024,kind:"c",bytes:305958,sha256:"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{path:"mat/fabric_1024_n.webp",size:1024,kind:"n",bytes:648394,sha256:"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{path:"mat/fabric_1024_orm.webp",size:1024,kind:"orm",bytes:186704,sha256:"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},wood:{source:"https://ambientcg.com/view?id=Wood049",license:"CC0-1.0",credit:"ambientCG (Wood049), CC0",from:"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1.2,mean:.1375,files:[{path:"mat/wood_512_c.webp",size:512,kind:"c",bytes:37248,sha256:"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{path:"mat/wood_512_n.webp",size:512,kind:"n",bytes:52082,sha256:"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{path:"mat/wood_512_orm.webp",size:512,kind:"orm",bytes:58066,sha256:"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{path:"mat/wood_1024_c.webp",size:1024,kind:"c",bytes:128480,sha256:"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{path:"mat/wood_1024_n.webp",size:1024,kind:"n",bytes:245894,sha256:"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{path:"mat/wood_1024_orm.webp",size:1024,kind:"orm",bytes:315146,sha256:"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},rubber:{source:"https://ambientcg.com/view?id=Rubber004",license:"CC0-1.0",credit:"ambientCG (Rubber004), CC0",from:"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:.8,mean:.0248,files:[{path:"mat/rubber_512_c.webp",size:512,kind:"c",bytes:51756,sha256:"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{path:"mat/rubber_512_n.webp",size:512,kind:"n",bytes:106114,sha256:"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{path:"mat/rubber_512_orm.webp",size:512,kind:"orm",bytes:54540,sha256:"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{path:"mat/rubber_1024_c.webp",size:1024,kind:"c",bytes:217106,sha256:"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{path:"mat/rubber_1024_n.webp",size:1024,kind:"n",bytes:565042,sha256:"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{path:"mat/rubber_1024_orm.webp",size:1024,kind:"orm",bytes:366618,sha256:"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]}},Gf={sets:nb},ml=(n,e)=>!!n&&Object.prototype.hasOwnProperty.call(n,e);function Gr(n,e){if(!e||typeof e!="string")return null;let t=e,i=0;for(;ml(n.aliases,t)&&i++<4;)t=n.aliases[t];const[s,r="",a]=t.split(":");if(a!==void 0||!ml(n.materials,s))return null;const l=n.materials[s];if(r&&!ml(l.variants,r))return null;const c=r?{...l,...l.variants[r]}:{...l};return delete c.variants,{key:e,name:s,variant:r,def:c}}const Sa=8,ib={none:0,scratch:1,grain:2,fibre:3,pores:4},sb=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,rb=`
#include <worldpos_vertex>
#ifdef MK_FLAT
  vMkP = aFlat; vMkN = aFlatN; vMkR = aFlat; vMkH = vec3(0.0); vMkM = vec3(0.0); vMkO = vec3(0.0);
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
`,ob=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${Sa}];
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
`,ab=`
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
  // компьютер: цвет и шероховатость смешаны по трём осям - без шва на трубах и баллонах
  vec3 mkW3 = pow(mkAn, vec3(4.0)); mkW3 /= (mkW3.x + mkW3.y + mkW3.z);
  mkCs = texture2D(uMkC, vMkP.zy / uMkTile) * mkW3.x + texture2D(uMkC, vMkP.xz / uMkTile) * mkW3.y + texture2D(uMkC, vMkP.xy / uMkTile) * mkW3.z;
  mkOs = texture2D(uMkORM, vMkP.zy / uMkTile) * mkW3.x + texture2D(uMkORM, vMkP.xz / uMkTile) * mkW3.y + texture2D(uMkORM, vMkP.xy / uMkTile) * mkW3.z;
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
  float mkSheet = mkHash(floor(vMkP + vMkN * 0.5) + 0.37);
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
  float mkEdge = 0.0;
  if (vMkH.x > 0.0) {
    vec3 d = max(vMkH - abs(vMkP - vMkM), 0.0);
    float m1 = min(d.x, min(d.y, d.z)), m3 = max(d.x, max(d.y, d.z)), m2 = d.x + d.y + d.z - m1 - m3;
    mkEdge = 1.0 - smoothstep(0.004, 0.012 + 0.05 * mkN1, m2);
  }
  float mkH = vMkR.y - uRoomMin.y;
  // «пол» - низ ВЕРТИКАЛЬНЫХ граней (стены, ножки, ящики у пола); сама плоскость пола грязнится только у стен (углы)
  float mkFloor = (1.0 - smoothstep(0.0, 0.25 + 0.35 * mkN1, mkH)) * (1.0 - mkAn.y);
  vec3 mkD0 = max(vMkR - uRoomMin, 0.0), mkD1 = max(uRoomMax - vMkR, 0.0);
  float mkCorner = clamp(exp(-mkD0.x * 5.0) + exp(-mkD1.x * 5.0) + exp(-mkD0.z * 5.0) + exp(-mkD1.z * 5.0) + exp(-mkD1.y * 4.0), 0.0, 1.0)
                 * (1.0 - mkAn.y * 0.5);
  float mkTouch = 0.0;
  for (int i = 0; i < ${Sa}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

  // ── краска на подложке: скол по маскам и шуму ──
  float mkWearM = max(max(mkEdge * uMkWear.x, mkFloor * uMkWear.y * 0.8), max(mkCorner * uMkWear.z * 0.6, mkTouch * uMkWear.w));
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
  diffuseColor.rgb = mkAlb;
`;function lb(n,e){Object.assign(n.uniforms,e.userData.mk),n.vertexShader=sb+n.vertexShader.replace("#include <worldpos_vertex>",rb),n.fragmentShader=ob+n.fragmentShader.replace("#include <map_fragment>",ab).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`)}function cb(n){return"mk1:"+Object.keys(n).sort().join(",")}const ub={c:()=>gl([204,204,204,255],!0),n:()=>gl([128,128,255,255],!1),orm:()=>gl([255,140,0,255],!1)};function gl(n,e){const t=new pr(new Uint8Array(n),1,1,ii);return t.colorSpace=e?Nn:yi,t.needsUpdate=!0,t}const _c={phone:{size:512,tri:!1,aniso:2},desktop:{size:1024,tri:!0,aniso:8},high:{size:1024,tri:!0,aniso:16},cine:{size:1024,tri:!0,aniso:16}},Rd=(n,e)=>_c[e]?e:n==="lite"?"phone":"desktop",xl=n=>new Mt(n),vl=new Map,bc=new Set;function _l(n,e,t,i,s){const r=`${e}:${t}:${i}`;if(vl.has(r))return vl.get(r);const a=Gf.sets[e],l=a&&a.files.find(o=>o.size===t&&o.kind===i),c={value:ub[i]()};if(l&&typeof Image<"u"){const o=new Promise(d=>{const h=new Image;h.decoding="async",h.onload=()=>{const f=new kn(h);f.colorSpace=i==="c"?Nn:yi,f.wrapS=f.wrapT=gr,f.anisotropy=s,f.needsUpdate=!0;const p=c.value;c.value=f,p.dispose(),d(!0)},h.onerror=()=>d(!1),h.src=n+l.path});bc.add(o),o.then(()=>bc.delete(o))}return vl.set(r,c),c}function Cd({tier:n="desktop",size:e=null,touch:t=[],base:i=""}={}){const s=_c[n]||_c.desktop,r={uRoomMin:{value:new le(0,0,0)},uRoomMax:{value:e?new le(...e):new le(1e3,1e3,1e3)}},a={value:Array.from({length:Sa},(u,_)=>t[_]?new on(t[_][0],t[_][1],t[_][2],t[_][3]||.35):new on(0,-100,0,0))},l={value:0},c=new Map,o=[];function d(u,{flat:_=!1,cut:g=!1,vertex:m=!1}={}){const M=u.def;if(M.class==="glow"){const F=Di(M.color,M.power);return F.userData.mkName=u.name,F}if(M.class==="glass"){const F=new _n({color:M.color,roughness:M.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return F.userData.mkName=u.name,F}const C=Gf.sets[M.set],v=gi.cores[M.core],S=M.wear&&M.wear.under?Gr(gi,M.wear.under).def:null,E={};M.class==="paint"&&(E.MK_PAINT=""),_&&(E.MK_FLAT=""),g&&(E.MK_CUT=""),s.tri&&(E.MK_TRI="");const b=M.wear||{},A={uMkC:_l(i,M.set,s.size,"c",s.aniso),uMkN:_l(i,M.set,s.size,"n",s.aniso),uMkORM:_l(i,M.set,s.size,"orm",s.aniso),uMkTile:{value:C.tile},uMkColor:{value:xl(M.color)},uMkRough:{value:new ft(M.rough[0],M.rough[1])},uMkMetal:{value:M.metal},uMkNormal:{value:M.normal??1},uMkTint:{value:M.tint?1:0},uMkMean:{value:C.mean||.6},uMkContrast:{value:M.contrast??.6},uMkWear:{value:new on(b.edge||0,b.floor||0,b.corner||0,b.touch||0)},uMkUnder:{value:xl(S?S.color:"#000000")},uMkUnderRM:{value:new ft(S?S.rough[0]:.5,S?S.metal:0)},uMkCore:{value:v.color?xl(v.color):new Mt(0,0,0)},uMkCoreRM:{value:new ft(v.rough,v.metal)},uMkCorePat:{value:ib[v.pattern]||0},uRoomMin:r.uRoomMin,uRoomMax:r.uRoomMax,uMkTouch:a,uMkOff:l},L=new _n({color:16777215,roughness:1,metalness:1,vertexColors:m});L.defines=E,L.userData.mk=A,L.userData.mkName=u.name,L.userData.mkKey=u.key,L.onBeforeCompile=F=>lb(F,L);const I=cb(E);return L.customProgramCacheKey=()=>I,o.push(L),L}function h(u,{cut:_=!1,vertex:g=!1}={}){const m=(_?"cut|":"body|")+(g?"v|":"")+u;if(c.has(m))return c.get(m);const M=Gr(gi,u);if(!M)throw new Error("matkit: нет материала "+u);const C=d(M,{cut:_&&M.def.class!=="glow"&&M.def.class!=="glass",vertex:g&&M.def.class!=="glow"&&M.def.class!=="glass"});return c.set(m,C),C}const f={};for(const u of[...Object.keys(gi.aliases),...Object.keys(gi.materials)]){const _=Gr(gi,u);_&&_.def.class!=="glow"&&(f[u]=["mk_"+_.name,new Mt(_.def.color).getHex()])}for(const[u,_]of Object.entries(gi.materials))for(const g of Object.keys(_.variants||{})){const m=Gr(gi,u+":"+g);m.def.class!=="glow"&&(f[u+":"+g]=["mk_"+u,new Mt(m.def.color).getHex()])}function p(){const u={};for(const _ of Object.keys(gi.materials)){const g=Gr(gi,_);g.def.class!=="glow"&&(u["mk_"+_]=d(g,{flat:!0,vertex:g.def.class!=="glass"}))}return u}return{tier:n,material:h,tints:f,levelMats:p,ready:()=>Promise.all([...bc]),setOff(u){l.value=u?1:0},names:()=>[...c.keys()],dispose(){for(const u of o)u.dispose()}}}function db(n){const e=[];for(const t of n.keys||[])Array.isArray(t.at)&&e.push([t.at[0],t.at[1],t.at[2],.35]);for(const t of n.portals||[])t.door&&t.inside&&e.push([t.inside[0],1.05,t.inside[1],.45]);return e.slice(0,Sa)}const Qi=1.6;function fb({scene:n,mk:e,lib:t}){const i=Object.keys(t.materials).filter(f=>!["glow"].includes(t.materials[f].class)),s=new Is;n.add(s);const r=$r(new es(.28,48,32)),a=$r(new Ma(.62,.62,.05,3,.012)),l=$r(new Yt(Qi*i.length+8,.04,3.2)),c=$r(new Yt(Qi*i.length+8,2.6,.06)),o=new Pt(l,e.material("steel_tread"));o.position.set(Qi*(i.length-1)/2,-.02,.6),o.receiveShadow=!0,s.add(o);const d=new Pt(c,e.material("paint_worn_cream"));d.position.set(Qi*(i.length-1)/2,1.3,-.6),d.receiveShadow=!0,s.add(d),i.forEach((f,p)=>{const u=e.material(f),_=p*Qi,g=new Pt(r,u);g.position.set(_-.32,.29,.3),g.castShadow=g.receiveShadow=!0,s.add(g);const m=new Pt(a,u);m.position.set(_+.36,.33,.1),m.rotation.y=-.35,m.castShadow=m.receiveShadow=!0,s.add(m)});const h=i.map((f,p)=>{const u=new gf(16765600,9,7,.75,.6,1.6);return u.position.set(p*Qi+.7,2.3,1.6),u.target.position.set(p*Qi,.3,.2),u.castShadow=p===0,u.shadow.mapSize.set(1024,1024),u.visible=p===0,s.add(u,u.target),u});return{names:i,group:s,focus(f,p){const u=f*Qi;h.forEach((_,g)=>{_.visible=g===f,_.castShadow=g===f}),p.position.set(u+.05,.85,1.75),p.lookAt(u+.02,.32,.1)}}}const Pd={g:14,gBody:9.8,jumpH:1.15,stand:1.3,crouch:.72,eye:1.2,eyeCrouch:.66,step:.28,ledge:.12,crouchSpeed:.5,crawl:al.body,eyeCrawl:al.eye,crawlSpeed:al.speed,squeeze:3},kd=Object.assign({"../rooms/ring.sec07.coldstore.json":()=>Hr(()=>import("./ring.sec07.coldstore-BGNzCitf.js"),[],import.meta.url),"../rooms/ring.sec07.corridor.json":()=>Hr(()=>import("./ring.sec07.corridor-L7GKCMCB.js"),[],import.meta.url),"../rooms/ring.sec07.galley.json":()=>Hr(()=>import("./ring.sec07.galley-DmIsS2DK.js"),[],import.meta.url),"../rooms/ring.sec07.shaft.json":()=>Hr(()=>import("./ring.sec07.shaft-BROt9FpV.js"),[],import.meta.url)}),cn=new URLSearchParams(location.search),_i=document.documentElement,hb=cn.get("room")||"ring.sec07.galley",xs=cn.get("lang")==="en"?"en":"ru",Ld=cn.get("fps")==="1",Yr=cn.get("bench")==="1",Id=cn.get("probe")==="1"&&!Yr,pb=cn.get("mk")==="1",mb=cn.get("matlib")==="1",Xo=cn.get("phys")==="box"?"box":"rapier",oa=cn.get("touch")==="1"||cn.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches,Ii=["high","medium","lite"].includes(cn.get("q"))?cn.get("q"):oa?"lite":"high",gb=Math.max(0,Math.min(200,parseInt(cn.get("pieces")||"0",10)||0)),xb={high:2,medium:1.5,lite:1},vb=Math.max(0,Math.min(5e3,parseInt(cn.get("seam")||"0",10)||0)),qo=(cn.get("fall")||"").split(",").map(Number),_b=qo.length===2&&qo.every(Number.isFinite)?{safe:qo[0],perM:qo[1]}:null,Zi=new Set((cn.get("mut")||"").split(",").filter(Boolean));_i.dataset.room="loading";const bb=n=>{_i.dataset.room="error",_i.dataset.roomError=String(n&&n.message||n);const e=document.getElementById("err");e&&(e.hidden=!1,e.textContent="Комната не загрузилась: "+_i.dataset.roomError),console.error(n)};async function yb(n){const e=`../rooms/${n}.json`;if(!kd[e])throw new Error("нет комнаты "+n);const t=await kd[e]();return JSON.parse(JSON.stringify(t.default||t))}async function Mb(){const n=document.createElement("canvas");document.body.appendChild(n);const e=new C1({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Yr}),t={lost:0,restored:0};n.addEventListener("webglcontextlost",H=>{t.lost++,_i.dataset.roomGlLost=String(t.lost),H.preventDefault()}),n.addEventListener("webglcontextrestored",()=>{t.restored++}),e.shadowMap.enabled=!0,e.shadowMap.type=Kr,e.toneMapping=Hi,e.autoClear=!1,e.info.autoReset=!1;const i={...xv[Ii]},s=Ii==="lite"?Math.min(devicePixelRatio,1.5)*.8:Math.min(devicePixelRatio,2);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight);const r=new sf;r.fog=new kc(724242,.012);const a=new ro(e),l=a.fromScene(new P1,.04).texture;a.dispose(),r.environment=Zi.has("dark")?null:l,r.environmentIntensity=.06;const c=new Lp(16763024,2365970,Zi.has("dark")?0:.2);r.add(c);const o=new ei(70,innerWidth/innerHeight,.05,200);r.add(o);const d=gv(e,r,o,null);if(d.configure({msaa:i.msaa,bloom:i.bloom,hdr:i.hdr,prepass:!1,ldr:!1}),d.uniforms.uTint.value.set(1.05,1,.93),mb){const H=Cd({tier:Rd(Ii,cn.get("mkq")),size:[Qi*16,2.6,3.2],base:"./"}),J=fb({scene:r,mk:H,lib:gi});J.group.position.z=.63,await H.ready();let k=Math.max(0,Math.min(J.names.length-1,parseInt(cn.get("i")||"0",10)||0));const P=q=>{k=(q+J.names.length)%J.names.length,J.focus(k,o),o.position.z+=.63,d.render(),_i.dataset.matlib=J.names[k]};window.__matlib={names:J.names,show:P,off:q=>{H.setOff(q),d.render()}},addEventListener("keydown",q=>{q.code==="ArrowRight"&&P(k+1),q.code==="ArrowLeft"&&P(k-1)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),d.resize(),P(k)}),P(k),_i.dataset.room="ready";return}const h=yv({coarse:oa});Mv(window,document,h);const f=(cn.get("sa")||"").split(",").map(Number),p=H_(document,xs,{fps:Ld,input:h,coarse:oa,sim:f.length===4&&f.every(Number.isFinite)?f:null});Yr&&cn.get("hud")!=="1"&&(p.root.style.display="none",p.ui.style.display="none");let u=null,_=null,g=null,m=0;async function M(H,J=null){const k=performance.now(),P=Vv(H);if(P.length)throw new Error("схема: "+P.slice(0,3).map(Z=>Z.path+" "+Z.msg).join("; "));const q=zv(H),[Me,he,Pe]=q.size,Ne={x0:-2.4,x1:Me+2.4,z0:-2.4,z1:Pe+2.4,h:he},Se=await i_(Xo,{bounds:Ne,bind:!1});Lf({PH:Pd,playerR:En.r,spawn:{x:q.spawn.x,z:q.spawn.z,yaw:q.spawn.yaw,pitch:0},speed:3.2,boundsAt:()=>Ne,placeAt:()=>!0,roomHeight:()=>he});const ke=R_(q,H,Se,{mut:Zi,pieces:gb,seam:vb,fall:_b,pieceScale:xb[Ii]||1}),R=pb?Cd({tier:Rd(Ii,cn.get("mkq")),size:q.size,touch:db(q),base:"./"}):null,T=N_(q,H,{scene:r,lang:xs,mut:Zi,mk:R,tier:Zi.has("dark")?{...i,spots:0,points:0}:i});R&&await R.ready(),Zi.has("dark")&&T.darken(),T.hide((cn.get("hide")||"").split(",").filter(Boolean));const B=rv(q.spawn.x,q.spawn.z);B.yaw=q.spawn.yaw,B.pitch=-.08,B.respawn=()=>{B.x=q.spawn.x,B.z=q.spawn.z,B.y=0,B.vy=0,B.yaw=q.spawn.yaw},J&&ke.restore(J);const Y=performance.now()-k;return{room:H,C:q,phys:Se,sys:ke,view:T,pl:B,mk:R,buildMs:Y}}function C(){u&&(u.view.dispose(),u.phys.dispose(),u.mk&&u.mk.dispose(),u=null)}let v="grip",S=null;const E=Tv();p.tool(v);let b="cut";const A=H=>{b=H,p.tool(v,b)},L=()=>{if(u&&v==="grip"&&u.sys.S.held){u.sys.turnHeld(u.pl);return}v!=="cut"&&(v="cut"),A(b==="cut"?"weld":"cut")};p.onMode(()=>A(b==="cut"?"weld":"cut")),p.onTurn(()=>{u&&u.sys.turnHeld(u.pl)});const I={press:new Set,fire:!1,rmb:!1},F=(H,J)=>{u&&(u.pl.yaw-=H*.0022,u.pl.pitch=Math.max(-1.45,Math.min(1.45,u.pl.pitch-J*.0022)))};addEventListener("keydown",H=>{H.repeat||(h.setDevice("kbm"),h.keyDown(H.code),H.code==="KeyR"&&L(),["Space","KeyQ","KeyF","KeyE"].includes(H.code)&&H.preventDefault())}),addEventListener("keyup",H=>h.keyUp(H.code)),addEventListener("pointermove",H=>{H.pointerType==="mouse"&&(H.movementX||H.movementY)&&h.setDevice("kbm")},{passive:!0}),n.addEventListener("mousedown",H=>{if(h.device!=="touch"){if(p.noteOpen){p.note("");return}if(document.pointerLockElement!==n){try{const J=n.requestPointerLock();J&&J.catch&&J.catch(()=>{})}catch{}return}H.button===0&&(I.fire=!0,I.press.add("fire")),H.button===2&&(I.press.add("throw"),I.rmb=!0)}}),addEventListener("mouseup",H=>{H.button===0&&(I.fire=!1),H.button===2&&(I.rmb=!1)}),addEventListener("blur",()=>{I.fire=!1,I.rmb=!1}),addEventListener("contextmenu",H=>H.preventDefault()),addEventListener("mousemove",H=>{document.pointerLockElement===n&&F(H.movementX,H.movementY)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),d.resize()});const D=H=>[H.x,H.y+H.eye,H.z],K=H=>{const J=Math.cos(H.pitch);return[-Math.sin(H.yaw)*J,Math.sin(H.pitch),-Math.cos(H.yaw)*J]},U=H=>V_(u.C,u.room,xs,H,u.sys.S.partKind);function $(H,J,k){const{sys:P}=u,q=P.S,Me=p.L,he=U(H);if(q.drag)return{text:Me.dragging};if(q.held&&P.cutter.snapPose(q.held))return{text:Me.snap};const Pe=!!(H&&H.kind==="static"&&H.box&&["truss","gate"].includes(H.box.kind));if(v==="grip"){const R=!q.held&&!q.noteHeld?P.grabInfo(H):null;return Pe?{text:`${he} - ${Me.shell}`,no:!0}:R?R.why==="тяжело"?{text:`${he} · ${Me.heavy}`}:{text:`${he} · ${Me.holds.replace("{k}",Wo[xs].many[R.kind]||Wo[xs].many.weld).replace("{n}",R.n)}`,no:!0}:{text:he}}if(q.strain&&q.t-q.strain.t<.4)return{text:Me.strain.replace("{k}",Math.round(q.strain.k*100)),no:!0};if(q.stroke&&I.fire&&b==="cut"){const R=q.stroke,T=U({kind:"part",id:R.id});return R.why?{text:`${T} · ${Me.refuse[R.why]||R.why}`,no:!0}:R.ok?{text:`${T} · ${R.kind==="loop"?Me.hole:R.kind==="open"?Me.poly:Me.release}`}:{text:`${T} · ${R.t>.45?Me.short:Me.lead}`,no:R.t>.45}}if(!H&&!(b==="weld"&&q.held)){const R=P.aim(J,k,6);return R&&R.kind==="part"?{text:`${U(R)} · ${b==="weld"?Me.weldno.далеко:Me.tooFar}`,no:!0}:{text:""}}if(b==="weld"&&H&&H.kind==="cable"){const R=P.cableInfo(H);return R.why?{text:`${he} · ${Me.cablev[R.why]}`,no:!0}:{text:R.verb==="join"?Me.cablev.join:Me.cablev.link.replace("{with}",U({kind:"cable",id:R.with}))}}if(b==="weld"&&!(H&&H.kind==="plate"&&H.seated)){const R=P.cutter.weldInfo(H);return R.why?{text:`${q.held?U({kind:"part",id:q.held}):he} · ${(Me.weldno[R.why]||R.why).replace("{B}",R.into?U({kind:"part",id:R.into}):"")}`,no:!R.done}:{text:`${U({kind:"part",id:R.id})} + ${R.with==="world"?R.box&&U({kind:"static",id:R.box.prefab||R.box.id,box:R.box})||Me.world:U({kind:"part",id:R.with})} - ${Me.weldv}`}}if(q.refused&&q.t-q.refused.t<1.2&&I.fire)return{text:`${he} · ${Me.refuse[q.refused.why]}`,no:!0};const Ne=P.cutInfo(H);if(!Ne)return{text:he};if(Ne.j)return{text:`${Wo[xs][P.cutter.jointKind(Ne.j)]||Wo[xs].weld} - ${Me.cutv[Ne.verb]}`};if(Ne.verb==="нет")return{text:`${he} ${Pe?"-":"·"} ${Ne.shell?Me.shell:Me.cutv.нет}`,no:!0};if(Ne.verb==="болты")return{text:`${he} · ${Me.cutv.болты.replace("{n}",Ne.n)}`};const Se=Ne.verb==="резать"&&H.kind==="part"?P.cutter.weldInfo(H):null,ke=Se&&!Se.why&&Se.with!=="world"&&Math.hypot(...Se.at.map((R,T)=>R-H.at[T]))<.05;return{text:`${he} - ${Me.cutv[Ne.verb]}${ke?" · "+Me.seamHere:""}`}}function oe(H){if(v!=="cut"||b!=="cut"||!H)return[];const{sys:J}=u,k=[];if(H.kind==="bolt"||H.kind==="plate"){const P=J.panels.view(H.id);if(P.plate==="on"&&!P.seated)for(let q=0;q<4;q++)P.bolts[q]||k.push({at:J.boltAt(H.id,q),hot:H.kind==="bolt"?H.i===q:q===P.bolts.findIndex(Me=>!Me)})}else if(H.kind==="part"){const P=J.cutter.nearJoint(H.id,H.at);for(const q of J.cutter.jointsOf(H.id))if(J.cutter.jointKind(q)!=="seam"||q===P)for(const Me of J.cutter.spots(q))k.push({at:Me,hot:q===P})}return k}let Q="grip",Ce={text:""},te="",be=-1;const _e=H=>{const J=u.sys.usable(H);return J?p.L.v[J]:""},Le={frame:[],phys:[],gap:[]},Oe=(H,J)=>{H.push(J),H.length>240&&H.shift()},ie=H=>{if(!H.length)return 0;const J=H.slice().sort((k,P)=>k-P);return J[Math.floor(.95*(J.length-1))]},ze=8,Fe={cut:null,blast:null};let Xe=0;function Ge(H,J){const k=u.sys.S;for(;Xe<k.evN;Xe++){const P=k.events[k.events.length-(k.evN-Xe)];if(!P)continue;const q=P.kind==="explode"?"blast":P.kind==="joint_cut"||P.kind==="split"?"cut":"";q&&(Fe[q]={until:k.t+ze,f:Fe[q]&&k.t<Fe[q].until?Fe[q].f:[],p:Fe[q]&&k.t<Fe[q].until?Fe[q].p:[]})}for(const P of Object.values(Fe))P&&k.t<P.until&&P.f.length<2e3&&(P.f.push(H),P.p.push(J))}let je=0,mt=-9;const Ye=H=>{p.msg(H),mt=u.sys.S.t};function xt(){const H=u.sys.S,J=p.L;for(je>H.evN&&(je=0);je<H.evN;je++){const k=H.events[H.events.length-(H.evN-je)];k&&(k.kind==="seam_broke"?Ye(J.broke):k.kind==="fall"?Ye(J.fell.replace("{h}",k.h.toFixed(1)).replace("{d}",k.dmg)):k.kind==="death"?Ye(k.cause==="fall"?J.died:J.dying):k.kind==="exit"?_?p.done(H.t,_.path()||"other"):Ye(J.exit):k.kind==="ride_off"?Ye(J.ride):k.kind==="cut_short"&&!k.why?Ye(J.short):k.kind==="cut_refused"?Ye(J.refuse[k.why]||k.why):k.kind==="cut_error"&&Ye(J.refuse.сбой))}mt>-5&&(H.t-mt>2.5||H.t<mt)&&(p.msg(""),mt=-9),p.hp(H.hp),p.carry(!!H.held&&!H.drag)}function ht(H){if(!u)return;const{sys:J,pl:k}=u;h.frame(I,F),E.sense(I),p.noteOpen&&((I.press.has("e")||I.fireNew)&&p.note(""),I.press.clear(),I.fire=!1);for(const me of E.modes(I,v))v=me,p.tool(v,b);k.input.forward=I.fwd||0,k.input.strafe=I.strafe||0,k.input.jump=I.press.has("jump"),k.input.crouch=!!I.crouch,k.input.crawl=!!I.crawl;const P=J.burden(),q=J.S.stun>0;k.speed=(I.run?5.2:3.2)*P.speed*(q?.25:1),k.jumpH=Pd.jumpH*P.jump,q&&(k.input.jump=!1),at(H);const Me=D(k),he=K(k);if(S=v!=="cut"?J.aimGrip(Me,he,2.3):b==="weld"?J.aimWeld(Me,he,2.6):J.aim(Me,he,2.6),I.press.has("e")&&J.use(S)==="запись"){const ue=u.C.prefabOf[S.id];p.note((u.room.texts[xs]||u.room.texts.ru)[ue.text])}const Pe=E.grip(I,{able:v==="grip"&&!p.noteOpen,holding:!!(J.S.held||J.S.noteHeld),t:J.S.t});I.fireNew&&(Q=v);const Ne=()=>J.S.noteHeld?J.notes.stick(S,he):J.drop();Pe==="take"?J.grab(S)&&E.took(J.S.t):Pe==="drop"&&Q==="grip"&&Ne();const Se=E.throw(I,{holding:!!(J.S.held||J.S.noteHeld),t:J.S.t});Se&&(J.S.noteHeld?Ne():J.throwHeld(he,Se)),J.S.firing=E.cutting(I,v)&&b==="cut";const ke=E.cutting(I,v)&&(S||b==="weld"&&J.S.held)?J.cut(S,H,{o:Me,d:he},b):"",R=J.step(H,k);_&&_.frame(H,k,m),Oe(Le.phys,R),xt(),I.press.clear();const T=!!(S&&J.doorOf(S)&&!J.isOn(J.doorOf(S))),B=U(S),Y=_e(S),Z=J.canGrab(S),ge=[S&&S.kind+S.id+(S.i??""),v,b,J.S.held,J.S.drag].join("|");return(ge!==te||J.S.t-be>.1||J.S.t<be)&&(Ce=$(S,Me,he),te=ge,be=J.S.t),p.target(Ce.text.replace(/\{([RF])\}/g,(me,ue)=>p.L[(h.device==="touch"?"touch":"key")+ue]),Y,T,Ce.no),u.view.marks(oe(S)),p.touch.update({act:Y?"e":Z?"grip":S&&J.canCut(S)?"cut":"",text:Y||(Z?B:""),hold:!1,ring:0,held:!!(J.S.held||J.S.noteHeld),ladder:!1,heat:0,over:!1,kickCd:0,slow:S&&S.kind==="bolt"?.55:1,hp:1}),p.bar(ke?J.S.stroke?J.S.stroke.prog:J.progress(S):0),p.flash(J.S.flash),R}function at(H){const{sys:J,pl:k}=u,P=J.playerCol(k);if(ov(k,P.col,H,P.extra,P.soft),k.kx||k.kz){const q=k.x,Me=k.z;k.x+=k.kx*H,k.z+=k.kz*H,pa(k,q,Me,[P.col.boxes,P.extra],[],En.r,he=>he.y1>k.y+En.step&&he.y0<k.y+k.h),k.kx*=Math.pow(.05,H),k.kz*=Math.pow(.05,H)}}function St(H){if(!u)return;const{pl:J,view:k}=u,P=D(J);return ti(P[0],P[1],P[2],o.position),Ds(P[2],o.quaternion).multiply(new An().setFromEuler(new Un(J.pitch,J.yaw,0,"YXZ"))),k.update(u.sys,H,P,J),e.info.reset(),d.render(),e.info.render}function vt(){const H=u.sys.S,J=H.last,k=H.work;let P="";return J&&(P+=`
последнее: ${J.what} · ${U({kind:"part",id:J.id})||J.id} (${J.id})${J.pts?` · точек ${J.pts}`:""}${J.cells?`, ячеек ${J.cells}`:""} -> ${J.out||"?"} · ${J.ms} мс, шагов ${J.n} · ${(H.t-J.t).toFixed(0)} с назад`),k&&k.ms>8&&(P+=`
расчёт: ${k.what} ${k.ms.toFixed(1)} мс, шагов ${k.n}`),Nt.n&&(P+=`
ошибка кадра (${Nt.n}): ${Nt.msg}`),P}const Nt={n:0,msg:""},Tt=H=>{Nt.n++,Nt.msg=String(H&&H.message||H).slice(0,120),_i.dataset.roomFault=Nt.n,Nt.n<5&&console.error("[room] кадр:",H)};let nn=0,We=0,Ke=0,ut=0;function dt(H){if(We++,H-nn<500)return;Ke=We*1e3/(H-nn),We=0,nn=H;const J=u.phys.stats(),k=u.view.stats(),P=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" МБ":"н/д",q=(he,Pe)=>{const Ne=Fe[he];return Ne&&Ne.f.length?`
после ${Pe} (${ze} с): кадр p95 ${ie(Ne.f).toFixed(1)}, худший ${Math.max(...Ne.f).toFixed(1)} мс; физика p95 ${ie(Ne.p).toFixed(2)}, худший ${Math.max(...Ne.p).toFixed(2)} мс`:""},Me=`${u.room.id} · ${Xo} · ${Ii}
кадр ${Ke.toFixed(0)} к/с, p95 ${ie(Le.frame).toFixed(1)} мс · физика p95 ${ie(Le.phys).toFixed(2)} мс
тела: не спят ${J.awake}, спят ${J.asleep} из ${J.total} · куски ${u.sys.S.pieces.size} (ячеек ${u.sys.cutter.cellCount()}), запас ${u.sys.cutter.load().toFixed(1)} из ${u.sys.cutter.cap}, слито ${u.sys.S.merged.length}${vt()}
вызовы ${ut}, треуг. ${k.tris}, память ${P}, геом. ${e.info.memory.geometries}, текст. ${e.info.memory.textures}
кадр в кадр p95 ${ie(Le.gap).toFixed(1)} мс, экран ${innerWidth}x${innerHeight} x${devicePixelRatio.toFixed(2)}${q("cut","реза")}${q("blast","взрыва")}`;p.fps(Me),_i.dataset.roomFps=Ke.toFixed(1)}const se=cn.get("src");u=await M(se&&/^[a-z0-9_./-]+\.json$/i.test(se)&&!se.includes("..")?await(await fetch(se,{cache:"no-store"})).json():await yb(hb));{const H=Y_({C:u.C,S:u.sys.S,lifts:u.sys.lifts||null,mut:Zi}),J=H.known&&!Zi.has("notel")&&j_(location,{bench:Yr})&&K_({cfg:J_(),dev:oa?"touch":"pc",tier:Ii});H.on&&(_=H,_.onSend=(k,P)=>{g=k,J&&J(k,P)},J&&addEventListener("pagehide",()=>_.finish("leave"))),_i.dataset.roomTel=_?J?"on":"local":"off"}p.note("");let Ot=performance.now(),pt=Ot,lt=0;if(!Yr&&!Id){const H=J=>{const k=!Zi.has("noloopguard");k&&requestAnimationFrame(H);const P=Math.min(.05,(J-Ot)/1e3);Ot=J;const q=performance.now();Oe(Le.gap,J-pt),pt=J;let Me=0;try{Me=ht(P),lt+=P;const Pe=St(lt);ut=Pe?Pe.calls:0}catch(Pe){if(!k)throw Pe;Tt(Pe)}const he=performance.now()-q;if(Oe(Le.frame,he),Ge(he,Me||0),m=he,Ld)try{dt(J)}catch(Pe){Tt(Pe)}k||requestAnimationFrame(H)};requestAnimationFrame(H)}const qe=1/60,Rt={get id(){return u&&u.room.id},tel(){return _?{path:_.path(),sent:g,now:_.packet(_.path()||"none")}:null},state(){const H=u.sys.S;return{id:u.room.id,phys:Xo,tier:Ii,t:+H.t.toFixed(2),player:{x:+u.pl.x.toFixed(3),y:+u.pl.y.toFixed(3),ground:u.pl.ground,z:+u.pl.z.toFixed(3),yaw:+u.pl.yaw.toFixed(3),pitch:+u.pl.pitch.toFixed(3),crouch:!!u.pl.crouch,crawl:!!u.pl.crawl,eye:+u.pl.eye.toFixed(3)},tool:v,held:H.held,target:S&&{kind:S.kind,id:S.id},lit:u.C.lights.map(J=>[J.id,u.sys.isOn(J.id)]),joints:[...H.joints.keys()],cables:[...H.cablesCut],windows:[...H.windows].map(([J,k])=>[J,k.broken]),p:+H.p.toFixed(3),doors:[...H.doors].map(([J,k])=>[J,+k.open.toFixed(2)]),hp:+H.hp.toFixed(1),stun:+H.stun.toFixed(2),exit:H.exit,anchored:[...H.anchored],strain:H.strain,pieces:[...H.pieces.keys()],merged:H.merged.map(J=>J.id),noteHeld:H.noteHeld,notes:[...H.notes.values()].map(J=>[J.id,J.on]),panels:u.C.panels.map(J=>[J.id,u.sys.panels.view(J.id).plate]),burned:H.burned,ejected:H.ejected,deaths:H.deaths,events:H.events.slice(-40),bodies:u.phys.stats()}},put(H,J){const k=u.pl;if(k.x=H[0],k.z=H[1],k.y=H[2]||0,k.vy=0,k.ground=!H[2],u.sys.S.peak=null,J){const P=D(k),q=[J[0]-P[0],J[1]-P[1],J[2]-P[2]];k.yaw=Math.atan2(-q[0],-q[2]),k.pitch=Math.atan2(q[1],Math.hypot(q[0],q[2]))}return Rt.aim()},frameIn(H){const J=u.pl;H.yaw!==void 0&&(J.yaw=H.yaw),H.pitch!==void 0&&(J.pitch=H.pitch),H.tool&&H.tool!==v&&(v=H.tool,p.tool(v,b)),H.mode&&H.mode!==b&&A(H.mode),H.turn&&u.sys.turnHeld(J);const k={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",crouch:"KeyC"};for(const q in k)H[q]?h.keyDown(k[q]):h.keyUp(k[q]);H.jump&&h.press("jump"),H.use&&h.press("interact");const P=I.fire;I.fire=!!H.fire,H.fire&&!P&&I.press.add("fire"),ht(qe),lt+=qe},frameEnd(){for(const H of["KeyW","KeyS","KeyA","KeyD","KeyC"])h.keyUp(H);I.fire=!1},aim(){return S=u.sys.aim(D(u.pl),K(u.pl),v==="cut"?2.6:2.3),S&&{kind:S.kind,id:S.id,t:+S.t.toFixed(2),i:S.i}},tool(H,J){return v=H,J&&(b=J),p.tool(H,b),v},act(H,J=0){const k=()=>D(u.pl),P=()=>K(u.pl);if(H==="cut"){v="cut";let q=0;for(let Me=0;Me<Math.round(J/qe);Me++)S=u.sys.aim(k(),P(),2.6),S&&(u.sys.cut(S,qe,{o:k(),d:P()},b),q++),u.sys.step(qe,u.pl);return q}return H==="grab"?(v="grip",S=u.sys.aimGrip(k(),P(),2.3),u.sys.grab(S)):H==="use"?(S=u.sys.aim(k(),P(),2.3),u.sys.use(S)):H==="throw"?u.sys.throwHeld(P(),J||1):null},advance(H){const J=Math.round(H/1e3/qe);for(let k=0;k<J;k++)u.pl.input.forward=0,u.pl.input.strafe=0,u.pl.input.jump=!1,at(qe),u.sys.step(qe,u.pl);return lt+=J*qe,J},drive(H,J={}){const k=Math.max(1,Math.round(H/1e3/qe)),P={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",crouch:"KeyC"},q=Object.keys(P).filter(he=>J[he]);for(const he of q)h.keyDown(P[he]);J.fire&&(I.fire=!0,I.press.add("fire"));for(const he of J.press||[])h.press(he);const Me=he=>{const Pe=D(u.pl),Ne=[he[0]-Pe[0],he[1]-Pe[1],he[2]-Pe[2]];u.pl.yaw=Math.atan2(-Ne[0],-Ne[2]),u.pl.pitch=Math.atan2(Ne[1],Math.hypot(Ne[0],Ne[2]))};for(let he=0;he<k;he++){if(J.from){const Pe=k>1?he/(k-1):1;Me(J.to?J.from.map((Ne,Se)=>Ne+(J.to[Se]-Ne)*Pe):J.from)}ht(qe)}for(const he of q)h.keyUp(P[he]);return J.fire&&(I.fire=!1),lt+=k*qe,k},frame(){const H=St(lt);return{calls:H.calls,triangles:H.triangles}},frameFrom(H,J){const k=u.pl;Rt.ghost||(Rt.ghost=new Pt(new Lc(.26,.78,6,16),new _n({color:14263361,roughness:.5,emissive:3810308})),r.add(Rt.ghost));const P=Rt.ghost;P.visible=!0,ti(k.x,k.y+.65,k.z,P.position),Ds(k.z,P.quaternion),u.view.update(u.sys,lt,H,k),ti(H[0],H[1],H[2],o.position);const q=ti(J[0],J[1],J[2],new le);o.up.set(0,1,0).applyQuaternion(Ds(H[2])),o.lookAt(q),e.info.reset(),d.render(),P.visible=!1,o.up.set(0,1,0)},idFrame(){u.view.batch.off(),u.view.idOnly(!0);try{return Rt.idFrameRaw()}finally{u.view.idOnly(!1),u.view.batch.on()}},idFrameRaw(){const H=u.view.keyMeshes(),J=[],k=[...H.keys()],P=new Map;r.traverse(T=>{(T.isMesh||T.isInstancedMesh)&&J.push([T,T.material,T.visible])});const q=new bs({color:0});for(const[T]of J)T.material=q;k.forEach((T,B)=>{const Y=new Mt().setHSL(B/k.length,1,.5),Z=new bs({color:Y});P.set(T,Y);for(const ge of H.get(T))ge.visible&&(ge.material=Z)});const Me=r.fog;r.fog=null;const he=new ft;e.getDrawingBufferSize(he);const Pe=new Kn(Math.max(1,he.x>>1),Math.max(1,he.y>>1));e.setRenderTarget(Pe),e.setClearColor(0,1),e.clear();const Ne=D(u.pl);ti(Ne[0],Ne[1],Ne[2],o.position),Ds(Ne[2],o.quaternion).multiply(new An().setFromEuler(new Un(u.pl.pitch,u.pl.yaw,0,"YXZ"))),u.view.update(u.sys,lt,Ne,u.pl);for(const[T]of J)T.isMesh&&T.material===q&&T.material.transparent&&(T.visible=!1);e.render(r,o);const Se=new Uint8Array(Pe.width*Pe.height*4);e.readRenderTargetPixels(Pe,0,0,Pe.width,Pe.height,Se),e.setRenderTarget(null),Pe.dispose(),r.fog=Me;for(const[T,B,Y]of J)T.material=B,T.visible=Y;const ke=Object.fromEntries(k.map(T=>[T,0])),R=k.map(T=>P.get(T)).map(T=>[T.r*255,T.g*255,T.b*255]);for(let T=0;T<Se.length;T+=4){if(Se[T]+Se[T+1]+Se[T+2]<30)continue;let B=-1,Y=1e9;R.forEach((Z,ge)=>{const me=Math.abs(Z[0]-Se[T])+Math.abs(Z[1]-Se[T+1])+Math.abs(Z[2]-Se[T+2]);me<Y&&(Y=me,B=ge)}),B>=0&&Y<60&&ke[k[B]]++}return{px:ke,total:Pe.width*Pe.height}},passCalls(){St(lt),e.info.reset(),e.setRenderTarget(null);const H=[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate];e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;for(const k of u.view.pool.spots)k.shadow.needsUpdate=!1;e.render(r,o),[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate]=H;const J={calls:e.info.render.calls,triangles:e.info.render.triangles};return St(lt),J},weldMany(H,J=10){const k=u.sys,P=k.cutter,q=k.phys,Me=k.S,[he,Pe,Ne]=u.C.size;Rt.cutMany(H+J);const Se=[...Me.pieces.keys()].sort((Z,ge)=>Math.max(...q.half(Z))-Math.max(...q.half(ge))),ke=Se.length&&H>30?.5:.8,R=Math.floor((he-.8)/ke),T=Math.floor((Ne-.8)/ke);for(const Z of Se)for(const ge of P.jointsOf(Z))k.cutJoint(ge.id);u.sys.step(qe,null);let B=0,Y=0;for(const Z of Se){if(Y>=H||B>=R*T)break;const ge=q.half(Z),me=.6+B%R*ke,ue=.6+Math.floor(B/R)*ke,Te=q.pose(Z);B++,q.setPose(Z,[me,Pe-ge[1]-.004,ue],[0,0,0,1],!1);let Ae={};for(let He=0;He<70&&!Ae.id&&!Ae.why;He++)Ae=P.weld({kind:"part",id:Z,at:[me,Pe-.001,ue]},qe),Me.t+=qe;Ae.id?Y++:q.setPose(Z,Te.p,Te.q,!1)}return k.anchors(!0),Y},stripRoom(H=10,J=3,k=!0){const P=u.sys,q=P.phys,Me=P.S,he=P.tiles,Pe={panels:0,holes:0,breach:!1},Ne=T=>{for(let Y=0;Y<4;Y++)P.panels.cut(T.id,Y,99);P.grab({kind:"plate",id:T.id});const B=Me.held;B&&(P.letGo(),q.setPose(B,[1.5+Pe.panels%5*1.05,.05+.03*Math.floor(Pe.panels/5),3.2],[0,0,0,1],!1),Pe.panels++)},Se=he.filter(T=>!T.hull&&T.u1-T.u0>.9&&T.v1-T.v0>.9),ke=["W","N","E","F","C","S"].flatMap(T=>Se.filter(B=>B.side===T).slice(0,2));for(const T of ke)Pe.panels<H&&Ne(T);const R=(T,B,Y,Z,ge)=>[...Array(10).keys()].map(me=>{const ue=me/10*Math.PI*2;return[Math.cos(ue)*ge,Math.sin(ue)*ge]});for(const T of["sheet1","table.top","door_a.door","cupboard.leaf0","cupboard.l"]){if(Pe.holes>=J||!q.has(T))continue;const B=q.half(T),Y=B.indexOf(Math.min(...B)),Z=[0,0,0];Z[Y]=1;const ge=[0,0,0];ge[Y]=B[Y];const me=Math.min(...B.filter((ue,Te)=>Te!==Y))*.55;P.cutter.holeAt(T,Z,ge,R(0,0,0,0,me))&&Pe.holes++}if(k){const T=he.find(B=>B.hull&&Me.openTiles.includes(B.tileOf));T&&(P.blowHull(T.id),Pe.breach=!0)}return Pe},stats(){const H=u.phys.stats(),J=u.view.stats();return{phys:Xo,tier:Ii,bodies:H,tris:J.tris,meshes:J.meshes,batches:J.batches,members:J.members,doubled:J.doubled,plan:J.plan,planN:J.planN,buildMs:+u.buildMs.toFixed(1),geometries:e.info.memory.geometries,textures:e.info.memory.textures,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,physP95:+ie(Le.phys).toFixed(3),frameP95:+ie(Le.frame).toFixed(2),fps:Ke?+Ke.toFixed(1):null}},nan(){const H=[];return r.updateMatrixWorld(!0),r.traverse(J=>{J.matrixWorld.elements.some(k=>!Number.isFinite(k))&&H.push(J.type+":"+(J.userData.part||J.userData.door||J.userData.hatch||J.name||""))}),{objects:H.slice(0,20),cam:o.matrixWorld.elements.every(Number.isFinite),lights:u.view.pool.spots.concat(u.view.pool.points).map(J=>[+J.intensity.toFixed(2),J.position.toArray().every(Number.isFinite)])}},gl(){return{lost:t.lost,restored:t.restored,programs:(e.info.programs||[]).length,shadows:u.view.pool.spots.map(H=>H.shadow.needsUpdate),calls:ut}},perfReset(){Le.frame.length=0,Le.phys.length=0},perfRun(H=120){const J=[];for(let k=0;k<H;k++)ht(qe),lt+=qe,J.push(Le.phys[Le.phys.length-1]);return{physP95:+ie(J).toFixed(3),physMax:+Math.max(...J).toFixed(3)}},frameRun(H=10){const J=[],k=[],P=e.getContext(),q=new Uint8Array(4);for(let he=0;he<H;he++){const Pe=performance.now();ht(qe),lt+=qe;const Ne=St(lt);k.push(performance.now()-Pe),P.readPixels(0,0,1,1,P.RGBA,P.UNSIGNED_BYTE,q),J.push(performance.now()-Pe),ut=Ne.calls}const Me=J.slice().sort((he,Pe)=>he-Pe);return{frameP95:+ie(J).toFixed(1),frameP50:+Me[Math.floor(H/2)].toFixed(1),cpuP50:+k.slice().sort((he,Pe)=>he-Pe)[Math.floor(H/2)].toFixed(1),cpuP95:+ie(k).toFixed(1),calls:ut}},cutMany(H){const J=u.sys.cutter,k=u.sys.phys,P=u.sys.S;for(let q=0;q<400&&P.pieces.size<H;q++){const Me=k.bodies().filter(Pe=>J.canSplit(Pe)).map(Pe=>({id:Pe,h:k.half(Pe)})).sort((Pe,Ne)=>Ne.h[0]*Ne.h[1]*Ne.h[2]-Pe.h[0]*Pe.h[1]*Pe.h[2]);if(!Me.length)break;let he=!1;for(const{id:Pe,h:Ne}of Me){const Se=Ne.indexOf(Math.max(...Ne)),ke=[.25,.2,.15];if(ke[Se]=1,J.splitPart(Pe,ke,0)){he=!0;break}}if(!he)break}return P.pieces.size},snapshot(){return JSON.stringify(u.sys.snapshot())},async reload(H){const J=u.room,k={x:u.pl.x,z:u.pl.z,yaw:u.pl.yaw,pitch:u.pl.pitch},P=performance.now();C();const q=performance.now();return u=await M(J,H?JSON.parse(H):null),Object.assign(u.pl,k),St(lt),{unloadMs:+(q-P).toFixed(1),loadMs:+(performance.now()-q).toFixed(1)}},fpsNow(){return nn=-1e9,We=Math.max(We,1),dt(performance.now()),document.getElementById("rfps").textContent},hud:()=>({target:document.getElementById("rtgt").textContent,hint:document.getElementById("rhint").hidden?"":document.getElementById("rhint").textContent,note:document.getElementById("rnote").hidden?"":document.getElementById("rnotet").textContent,msg:document.getElementById("rmsg").hidden?"":document.getElementById("rmsg").textContent,fps:(document.getElementById("rfps")||{}).textContent||"",fault:Nt.n}),sys:()=>u.sys,view:()=>u.view};if(window.__room=Rt,St(0),_i.dataset.room="ready",Id){const H=document.getElementById("rfps");H.hidden=!1,H.style.userSelect="text",H.style.pointerEvents="auto";const J=u.pl,k=J.yaw;await Z_({renderer:e,scene:r,camera:o,post:d,el:H,roomId:u.room.id,tier:Ii,dprMax:devicePixelRatio,frames:Math.max(1,Math.min(30,parseInt(cn.get("pn")||"15",10)||15)),lights:[...u.view.pool.spots,...u.view.pool.points,c],views:["вход","назад"],pose:P=>{J.yaw=P==="назад"?k+Math.PI:k,St(lt)},renderScene:()=>St(lt)})}}Mb().catch(bb);
