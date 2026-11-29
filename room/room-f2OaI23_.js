(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const wf="modulepreload",Sf=function(n,e){return new URL(n,e).href},Sc={},zr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=o(t.map(d=>{if(d=Sf(d,i),d in Sc)return;Sc[d]=!0;const h=d.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(i)for(let u=a.length-1;u>=0;u--){const _=a[u];if(_.href===d&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":wf,h||(p.as="script"),p.crossOrigin="",p.href=d,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((u,_)=>{p.addEventListener("load",u),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};const rc="187",Ef=0,Ec=1,Tf=2,Br=1,Af=2,kr=3,zs=0,On=1,qi=2,cr=0,Hr=1,Tc=2,Ac=3,Rc=4,Rf=5,sr=100,Cf=101,Pf=102,Lf=103,If=104,Df=200,zf=201,kf=202,Nf=203,xd=204,vd=205,Uf=206,Ff=207,Of=208,Bf=209,Hf=210,Gf=211,Vf=212,Wf=213,Xf=214,al=0,ll=1,cl=2,$r=3,ul=4,dl=5,fl=6,hl=7,oc=0,qf=1,$f=2,ki=0,_d=1,yd=2,bd=3,Md=4,wd=5,Sd=6,Ed=7,Td=300,dr=301,Yr=302,xa=303,va=304,Kr=1e3,Zi=1001,pl=1002,En=1003,Yf=1004,io=1005,Wn=1006,_a=1007,ji=1008,Vn=1009,Ad=1010,Rd=1011,Jr=1012,ac=1013,bi=1014,jn=1015,Mi=1016,lc=1017,cc=1018,fr=1020,Cd=35902,Pd=35899,Ld=1021,Id=1022,oi=1023,xs=1026,ms=1027,uc=1028,fa=1029,ks=1030,dc=1031,fc=1033,Bo=33776,Ho=33777,Go=33778,Vo=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,bl=37496,Ml=37488,wl=37489,ea=37490,Sl=37491,El=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Ll=37814,Il=37815,Dl=37816,zl=37817,kl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,Hl=36495,Gl=36283,Vl=36284,ta=36285,Wl=36286,Kf=3200,na=0,Jf=1,$i="",Gn="srgb",ia="srgb-linear",sa="linear",Kt="srgb",ya=7680,Zf=519,jf=512,Qf=513,eh=514,Dd=515,th=516,nh=517,zd=518,kd=519,ih=35044,Cc="300 es",vi=2e3,Zr=2001;function sh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rh(){const n=ra("canvas");return n.style.display="block",n}const Pc={};function Lc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Nd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function St(...n){n=Nd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qt(...n){n=Nd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wo(...n){const e=n.join(" ");e in Pc||(Pc[e]=!0,St(...n))}function oh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const ah={[al]:al,[cl]:fl,[ul]:ul,[$r]:dl,[ll]:ll,[fl]:cl,[hl]:hl,[dl]:$r};class Us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ba=Math.PI/180,oa=180/Math.PI;function Qr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Ut(n,e,t){return Math.max(e,Math.min(t,n))}function lh(n,e){return(n%e+e)%e}function Ma(n,e,t){return(1-t)*n+t*e}function ch(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uh(n,e){if(e.constructor===Float32Array)return n;const t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dh(n,e){if(e.constructor===Float32Array)return n;const t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class dt{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],o=i[s+1],d=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],u=r[a+2],_=r[a+3];if(h!==_||c!==f||o!==p||d!==u){let g=c*f+o*p+d*u+h*_;g<0&&(f=-f,p=-p,u=-u,_=-_,g=-g);let m=1-l;if(g<.9995){const S=Math.acos(g),P=Math.sin(S);m=Math.sin(m*S)/P,l=Math.sin(l*S)/P,c=c*m+f*l,o=o*m+p*l,d=d*m+u*l,h=h*m+_*l}else{c=c*m+f*l,o=o*m+p*l,d=d*m+u*l,h=h*m+_*l;const S=1/Math.sqrt(c*c+o*o+d*d+h*h);c*=S,o*=S,d*=S,h*=S}}e[t]=c,e[t+1]=o,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const l=i[s],c=i[s+1],o=i[s+2],d=i[s+3],h=r[a],f=r[a+1],p=r[a+2],u=r[a+3];return e[t]=l*u+d*h+c*p-o*f,e[t+1]=c*u+d*f+o*h-l*p,e[t+2]=o*u+d*p+l*f-c*h,e[t+3]=d*u-l*h-c*f-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),d=l(s/2),h=l(r/2),f=c(i/2),p=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=f*d*h+o*p*u,this._y=o*p*h-f*d*u,this._z=o*d*u+f*p*h,this._w=o*d*h-f*p*u;break;case"YXZ":this._x=f*d*h+o*p*u,this._y=o*p*h-f*d*u,this._z=o*d*u-f*p*h,this._w=o*d*h+f*p*u;break;case"ZXY":this._x=f*d*h-o*p*u,this._y=o*p*h+f*d*u,this._z=o*d*u+f*p*h,this._w=o*d*h-f*p*u;break;case"ZYX":this._x=f*d*h-o*p*u,this._y=o*p*h+f*d*u,this._z=o*d*u-f*p*h,this._w=o*d*h+f*p*u;break;case"YZX":this._x=f*d*h+o*p*u,this._y=o*p*h+f*d*u,this._z=o*d*u-f*p*h,this._w=o*d*h-f*p*u;break;case"XZY":this._x=f*d*h-o*p*u,this._y=o*p*h-f*d*u,this._z=o*d*u+f*p*h,this._w=o*d*h+f*p*u;break;default:St("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],d=t[6],h=t[10],f=i+l+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(i>l&&i>h){const p=2*Math.sqrt(1+i-l-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>h){const p=2*Math.sqrt(1+l-i-h);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-i-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,d=t._w;return this._x=i*d+a*l+s*o-r*c,this._y=s*d+a*c+r*l-i*o,this._z=r*d+a*o+i*c-s*l,this._w=a*d-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){const o=Math.acos(l),d=Math.sin(o);c=Math.sin(c*o)/d,t=Math.sin(t*o)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ce{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),d=2*(l*t-r*s),h=2*(r*i-a*t);return this.x=t+c*o+a*h-l*d,this.y=i+c*d+l*o-r*h,this.z=s+c*h+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new ce,Ic=new bn;class Ct{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o)}set(e,t,i,s,r,a,l,c,o){const d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],d=i[4],h=i[7],f=i[2],p=i[5],u=i[8],_=s[0],g=s[3],m=s[6],S=s[1],P=s[4],v=s[7],w=s[2],E=s[5],y=s[8];return r[0]=a*_+l*S+c*w,r[3]=a*g+l*P+c*E,r[6]=a*m+l*v+c*y,r[1]=o*_+d*S+h*w,r[4]=o*g+d*P+h*E,r[7]=o*m+d*v+h*y,r[2]=f*_+p*S+u*w,r[5]=f*g+p*P+u*E,r[8]=f*m+p*v+u*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8];return t*a*d-t*l*o-i*r*d+i*l*c+s*r*o-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],h=d*a-l*o,f=l*c-d*r,p=o*r-a*c,u=t*h+i*f+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/u;return e[0]=h*_,e[1]=(s*o-d*i)*_,e[2]=(l*i-s*a)*_,e[3]=f*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=p*_,e[7]=(i*c-o*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){const c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return Wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return Wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return Wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sa=new Ct,Dc=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fh(){const n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Dc,fromXYZ:zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:Dc,fromXYZ:zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}const Ft=fh();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class hh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=ra("canvas")),Bs.width=e.width,Bs.height=e.height;const s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return St("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ph=0;class pc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(St("Texture: Unable to serialize Texture."),{})}let mh=0;const Ta=new ce;class Dn extends Us{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=Zi,s=Zi,r=Wn,a=ji,l=oi,c=Vn,o=Dn.DEFAULT_ANISOTROPY,d=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Qr(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){St(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){St(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Td;Dn.DEFAULT_ANISOTROPY=1;class an{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,o=c[0],d=c[4],h=c[8],f=c[1],p=c[5],u=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(o+1)/2,v=(p+1)/2,w=(m+1)/2,E=(d+f)/4,y=(h+_)/4,A=(u+g)/4;return P>v&&P>w?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=E/i,r=y/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=y/r,s=A/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-u)*(g-u)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(g-u)/S,this.y=(h-_)/S,this.z=(f-d)/S,this.w=Math.acos((o+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gh extends Us{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends gh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ud extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xh extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Wt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,c,o,d,h,f,p,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o,d,h,f,p,u,_,g)}set(e,t,i,s,r,a,l,c,o,d,h,f,p,u,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=d,m[10]=h,m[14]=f,m[3]=p,m[7]=u,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*h,u=l*d,_=l*h;t[0]=c*d,t[4]=-c*h,t[8]=o,t[1]=p+u*o,t[5]=f-_*o,t[9]=-l*c,t[2]=_-f*o,t[6]=u+p*o,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,p=c*h,u=o*d,_=o*h;t[0]=f+_*l,t[4]=u*l-p,t[8]=a*o,t[1]=a*h,t[5]=a*d,t[9]=-l,t[2]=p*l-u,t[6]=_+f*l,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,p=c*h,u=o*d,_=o*h;t[0]=f-_*l,t[4]=-a*h,t[8]=u+p*l,t[1]=p+u*l,t[5]=a*d,t[9]=_-f*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,p=a*h,u=l*d,_=l*h;t[0]=c*d,t[4]=u*o-p,t[8]=f*o+_,t[1]=c*h,t[5]=_*o+f,t[9]=p*o-u,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*o,u=l*c,_=l*o;t[0]=c*d,t[4]=_-f*h,t[8]=u*h+p,t[1]=h,t[5]=a*d,t[9]=-l*d,t[2]=-o*d,t[6]=p*h+u,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*c,p=a*o,u=l*c,_=l*o;t[0]=c*d,t[4]=-h,t[8]=o*d,t[1]=f*h+_,t[5]=a*d,t[9]=p*h-u,t[2]=u*h-p,t[6]=l*d,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vh,e,_h)}lookAt(e,t,i){const s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),rs.crossVectors(i,Yn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),rs.crossVectors(i,Yn)),rs.normalize(),so.crossVectors(Yn,rs),s[0]=rs.x,s[4]=so.x,s[8]=Yn.x,s[1]=rs.y,s[5]=so.y,s[9]=Yn.y,s[2]=rs.z,s[6]=so.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],d=i[1],h=i[5],f=i[9],p=i[13],u=i[2],_=i[6],g=i[10],m=i[14],S=i[3],P=i[7],v=i[11],w=i[15],E=s[0],y=s[4],A=s[8],D=s[12],I=s[1],O=s[5],z=s[9],Y=s[13],F=s[2],K=s[6],te=s[10],ee=s[14],Ie=s[3],ae=s[7],Me=s[11],be=s[15];return r[0]=a*E+l*I+c*F+o*Ie,r[4]=a*y+l*O+c*K+o*ae,r[8]=a*A+l*z+c*te+o*Me,r[12]=a*D+l*Y+c*ee+o*be,r[1]=d*E+h*I+f*F+p*Ie,r[5]=d*y+h*O+f*K+p*ae,r[9]=d*A+h*z+f*te+p*Me,r[13]=d*D+h*Y+f*ee+p*be,r[2]=u*E+_*I+g*F+m*Ie,r[6]=u*y+_*O+g*K+m*ae,r[10]=u*A+_*z+g*te+m*Me,r[14]=u*D+_*Y+g*ee+m*be,r[3]=S*E+P*I+v*F+w*Ie,r[7]=S*y+P*O+v*K+w*ae,r[11]=S*A+P*z+v*te+w*Me,r[15]=S*D+P*Y+v*ee+w*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],d=e[2],h=e[6],f=e[10],p=e[14],u=e[3],_=e[7],g=e[11],m=e[15],S=c*p-o*f,P=l*p-o*h,v=l*f-c*h,w=a*p-o*d,E=a*f-c*d,y=a*h-l*d;return t*(_*S-g*P+m*v)-i*(u*S-g*w+m*E)+s*(u*P-_*w+m*y)-r*(u*v-_*E+g*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],d=e[10];return t*(a*d-l*o)-i*(r*d-l*c)+s*(r*o-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],h=e[9],f=e[10],p=e[11],u=e[12],_=e[13],g=e[14],m=e[15],S=t*l-i*a,P=t*c-s*a,v=t*o-r*a,w=i*c-s*l,E=i*o-r*l,y=s*o-r*c,A=d*_-h*u,D=d*g-f*u,I=d*m-p*u,O=h*g-f*_,z=h*m-p*_,Y=f*m-p*g,F=S*Y-P*z+v*O+w*I-E*D+y*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/F;return e[0]=(l*Y-c*z+o*O)*K,e[1]=(s*z-i*Y-r*O)*K,e[2]=(_*y-g*E+m*w)*K,e[3]=(f*E-h*y-p*w)*K,e[4]=(c*I-a*Y-o*D)*K,e[5]=(t*Y-s*I+r*D)*K,e[6]=(g*v-u*y-m*P)*K,e[7]=(d*y-f*v+p*P)*K,e[8]=(a*z-l*I+o*A)*K,e[9]=(i*I-t*z-r*A)*K,e[10]=(u*E-_*v+m*S)*K,e[11]=(h*v-d*E-p*S)*K,e[12]=(l*D-a*O-c*A)*K,e[13]=(t*O-i*D+s*A)*K,e[14]=(_*P-u*w-g*S)*K,e[15]=(d*w-h*P+f*S)*K,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,d=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,d*l+i,d*c-s*a,0,o*c-s*l,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,d=a+a,h=l+l,f=r*o,p=r*d,u=r*h,_=a*d,g=a*h,m=l*h,S=c*o,P=c*d,v=c*h,w=i.x,E=i.y,y=i.z;return s[0]=(1-(_+m))*w,s[1]=(p+v)*w,s[2]=(u-P)*w,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+m))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(u+P)*y,s[9]=(g-S)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length();const l=Hs.set(s[4],s[5],s[6]).length(),c=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);const o=1/a,d=1/l,h=1/c;return li.elements[0]*=o,li.elements[1]*=o,li.elements[2]*=o,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,a,l=vi,c=!1){const o=this.elements,d=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let u,_;if(c)u=r/(a-r),_=a*r/(a-r);else if(l===vi)u=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Zr)u=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=h,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=_,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=vi,c=!1){const o=this.elements,d=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let u,_;if(c)u=1/(a-r),_=a/(a-r);else if(l===vi)u=-2/(a-r),_=-(a+r)/(a-r);else if(l===Zr)u=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=h,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=u,o[14]=_,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hs=new ce,li=new Wt,vh=new ce(0,0,0),_h=new ce(1,1,1),rs=new ce,so=new ce,Yn=new ce,kc=new Wt,Nc=new bn;class In{constructor(e=0,t=0,i=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:St("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Fd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yh=0;const Uc=new ce,Gs=new bn,Oi=new Wt,ro=new ce,yr=new ce,bh=new ce,Mh=new bn,Fc=new ce(1,0,0),Oc=new ce(0,1,0),Bc=new ce(0,0,1),Hc={type:"added"},wh={type:"removed"},Vs={type:"childadded",child:null},Aa={type:"childremoved",child:null};class hn extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new ce,t=new In,i=new bn,s=new ce(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ct}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(Oc,e)}rotateZ(e){return this.rotateOnAxis(Bc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(Oc,e)}translateZ(e){return this.translateOnAxis(Bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ro.copy(e):ro.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(yr,ro,this.up):Oi.lookAt(ro,yr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Oi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wh),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,bh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Mh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let o=0,d=c.length;o<d;o++){const h=c[o];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),o=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),u=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function a(l){const c=[];for(const o in l){const d=l[o];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new ce(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class or extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sh={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),m=this._getHandJoint(o,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,u=.005;o.inputState.pinching&&f>p+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=p-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Sh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ca(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=lh(e,1),t=Ut(t,0,1),i=Ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ca(a,r,e+1/3),this.g=Ca(a,r,e),this.b=Ca(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&St("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:St("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);St("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){const i=Od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):St("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Ft.workingToColorSpace(Cn.copy(this),e),Math.round(Ut(Cn.r*255,0,255))*65536+Math.round(Ut(Cn.g*255,0,255))*256+Math.round(Ut(Cn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let c,o;const d=(l+a)/2;if(l===a)c=0,o=0;else{const h=a-l;switch(o=d<=.5?h/(a+l):h/(2-a-l),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=o,e.l=d,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Gn){Ft.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,s=Cn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(oo);const i=Ma(os.h,oo.h,t),s=Ma(os.s,oo.s,t),r=Ma(os.l,oo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Et;Et.NAMES=Od;class mc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(e),this.density=t}clone(){return new mc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bd extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ci=new ce,Bi=new ce,Pa=new ce,Hi=new ce,Ws=new ce,Xs=new ce,Gc=new ce,La=new ce,Ia=new ce,Da=new ce,za=new an,ka=new an,Na=new an;class gi{constructor(e=new ce,t=new ce,i=new ce){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),Bi.subVectors(i,t),Pa.subVectors(e,t);const a=ci.dot(ci),l=ci.dot(Bi),c=ci.dot(Pa),o=Bi.dot(Bi),d=Bi.dot(Pa),h=a*o-l*l;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(o*c-l*d)*f,u=(a*d-l*c)*f;return r.set(1-p-u,u,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(a,Hi.y),c.addScaledVector(l,Hi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return za.setScalar(0),ka.setScalar(0),Na.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Na.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(za,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),Bi.subVectors(e,t),ci.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ci.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,l;Ws.subVectors(s,i),Xs.subVectors(r,i),La.subVectors(e,i);const c=Ws.dot(La),o=Xs.dot(La);if(c<=0&&o<=0)return t.copy(i);Ia.subVectors(e,s);const d=Ws.dot(Ia),h=Xs.dot(Ia);if(d>=0&&h<=d)return t.copy(s);const f=c*h-d*o;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(Ws,a);Da.subVectors(e,r);const p=Ws.dot(Da),u=Xs.dot(Da);if(u>=0&&p<=u)return t.copy(r);const _=p*o-c*u;if(_<=0&&o>=0&&u<=0)return l=o/(o-u),t.copy(i).addScaledVector(Xs,l);const g=d*u-p*h;if(g<=0&&h-d>=0&&p-u>=0)return Gc.subVectors(r,s),l=(h-d)/(h-d+(p-u)),t.copy(s).addScaledVector(Gc,l);const m=1/(g+_+f);return a=_*m,l=f*m,t.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yi{constructor(e=new ce(1/0,1/0,1/0),t=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),lo.subVectors(this.max,br),qs.subVectors(e.a,br),$s.subVectors(e.b,br),Ys.subVectors(e.c,br),as.subVectors($s,qs),ls.subVectors(Ys,$s),bs.subVectors(qs,Ys);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-bs.z,bs.y,as.z,0,-as.x,ls.z,0,-ls.x,bs.z,0,-bs.x,-as.y,as.x,0,-ls.y,ls.x,0,-bs.y,bs.x,0];return!Ua(t,qs,$s,Ys,lo)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,qs,$s,Ys,lo))?!1:(co.crossVectors(as,ls),t=[co.x,co.y,co.z],Ua(t,qs,$s,Ys,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gi=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],ui=new ce,ao=new yi,qs=new ce,$s=new ce,Ys=new ce,as=new ce,ls=new ce,bs=new ce,br=new ce,lo=new ce,co=new ce,Ms=new ce;function Ua(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ms.fromArray(n,r);const l=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=e.dot(Ms),o=t.dot(Ms),d=i.dot(Ms);if(Math.max(-Math.max(c,o,d),Math.min(c,o,d))>l)return!1}return!0}const dn=new ce,uo=new dt;let Eh=0;class Tn extends Us{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ih,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?hc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dh(e,this.array)}}class Hd extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gd extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Pt extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Th=new yi,Mr=new ce,Fa=new ce;class es{constructor(e=new ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Th.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Fa)),this.expandByPoint(Mr.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ah=0;const ei=new Wt,Oa=new hn,Ks=new ce,Kn=new yi,wr=new yi,vn=new ce;class fn extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sh(e)?Gd:Hd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&St("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(e){const i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];wr.setFromBufferAttribute(l),this.morphTargetsRelative?(vn.addVectors(Kn.min,wr.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,wr.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(wr.min),Kn.expandByPoint(wr.max))}Kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],c=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)vn.fromBufferAttribute(l,o),c&&(Ks.fromBufferAttribute(e,o),vn.add(Ks)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[],o=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new ce,c[D]=new ce;const d=new ce,h=new ce,f=new ce,p=new dt,u=new dt,_=new dt,g=new ce,m=new ce;function S(D,I,O){o[D]=o[I]=o[O]=1,d.fromBufferAttribute(i,D),h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,O),p.fromBufferAttribute(r,D),u.fromBufferAttribute(r,I),_.fromBufferAttribute(r,O),h.sub(d),f.sub(d),u.sub(p),_.sub(p);const z=1/(u.x*_.y-_.x*u.y);isFinite(z)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(z),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(z),l[D].add(g),l[I].add(g),l[O].add(g),c[D].add(m),c[I].add(m),c[O].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let D=0,I=P.length;D<I;++D){const O=P[D],z=O.start,Y=O.count;for(let F=z,K=z+Y;F<K;F+=3)S(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const v=new ce,w=new ce,E=new ce,y=new ce;function A(D){E.fromBufferAttribute(s,D),y.copy(E);const I=l[D];v.copy(I),v.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(y,I);const z=w.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,z)}for(let D=0,I=i.count;D<I;++D)o[D]&&A(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new ce,r=new ce,a=new ce,l=new ce,c=new ce,o=new ce,d=new ce,h=new ce;if(e)for(let f=0,p=e.count;f<p;f+=3){const u=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),l.fromBufferAttribute(i,u),c.fromBufferAttribute(i,_),o.fromBufferAttribute(i,g),l.add(d),c.add(d),o.add(d),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(l,c){const o=l.array,d=l.itemSize,h=l.normalized,f=new o.constructor(c.length*d);let p=0,u=0;for(let _=0,g=c.length;_<g;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*d;for(let m=0;m<d;m++)f[u++]=o[p++]}return new Tn(f,d,h)}if(this.index===null)return St("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],o=e(c,i);t.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const c=[],o=r[l];for(let d=0,h=o.length;d<h;d++){const f=o[d],p=e(f,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const o=i[c];e.data.attributes[c]=o.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const o=this.morphAttributes[c],d=[];for(let h=0,f=o.length;h<f;h++){const p=o[h];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const o in s){const d=s[o];this.setAttribute(o,d.clone(t))}const r=e.morphAttributes;for(const o in r){const d=[],h=r[o];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,d=a.length;o<d;o++){const h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ba=new ce,Rh=new ce,Ch=new Ct;class hs{constructor(e=new ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ba.subVectors(i,t).cross(Rh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ba),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ch.getNormalMatrix(e),s=this.coplanarPoint(Ba).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ph=0;class xr extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=Hr,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=vd,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){St(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){St(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Vi=new ce,Ha=new ce,fo=new ce,ho=new ce;class Lh{constructor(e=new ce,t=new ce(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ha.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),ho.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),l=ho.dot(this.direction),c=-ho.dot(fo),o=ho.lengthSq(),d=Math.abs(1-a*a);let h,f,p,u;if(d>0)if(h=a*c-l,f=a*l-c,u=r*d,h>=0)if(f>=-u)if(f<=u){const _=1/d;h*=_,f*=_,p=h*(h+a*f+2*l)+f*(a*h+f+2*c)+o}else f=r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*c)+o;else f=-r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*c)+o;else f<=-u?(h=Math.max(0,-(-a*r+l)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+o):f<=u?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+o):(h=Math.max(0,-(a*r+l)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+o);else f=a>0?-r:r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ha).addScaledVector(fo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c;const o=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return o>=0?(i=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(i=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,l=this.direction,c=l.x,o=l.y,d=l.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,u=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=i.x-a.x,S=i.y-a.y,P=i.z-a.z,v=Math.abs(c),w=Math.abs(o),E=Math.abs(d);let y,A,D,I,O,z,Y,F,K,te,ee,Ie;if(v>=w&&v>=E?(D=c,z=h,K=u,Ie=m,c>=0?(y=o,A=d,I=f,O=p,Y=_,F=g,te=S,ee=P):(y=d,A=o,I=p,O=f,Y=g,F=_,te=P,ee=S)):w>=E?(D=o,z=f,K=_,Ie=S,o>=0?(y=d,A=c,I=p,O=h,Y=g,F=u,te=P,ee=m):(y=c,A=d,I=h,O=p,Y=u,F=g,te=m,ee=P)):(D=d,z=p,K=g,Ie=P,d>=0?(y=c,A=o,I=h,O=f,Y=u,F=_,te=m,ee=S):(y=o,A=c,I=f,O=h,Y=_,F=u,te=S,ee=m)),D===0)return null;const ae=y/D,Me=A/D,be=1/D,xe=I-ae*z,Ue=O-Me*z,de=Y-ae*K,Fe=F-Me*K,He=te-ae*Ie,We=ee-Me*Ie,Xe=He*Fe-We*de,Ze=xe*We-Ue*He,ft=de*Ue-Fe*xe;if(s){if(Xe<0||Ze<0||ft<0)return null}else if((Xe<0||Ze<0||ft<0)&&(Xe>0||Ze>0||ft>0))return null;const Ye=Xe+Ze+ft;if(Ye===0)return null;const pt=be*(Xe*z+Ze*K+ft*Ie);return(Ye>0?pt<0:pt>0)?null:this.at(pt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gs extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vc=new Wt,ws=new Lh,po=new es,Wc=new ce,mo=new ce,go=new ce,xo=new ce,Ga=new ce,vo=new ce,Xc=new ce,_o=new ce;class Lt extends hn{constructor(e=new fn,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){vo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){const d=l[c],h=r[c];d!==0&&(Ga.fromBufferAttribute(h,e),a?vo.addScaledVector(Ga,d):vo.addScaledVector(Ga.sub(t),d))}t.add(vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(po.containsPoint(ws.origin)===!1&&(ws.intersectSphere(po,Wc)===null||ws.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Vc.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Vc),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,_=f.length;u<_;u++){const g=f[u],m=a[g.materialIndex],S=Math.max(g.start,p.start),P=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,w=P;v<w;v+=3){const E=l.getX(v),y=l.getX(v+1),A=l.getX(v+2);s=yo(this,m,e,i,o,d,h,E,y,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const S=l.getX(g),P=l.getX(g+1),v=l.getX(g+2);s=yo(this,a,e,i,o,d,h,S,P,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,_=f.length;u<_;u++){const g=f[u],m=a[g.materialIndex],S=Math.max(g.start,p.start),P=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,w=P;v<w;v+=3){const E=v,y=v+1,A=v+2;s=yo(this,m,e,i,o,d,h,E,y,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const S=g,P=g+1,v=g+2;s=yo(this,a,e,i,o,d,h,S,P,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Ih(n,e,t,i,s,r,a,l){let c;if(e.side===On?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===zs,l),c===null)return null;_o.copy(l),_o.applyMatrix4(n.matrixWorld);const o=t.ray.origin.distanceTo(_o);return o<t.near||o>t.far?null:{distance:o,point:_o.clone(),object:n}}function yo(n,e,t,i,s,r,a,l,c,o){n.getVertexPosition(l,mo),n.getVertexPosition(c,go),n.getVertexPosition(o,xo);const d=Ih(n,e,t,i,mo,go,xo,Xc);if(d){const h=new ce;gi.getBarycoord(Xc,mo,go,xo,h),s&&(d.uv=gi.getInterpolatedAttribute(s,l,c,o,h,new dt)),r&&(d.uv1=gi.getInterpolatedAttribute(r,l,c,o,h,new dt)),a&&(d.normal=gi.getInterpolatedAttribute(a,l,c,o,h,new ce),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:l,b:c,c:o,normal:new ce,materialIndex:0};gi.getNormal(mo,go,xo,f.normal),d.face=f,d.barycoord=h}return d}class Gr extends Dn{constructor(e=null,t=1,i=1,s,r,a,l,c,o=En,d=En,h,f){super(null,a,l,c,o,d,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qc extends Tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new Wt,$c=new Wt,bo=[],Yc=new yi,Dh=new Wt,Sr=new Lt,Er=new es;class fi extends Lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Yc.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Yc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Er.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),$c.multiplyMatrices(i,Js),Sr.matrixWorld=$c,Sr.raycast(e,bo);for(let a=0,l=bo.length;a<l;a++){const c=bo[a];c.instanceId=r,c.object=this,t.push(c)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,uc,jn));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<i.length;o++)a+=i[o];const l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ss=new es,zh=new dt(.5,.5),Mo=new ce;class hr{constructor(e=new hs,t=new hs,i=new hs,s=new hs,r=new hs,a=new hs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],d=r[4],h=r[5],f=r[6],p=r[7],u=r[8],_=r[9],g=r[10],m=r[11],S=r[12],P=r[13],v=r[14],w=r[15];if(s[0].setComponents(o-a,p-d,m-u,w-S).normalize(),s[1].setComponents(o+a,p+d,m+u,w+S).normalize(),s[2].setComponents(o+l,p+h,m+_,w+P).normalize(),s[3].setComponents(o-l,p-h,m-_,w-P).normalize(),i)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(o-c,p-f,m-g,w-v).normalize();else if(s[4].setComponents(o-c,p-f,m-g,w-v).normalize(),t===vi)s[5].setComponents(o+c,p+f,m+g,w+v).normalize();else if(t===Zr)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const t=zh.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kc=new Wt;class ha{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hr),i[s].setFromProjectionMatrix(Kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ha().copy(this)}}function Va(n,e){return n-e}function kh(n,e){return n.z-e.z}function Nh(n,e){return e.z-n.z}class Uh{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const l=r[this.index];a.push(l),this.index++,l.start=e,l.count=t,l.z=i,l.index=s}reset(){this.list.length=0,this.index=0}}const Bn=new Wt,Fh=new Et(1,1,1),Oh=new hr,Bh=new ha,wo=new yi,Es=new es,Wa=new ce,Jc=new ce,Zc=new ce,Hh=new ce,Xa=new Uh,Pn=new Lt,So=[];function Gh(n,e,t=0){const i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Si(n,e){if(n.constructor!==e.constructor){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{const t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}class Vh extends Lt{constructor(e,t,i=t*2,s){super(new fn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),i=new Gr(t,e,e,oi,jn);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),i=new Gr(t,e,e,fa,bi);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),i=new Gr(t,e,e,oi,jn);i.colorSpace=Ft.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){const t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const a=e.getAttribute(r),{array:l,itemSize:c,normalized:o}=a,d=new l.constructor(i*c),h=new Tn(d,c,o);t.setAttribute(r,h)}if(e.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Tn(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Bn),this.getBoundingBoxAt(r,wo).applyMatrix4(Bn),e.union(wo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Bn),this.getBoundingSphereAt(r,Es).applyMatrix4(Bn),e.union(Es)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Va),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;Bn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(Fh.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Va),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),l=this._geometryInfo[e];if(s&&a.count>l.reservedIndexCount||t.attributes.position.count>l.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=l.vertexStart,o=l.reservedVertexCount;l.vertexCount=t.getAttribute("position").count;for(const d in i.attributes){const h=t.getAttribute(d),f=i.getAttribute(d);Gh(h,f,c);const p=h.itemSize;for(let u=h.count,_=o;u<_;u++){const g=c+u;for(let m=0;m<p;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(c*p,o*p)}if(s){const d=l.indexStart,h=l.reservedIndexCount;l.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(d+f,c+a.getX(f));for(let f=a.count,p=h;f<p;f++)r.setX(d+f,c);r.needsUpdate=!0,r.addUpdateRange(d,l.reservedIndexCount)}return l.start=s?l.indexStart:l.vertexStart,l.count=s?l.indexCount:l.vertexCount,l.boundingBox=null,t.boundingBox!==null&&(l.boundingBox=t.boundingBox.clone()),l.boundingSphere=null,t.boundingSphere!==null&&(l.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const i=this._geometryInfo,s=i.map((a,l)=>l).sort((a,l)=>i[a].vertexStart-i[l].vertexStart),r=this.geometry;for(let a=0,l=i.length;a<l;a++){const c=s[a],o=i[c];if(o.active!==!1){if(r.index!==null){if(o.indexStart!==t){const{indexStart:d,vertexStart:h,reservedIndexCount:f}=o,p=r.index,u=p.array,_=e-h;for(let g=d;g<d+f;g++)u[g]=u[g]+_;p.array.copyWithin(t,d,d+f),p.addUpdateRange(t,f),p.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){const{vertexStart:d,reservedVertexCount:h}=o,f=r.attributes;for(const p in f){const u=f[p],{array:_,itemSize:g}=u;_.copyWithin(e*g,d*g,(d+h)*g),u.addUpdateRange(e*g,h*g),u.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=r.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new yi,a=i.index,l=i.attributes.position;for(let c=s.start,o=s.start+s.count;c<o;c++){let d=c;a&&(d=a.getX(d)),r.expandByPoint(Wa.fromBufferAttribute(l,d))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new es;this.getBoundingBoxAt(e,wo),wo.getCenter(r.center);const a=i.index,l=i.attributes.position;let c=0;for(let o=s.start,d=s.start+s.count;o<d;o++){let h=o;a&&(h=a.getX(h)),Wa.fromBufferAttribute(l,h),c=Math.max(c,r.center.distanceToSquared(Wa))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){const t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Va);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);Si(this._multiDrawCounts,s),Si(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const a=new Int32Array(e),l=new Int32Array(e),c=new Int32Array(e);Si(this._mergedDrawCounts,a),Si(this._mergedDrawStarts,l),Si(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=l,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;const o=this._indirectTexture,d=this._matricesTexture,h=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Si(o.image.data,this._indirectTexture.image.data),d.dispose(),this._initMatricesTexture(),Si(d.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),Si(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const i=[...this._geometryInfo].filter(l=>l.active);if(Math.max(...i.map(l=>l.vertexStart+l.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new fn,this._initializeGeometry(r));const a=this.geometry;r.index&&Si(r.index.array,a.index.array);for(const l in r.attributes)Si(r.attributes[l].array,a.attributes[l].array);this._visibilityChanged=!0}raycast(e,t){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Pn.material=this.material,Pn.geometry.index=a.index,Pn.geometry.attributes=a.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new yi),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new es);for(let l=0,c=i.length;l<c;l++){if(!i[l].visible||!i[l].active)continue;const o=i[l].geometryIndex,d=s[o];Pn.geometry.setDrawRange(d.start,d.count),this.getMatrixAt(l,Pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(o,Pn.geometry.boundingBox),this.getBoundingSphereAt(o,Pn.geometry.boundingSphere),Pn.raycast(e,So);for(let h=0,f=So.length;h<f;h++){const p=So[h];p.object=this,p.batchId=l,t.push(p)}So.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let a=r===null?1:r.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,a=t.attributes.position.count>65535?4:2);const c=this._instanceInfo,o=this._multiDrawStarts,d=this._multiDrawCounts,h=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,u=this._geometryInfo,_=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,S=e.isArrayCamera?Bh:Oh;_&&(e.isArrayCamera?S.setFromArrayCamera(e):(Bn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),S.setFromProjectionMatrix(Bn,e.coordinateSystem,e.reversedDepth)));let P=0,v=0;if(this.sortObjects){Bn.copy(this.matrixWorld).invert(),Jc.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Bn),Zc.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Bn);for(let y=0,A=c.length;y<A;y++)if(c[y].visible&&c[y].active){const D=c[y].geometryIndex;this.getMatrixAt(y,Bn),this.getBoundingSphereAt(D,Es).applyMatrix4(Bn);let I=!1;if(_&&(I=!S.intersectsSphere(Es)),!I){const O=u[D],z=Hh.subVectors(Es.center,Jc).dot(Zc);Xa.push(O.start,O.count,z,y)}}const w=Xa.list,E=this.customSort;E===null?w.sort(i.transparent?Nh:kh):E.call(this,w,e);for(let y=0,A=w.length;y<A;y++){const D=w[y],I=D.start*a*l,O=D.count*l;s==="merged"?v>0&&h[v-1]===I&&f[v-1]===O?p[v-1]++:(h[v]=I,f[v]=O,p[v]=1,v++):(o[P]=I,d[P]=O),m[P]=D.index,P++}Xa.reset()}else for(let w=0,E=c.length;w<E;w++)if(c[w].visible&&c[w].active){const y=c[w].geometryIndex;let A=!1;if(_&&(this.getMatrixAt(w,Bn),this.getBoundingSphereAt(y,Es).applyMatrix4(Bn),A=!S.intersectsSphere(Es)),!A){const D=u[y],I=D.start*a*l,O=D.count*l;s==="merged"?v>0&&h[v-1]===I&&f[v-1]===O?p[v-1]++:(h[v]=I,f[v]=O,p[v]=1,v++):(o[P]=I,d[P]=O),m[P]=w,P++}}g.needsUpdate=!0,this._multiDrawCount=P,this._mergedDrawCount=v,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}}class Vd extends Dn{constructor(e=[],t=dr,i,s,r,a,l,c,o,d){super(e,t,i,s,r,a,l,c,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xo extends Dn{constructor(e,t,i,s,r,a,l,c,o){super(e,t,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pr extends Dn{constructor(e,t,i=bi,s,r,a,l=En,c=En,o,d=xs,h=1){if(d!==xs&&d!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,l,c,d,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wd extends pr{constructor(e,t=bi,i=dr,s,r,a=En,l=En,c,o=xs){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,l,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xd extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yt extends fn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],o=[],d=[],h=[];let f=0,p=0;u("z","y","x",-1,-1,i,t,e,a,r,0),u("z","y","x",1,-1,i,t,-e,a,r,1),u("x","z","y",1,1,e,i,t,s,a,2),u("x","z","y",1,-1,e,i,-t,s,a,3),u("x","y","z",1,-1,e,t,i,s,r,4),u("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2));function u(_,g,m,S,P,v,w,E,y,A,D){const I=v/y,O=w/A,z=v/2,Y=w/2,F=E/2,K=y+1,te=A+1;let ee=0,Ie=0;const ae=new ce;for(let Me=0;Me<te;Me++){const be=Me*O-Y;for(let xe=0;xe<K;xe++){const Ue=xe*I-z;ae[_]=Ue*S,ae[g]=be*P,ae[m]=F,o.push(ae.x,ae.y,ae.z),ae[_]=0,ae[g]=0,ae[m]=E>0?1:-1,d.push(ae.x,ae.y,ae.z),h.push(xe/y),h.push(1-Me/A),ee+=1}}for(let Me=0;Me<A;Me++)for(let be=0;be<y;be++){const xe=f+be+K*Me,Ue=f+be+K*(Me+1),de=f+(be+1)+K*(Me+1),Fe=f+(be+1)+K*Me;c.push(xe,Ue,Fe),c.push(Ue,de,Fe),Ie+=6}l.addGroup(p,Ie,D),p+=Ie,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gc extends fn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],c=[],o=[],d=t/2,h=Math.PI/2*e,f=t,p=2*h+f,u=i*2+r,_=s+1,g=new ce,m=new ce;for(let S=0;S<=u;S++){let P=0,v=0,w=0,E=0;if(S<=i){const D=S/i,I=D*Math.PI/2;v=-d-e*Math.cos(I),w=e*Math.sin(I),E=-e*Math.cos(I),P=D*h}else if(S<=i+r){const D=(S-i)/r;v=-d+D*t,w=e,E=0,P=h+D*f}else{const D=(S-i-r)/i,I=D*Math.PI/2;v=d+e*Math.sin(I),w=e*Math.cos(I),E=e*Math.sin(I),P=h+f+D*h}const y=Math.max(0,Math.min(1,P/p));let A=0;S===0?A=.5/s:S===u&&(A=-.5/s);for(let D=0;D<=s;D++){const I=D/s,O=I*Math.PI*2,z=Math.sin(O),Y=Math.cos(O);m.x=-w*Y,m.y=v,m.z=w*z,l.push(m.x,m.y,m.z),g.set(-w*Y,E,w*z),g.normalize(),c.push(g.x,g.y,g.z),o.push(I+A,y)}if(S>0){const D=(S-1)*_;for(let I=0;I<s;I++){const O=D+I,z=D+I+1,Y=S*_+I,F=S*_+I+1;a.push(O,z,Y),a.push(z,F,Y)}}}this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ci extends fn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const o=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],f=[],p=[];let u=0;const _=[],g=i/2;let m=0;S(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(p,2));function S(){const v=new ce,w=new ce;let E=0;const y=(t-e)/i;for(let A=0;A<=r;A++){const D=[],I=A/r,O=I*(t-e)+e;for(let z=0;z<=s;z++){const Y=z/s,F=Y*c+l,K=Math.sin(F),te=Math.cos(F);w.x=O*K,w.y=-I*i+g,w.z=O*te,h.push(w.x,w.y,w.z),v.set(K,y,te).normalize(),f.push(v.x,v.y,v.z),p.push(Y,1-I),D.push(u++)}_.push(D)}for(let A=0;A<s;A++)for(let D=0;D<r;D++){const I=_[D][A],O=_[D+1][A],z=_[D+1][A+1],Y=_[D][A+1];(e>0||D!==0)&&(d.push(I,O,Y),E+=3),(t>0||D!==r-1)&&(d.push(O,z,Y),E+=3)}o.addGroup(m,E,0),m+=E}function P(v){const w=u,E=new dt,y=new ce;let A=0;const D=v===!0?e:t,I=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*I,0),f.push(0,I,0),p.push(.5,.5),u++;const O=u;for(let z=0;z<=s;z++){const F=z/s*c+l,K=Math.cos(F),te=Math.sin(F);y.x=D*te,y.y=g*I,y.z=D*K,h.push(y.x,y.y,y.z),f.push(0,I,0),E.x=K*.5+.5,E.y=te*.5*I+.5,p.push(E.x,E.y),u++}for(let z=0;z<s;z++){const Y=w+z,F=O+z;v===!0?d.push(F,F+1,Y):d.push(F+1,F,Y),A+=3}o.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){St("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const d=i[s],f=i[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new dt:new ce);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new ce,s=[],r=[],a=[],l=new ce,c=new Wt;for(let p=0;p<=e;p++){const u=p/e;s[p]=this.getTangentAt(u,new ce)}r[0]=new ce,a[0]=new ce;let o=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=o&&(o=d,i.set(1,0,0)),h<=o&&(o=h,i.set(0,1,0)),f<=o&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const u=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,u))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class qd extends ts{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new dt){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=o-this.aY;c=f*d-p*h+this.aX,o=f*h+p*d+this.aY}return i.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wh extends qd{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let n=0,e=0,t=0,i=0;function s(r,a,l,c){n=r,e=l,t=-3*r+3*a-2*l-c,i=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,d,h){let f=(a-r)/o-(l-r)/(o+d)+(l-a)/d,p=(l-a)/d-(c-a)/(d+h)+(c-l)/h;f*=d,p*=d,s(a,l,f,p)},calc:function(r){const a=r*r,l=a*r;return n+e*r+t*a+i*l}}}const jc=new ce,Qc=new ce,qa=new xc,$a=new xc,Ya=new xc;class $d extends ts{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ce){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,d;this.closed||l>0?o=s[(l-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),o=Qc);const h=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=jc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(o.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),qa.initNonuniformCatmullRom(o.x,h.x,f.x,d.x,u,_,g),$a.initNonuniformCatmullRom(o.y,h.y,f.y,d.y,u,_,g),Ya.initNonuniformCatmullRom(o.z,h.z,f.z,d.z,u,_,g)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(o.x,h.x,f.x,d.x,this.tension),$a.initCatmullRom(o.y,h.y,f.y,d.y,this.tension),Ya.initCatmullRom(o.z,h.z,f.z,d.z,this.tension));return i.set(qa.calc(c),$a.calc(c),Ya.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eu(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*l+r*n+t}function Xh(n,e){const t=1-n;return t*t*e}function qh(n,e){return 2*(1-n)*n*e}function $h(n,e){return n*n*e}function Vr(n,e,t,i){return Xh(n,e)+qh(n,t)+$h(n,i)}function Yh(n,e){const t=1-n;return t*t*t*e}function Kh(n,e){const t=1-n;return 3*t*t*n*e}function Jh(n,e){return 3*(1-n)*n*n*e}function Zh(n,e){return n*n*n*e}function Wr(n,e,t,i,s){return Yh(n,e)+Kh(n,t)+Jh(n,i)+Zh(n,s)}class jh extends ts{constructor(e=new dt,t=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new dt){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Wr(e,s.x,r.x,a.x,l.x),Wr(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qh extends ts{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Wr(e,s.x,r.x,a.x,l.x),Wr(e,s.y,r.y,a.y,l.y),Wr(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ep extends ts{constructor(e=new dt,t=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new dt){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new dt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tp extends ts{constructor(e=new ce,t=new ce){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends ts{constructor(e=new dt,t=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new dt){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yd extends ts{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ip extends ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new dt){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(eu(l,c.x,o.x,d.x,h.x),eu(l,c.y,o.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new dt().fromArray(s))}return this}}var sp=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:$d,CubicBezierCurve:jh,CubicBezierCurve3:Qh,EllipseCurve:qd,LineCurve:ep,LineCurve3:tp,QuadraticBezierCurve:np,QuadraticBezierCurve3:Yd,SplineCurve:ip});class Yi extends fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),o=l+1,d=c+1,h=e/l,f=t/c,p=[],u=[],_=[],g=[];for(let m=0;m<d;m++){const S=m*f-a;for(let P=0;P<o;P++){const v=P*h-r;u.push(v,-S,0),_.push(0,0,1),g.push(P/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<l;S++){const P=S+o*m,v=S+o*(m+1),w=S+1+o*(m+1),E=S+1+o*m;p.push(P,v,E),p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ps extends fn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let o=0;const d=[],h=new ce,f=new ce,p=[],u=[],_=[],g=[];for(let m=0;m<=i;m++){const S=[],P=m/i,v=a+P*l,w=e*Math.cos(v),E=Math.sqrt(e*e-w*w);let y=0;m===0&&a===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const D=A/t,I=s+D*r;h.x=-E*Math.cos(I),h.y=w,h.z=E*Math.sin(I),u.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(D+y,1-P),S.push(o++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const P=d[m][S+1],v=d[m][S],w=d[m+1][S],E=d[m+1][S+1];(m!==0||a>0)&&p.push(P,v,E),(m!==i-1||c<Math.PI)&&p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vc extends fn{constructor(e=new Yd(new ce(-1,-1,0),new ce(-1,1,0),new ce(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const l=new ce,c=new ce,o=new dt;let d=new ce;const h=[],f=[],p=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(p,2));function _(){for(let P=0;P<t;P++)g(P);g(r===!1?t:0),S(),m()}function g(P){d=e.getPointAt(P/t,d);const v=a.normals[P],w=a.binormals[P];for(let E=0;E<=s;E++){const y=E/s*Math.PI*2,A=Math.sin(y),D=-Math.cos(y);c.x=D*v.x+A*w.x,c.y=D*v.y+A*w.y,c.z=D*v.z+A*w.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=d.x+i*c.x,l.y=d.y+i*c.y,l.z=d.z+i*c.z,h.push(l.x,l.y,l.z)}}function m(){for(let P=1;P<=t;P++)for(let v=1;v<=s;v++){const w=(s+1)*(P-1)+(v-1),E=(s+1)*P+(v-1),y=(s+1)*P+v,A=(s+1)*(P-1)+v;u.push(w,E,A),u.push(E,y,A)}}function S(){for(let P=0;P<=t;P++)for(let v=0;v<=s;v++)o.x=P/t,o.y=v/s,p.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vc(new sp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function mr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(tu(s))s.isRenderTargetTexture?(St("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tu(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=mr(n[t]);for(const s in i)e[s]=i[s]}return e}function tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const op={clone:mr,merge:Nn};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class cp extends vs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wn extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class up extends xr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dp extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fp extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _c extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hp extends _c{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ka=new Wt,nu=new ce,iu=new ce;class Jd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Zr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(Ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Eo=new ce,To=new bn,Ei=new ce;class Zd extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,To,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Eo,To,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const cs=new ce,su=new dt,ru=new dt;class Jn extends Zd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,su,ru),t.subVectors(ru,su)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pp extends Jd{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=oa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class mp extends _c{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class gp extends Jd{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class jd extends _c{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Qd extends Zd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zs=-90,js=1;class Xl extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Zs,js,e,t);s.layers=this.layers,this.add(s);const r=new Jn(Zs,js,e,t);r.layers=this.layers,this.add(r);const a=new Jn(Zs,js,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Zs,js,e,t);l.layers=this.layers,this.add(l);const c=new Jn(Zs,js,e,t);c.layers=this.layers,this.add(c);const o=new Jn(Zs,js,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(const o of t)this.remove(o);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,o,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class xp extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ou(n,e,t,i){const s=vp(i);switch(t){case Ld:return n*e;case uc:return n*e/s.components*s.byteLength;case fa:return n*e/s.components*s.byteLength;case ks:return n*e*2/s.components*s.byteLength;case dc:return n*e*2/s.components*s.byteLength;case Id:return n*e*3/s.components*s.byteLength;case oi:return n*e*4/s.components*s.byteLength;case fc:return n*e*4/s.components*s.byteLength;case Bo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:case vl:return Math.max(n,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(e,8)/2;case _l:case yl:case Ml:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case ea:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Bl:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ta:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vp(n){switch(n){case Vn:case Ad:return{byteLength:1,components:1};case Jr:case Rd:case Mi:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case bi:case ac:case jn:return{byteLength:4,components:1};case Cd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?St("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);function ef(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _p(n){const e=new WeakMap;function t(l,c){const o=l.array,d=l.usage,h=o.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,o,d),l.onUploadCallback();let p;if(o instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=n.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=n.SHORT;else if(o instanceof Uint32Array)p=n.UNSIGNED_INT;else if(o instanceof Int32Array)p=n.INT;else if(o instanceof Int8Array)p=n.BYTE;else if(o instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,o){const d=c.array,h=c.updateRanges;if(n.bindBuffer(o,l),h.length===0)n.bufferSubData(o,0,d);else{h.sort((p,u)=>p.start-u.start);let f=0;for(let p=1;p<h.length;p++){const u=h[f],_=h[p];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,u=h.length;p<u;p++){const _=h[p];n.bufferSubData(o,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,v0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform float backgroundBlurriness;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:yp,alphahash_pars_fragment:bp,alphamap_fragment:Mp,alphamap_pars_fragment:wp,alphatest_fragment:Sp,alphatest_pars_fragment:Ep,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Rp,batching_vertex:Cp,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Ip,iridescence_fragment:Dp,bumpmap_pars_fragment:zp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:Hp,color_vertex:Gp,common:Vp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:$p,emissivemap_pars_fragment:Yp,colorspace_fragment:Kp,colorspace_pars_fragment:Jp,envmap_fragment:Zp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:e0,envmap_physical_pars_fragment:d0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:u0,lights_toon_fragment:f0,lights_toon_pars_fragment:h0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:v0,lights_fragment_maps:_0,lights_fragment_end:y0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:E0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:L0,morphinstance_vertex:I0,morphcolor_vertex:D0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:N0,normal_fragment_begin:U0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:H0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:q0,opaque_fragment:$0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:J0,dithering_fragment:Z0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:hm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:xm,worldpos_vertex:vm,background_vert:_m,background_frag:ym,backgroundCube_vert:bm,backgroundCube_frag:Mm,cube_vert:wm,cube_frag:Sm,depth_vert:Em,depth_frag:Tm,distance_vert:Am,distance_frag:Rm,equirect_vert:Cm,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Im,meshbasic_vert:Dm,meshbasic_frag:zm,meshlambert_vert:km,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:Hm,meshphong_frag:Gm,meshphysical_vert:Vm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:$m,points_frag:Ym,shadow_vert:Km,shadow_frag:Jm,sprite_vert:Zm,sprite_frag:jm},it={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Li={basic:{uniforms:Nn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Nn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Nn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Nn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Nn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Et(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Nn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Nn([it.points,it.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Nn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Nn([it.common,it.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Nn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Nn([it.sprite,it.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Nn([it.common,it.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Nn([it.lights,it.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Li.physical={uniforms:Nn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Ao={r:0,b:0,g:0},Qm=new Wt,tf=new Ct;tf.set(-1,0,0,0,1,0,0,0,1);function eg(n,e,t,i,s,r){const a=new Et(0);let l=s===!0?0:1,c,o,d=null,h=0,f=null;function p(S){let P=S.isScene===!0?S.background:null;if(P&&P.isTexture){const v=S.backgroundBlurriness>0;P=e.get(P,v)}return P}function u(S){let P=!1;const v=p(S);v===null?g(a,l):v&&v.isColor&&(g(v,1),P=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,P){const v=p(P);v&&v.isCubeTexture?(o===void 0&&(o=new Lt(new Yt(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:mr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(P.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(tf),o.material.toneMapped=Ft.getTransfer(v.colorSpace)!==Kt,(d!==v||h!==v.version||f!==n.toneMapping)&&(o.material.needsUpdate=!0,d=v,h=v.version,f=n.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Lt(new Yi(2,2),new vs({name:"BackgroundMaterial",uniforms:mr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(v.colorSpace)!==Kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,P){S.getRGB(Ao,Kd(n)),t.buffers.color.setClear(Ao.r,Ao.g,Ao.b,P,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,P=1){a.set(S),l=P,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,g(a,l)},render:u,addToRenderList:_,dispose:m}}function tg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function l(O,z,Y,F,K){let te=!1;const ee=h(O,F,Y,z);r!==ee&&(r=ee,o(r.object)),te=p(O,F,Y,K),te&&u(O,F,Y,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,v(O,z,Y,F),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function o(O){return n.bindVertexArray(O)}function d(O){return n.deleteVertexArray(O)}function h(O,z,Y,F){const K=F.wireframe===!0;let te=i[z.id];te===void 0&&(te={},i[z.id]=te);const ee=O.isInstancedMesh===!0?O.id:0;let Ie=te[ee];Ie===void 0&&(Ie={},te[ee]=Ie);let ae=Ie[Y.id];ae===void 0&&(ae={},Ie[Y.id]=ae);let Me=ae[K];return Me===void 0&&(Me=f(c()),ae[K]=Me),Me}function f(O){const z=[],Y=[],F=[];for(let K=0;K<t;K++)z[K]=0,Y[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:F,object:O,attributes:{},index:null}}function p(O,z,Y,F){const K=r.attributes,te=z.attributes;let ee=0;const Ie=Y.getAttributes();for(const ae in Ie)if(Ie[ae].location>=0){const be=K[ae];let xe=te[ae];if(xe===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),be===void 0||be.attribute!==xe||xe&&be.data!==xe.data)return!0;ee++}return r.attributesNum!==ee||r.index!==F}function u(O,z,Y,F){const K={},te=z.attributes;let ee=0;const Ie=Y.getAttributes();for(const ae in Ie)if(Ie[ae].location>=0){let be=te[ae];be===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(be=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(be=O.instanceColor));const xe={};xe.attribute=be,be&&be.data&&(xe.data=be.data),K[ae]=xe,ee++}r.attributes=K,r.attributesNum=ee,r.index=F}function _(){const O=r.newAttributes;for(let z=0,Y=O.length;z<Y;z++)O[z]=0}function g(O){m(O,0)}function m(O,z){const Y=r.newAttributes,F=r.enabledAttributes,K=r.attributeDivisors;Y[O]=1,F[O]===0&&(n.enableVertexAttribArray(O),F[O]=1),K[O]!==z&&(n.vertexAttribDivisor(O,z),K[O]=z)}function S(){const O=r.newAttributes,z=r.enabledAttributes;for(let Y=0,F=z.length;Y<F;Y++)z[Y]!==O[Y]&&(n.disableVertexAttribArray(Y),z[Y]=0)}function P(O,z,Y,F,K,te,ee){ee===!0?n.vertexAttribIPointer(O,z,Y,K,te):n.vertexAttribPointer(O,z,Y,F,K,te)}function v(O,z,Y,F){_();const K=F.attributes,te=Y.getAttributes(),ee=z.defaultAttributeValues;for(const Ie in te){const ae=te[Ie];if(ae.location>=0){let Me=K[Ie];if(Me===void 0&&(Ie==="instanceMatrix"&&O.instanceMatrix&&(Me=O.instanceMatrix),Ie==="instanceColor"&&O.instanceColor&&(Me=O.instanceColor)),Me!==void 0){const be=Me.normalized,xe=Me.itemSize,Ue=e.get(Me);if(Ue===void 0)continue;const de=Ue.buffer,Fe=Ue.type,He=Ue.bytesPerElement,We=Fe===n.INT||Fe===n.UNSIGNED_INT||Me.gpuType===ac;if(Me.isInterleavedBufferAttribute){const Xe=Me.data,Ze=Xe.isInterleavedBuffer===!0?Xe.stride:Xe.itemSize,ft=Me.offset;if(Xe.isInstancedInterleavedBuffer||Xe.isInstancedBufferAttribute){for(let Ye=0;Ye<ae.locationSize;Ye++)m(ae.location+Ye,Xe.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Xe.meshPerAttribute*Xe.count)}else for(let Ye=0;Ye<ae.locationSize;Ye++)g(ae.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Ye=0;Ye<ae.locationSize;Ye++)P(ae.location+Ye,xe/ae.locationSize,Fe,be,Ze*He,(ft+xe/ae.locationSize*Ye)*He,We)}else{if(Me.isInstancedBufferAttribute){for(let Xe=0;Xe<ae.locationSize;Xe++)m(ae.location+Xe,Me.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Xe=0;Xe<ae.locationSize;Xe++)g(ae.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Xe=0;Xe<ae.locationSize;Xe++)P(ae.location+Xe,xe/ae.locationSize,Fe,be,xe*He,xe/ae.locationSize*Xe*He,We)}}else if(ee!==void 0){const be=ee[Ie];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(ae.location,be);break;case 3:n.vertexAttrib3fv(ae.location,be);break;case 4:n.vertexAttrib4fv(ae.location,be);break;default:n.vertexAttrib1fv(ae.location,be)}}}}S()}function w(){D();for(const O in i){const z=i[O];for(const Y in z){const F=z[Y];for(const K in F){const te=F[K];for(const ee in te)d(te[ee].object),delete te[ee];delete F[K]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;const z=i[O.id];for(const Y in z){const F=z[Y];for(const K in F){const te=F[K];for(const ee in te)d(te[ee].object),delete te[ee];delete F[K]}}delete i[O.id]}function y(O){for(const z in i){const Y=i[z];for(const F in Y){const K=Y[F];if(K[O.id]===void 0)continue;const te=K[O.id];for(const ee in te)d(te[ee].object),delete te[ee];delete K[O.id]}}}function A(O){for(const z in i){const Y=i[z],F=O.isInstancedMesh===!0?O.id:0,K=Y[F];if(K!==void 0){for(const te in K){const ee=K[te];for(const Ie in ee)d(ee[Ie].object),delete ee[Ie];delete K[te]}delete Y[F],Object.keys(Y).length===0&&delete i[z]}}}function D(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function ng(n,e,t){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),t.update(o,i,1)}function a(c,o,d){d!==0&&(n.drawArraysInstanced(i,c,o,d),t.update(o,i,d))}function l(c,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,d);let f=0;for(let p=0;p<d;p++)f+=o[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ig(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==oi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){const A=y===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Vn&&y!==jn&&!A&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const d=c(o);d!==o&&(St("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&St("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&St("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:v,maxSamples:w,samples:E}}function sg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new hs,l=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const u=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||u===null||u.length===0||r&&!g)r?d(null):o();else{const S=r?0:i,P=S*4;let v=m.clippingState||null;c.value=v,v=d(u,f,P,p);for(let w=0;w!==P;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,p,u){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,u!==!0||g===null){const m=p+_*4,S=f.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,v=p;P!==_;++P,v+=4)a.copy(h[P]).applyMatrix4(S,l),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class yc extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new vs({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:cr});r.uniforms.tEquirect.value=t;const a=new Lt(s,r),l=t.minFilter;return t.minFilter===ji&&(t.minFilter=Wn),new Xl(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const au=256,rg=3,og=20,nf=256,sf=16,ag=3,lg=new ce,cg=new Et;class jr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new Lt(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:l=lg}=r,c=this._renderer;this._setSize(a);const o=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(cg));const g=new Xl(i,s,d);return g.position.copy(l),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=u,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(au,ch(e))}_fromTexture(e,t){e.mapping===dr||e.mapping===Yr?this._setSize(e.image.length===0?au:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=lu(e,!1,!1),i=Math.log2(e)-rg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===dr||e.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ug(),this._integrationMaterial=dg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sf);for(let a=0;a<=i;a++){const l=jr.lodToRoughness(a,i);if(a>i-ag)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(nf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function lu(n,e,t){return new yc(n,{minFilter:ji,generateMipmaps:e,type:Mi,colorSpace:ia,depthBuffer:t})}function eo(n,e,t){return new vs({name:n,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:On,blending:cr,depthTest:!1,depthWrite:!1})}function ug(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function dg(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function fg(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function cu(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===xa||p===va)if(e.has(f)){const u=e.get(f).texture;return l(u,f.mapping)}else{const u=f.image;if(u&&u.height>0){const _=new yc(u.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",o),l(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,u=p===xa||p===va,_=p===dr||p===Yr;if(u||_){let g=t.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new jr(n)),g=u?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const S=f.image;return u&&S&&S.height>0||_&&S&&c(S)?(i===null&&(i=new jr(n)),g=u?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function l(f,p){return p===xa?f.mapping=dr:p===va&&(f.mapping=Yr),f}function c(f){let p=0;const u=6;for(let _=0;_<u;_++)f[_]!==void 0&&p++;return p===u}function o(f){const p=f.target;p.removeEventListener("dispose",o);const u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function d(f){const p=f.target;p.removeEventListener("dispose",d);const u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function pg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Wo("WebGLRenderer: "+i+" extension not supported."),s}}}function mg(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);const _=r.get(u);_&&(e.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(u){const _=u.attributes;for(const g in _)e.update(_[g],n.ARRAY_BUFFER)}function h(u){const _=u.index,g=u.attributes.position;let m=0;if(g===void 0)return;const S=_!==null?_.array.length:g.array.length/3-1,P=g.count>=65535?Gd:Hd,v=new P(Math.ceil(S/3)*6,1),w=v.array;if(_!==null){const y=_.array;m=_.version;for(let A=0,D=0;A<S;A+=3){const I=y[A+0],O=y[A+1],z=y[A+2];w[D++]=I,w[D++]=O,w[D++]=O,w[D++]=z,w[D++]=z,w[D++]=I}}else{m=g.version;for(let y=0,A=0;y<S;y+=3){const D=y+0,I=y+1,O=y+2;w[A++]=D,w[A++]=I,w[A++]=I,w[A++]=O,w[A++]=O,w[A++]=D}}v.version=m;const E=r.get(u);E&&e.remove(E),r.set(u,v)}function f(u){const _=r.get(u);if(_){const g=u.index;g!==null&&_.version<g.version&&h(u)}else h(u);return r.get(u)}function p(){for(const u in s){const _=s[u].deref();_!==void 0&&c(_)}}return{get:o,update:d,getWireframeAttribute:f,dispose:p}}function gg(n,e,t){let i;function s(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function o(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function d(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let _=0;for(let g=0;g<p;g++)_+=f[g];t.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=d}function xg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vg(n,e,t){const i=new WeakMap,s=new an;function r(a,l,c){const o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(l);if(f===void 0||f.count!==h){let D=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();const p=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let P=0;p===!0&&(P=1),u===!0&&(P=2),_===!0&&(P=3);let v=l.attributes.position.count*P,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*w*4*h),y=new Ud(E,v,w,h);y.type=jn,y.needsUpdate=!0;const A=P*4;for(let I=0;I<h;I++){const O=g[I],z=m[I],Y=S[I],F=v*w*4*I;for(let K=0;K<O.count;K++){const te=K*A;p===!0&&(s.fromBufferAttribute(O,K),E[F+te+0]=s.x,E[F+te+1]=s.y,E[F+te+2]=s.z,E[F+te+3]=0),u===!0&&(s.fromBufferAttribute(z,K),E[F+te+4]=s.x,E[F+te+5]=s.y,E[F+te+6]=s.z,E[F+te+7]=0),_===!0&&(s.fromBufferAttribute(Y,K),E[F+te+8]=s.x,E[F+te+9]=s.y,E[F+te+10]=s.z,E[F+te+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new dt(v,w)},i.set(l,f),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<o.length;_++)p+=o[_];const u=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function _g(n,e,t,i,s){let r=new WeakMap;function a(o){const d=s.render.frame,h=o.geometry,f=e.get(o,h);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==d&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){const p=o.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function l(){r=new WeakMap}function c(o){const d=o.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}const yg={[_d]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[Md]:"ACES_FILMIC_TONE_MAPPING",[Sd]:"AGX_TONE_MAPPING",[Ed]:"NEUTRAL_TONE_MAPPING",[wd]:"CUSTOM_TONE_MAPPING"};function bg(n,e,t,i,s,r){const a=new Xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,o=null;const d=new fn;d.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Pt([0,2,0,0,2,0],2));const h=new cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(d,h),p=new Qd(-1,1,1,-1,0,1);let u=null,_=null,g=!1,m,S=null,P=[],v=!1;this.setSize=function(w,E){a.setSize(w,E),l!==null&&l.setSize(w,E),c!==null&&c.setSize(w,E);for(let y=0;y<P.length;y++){const A=P[y];A.setSize&&A.setSize(w,E)}},this.setEffects=function(w){P=w,v=P.length>0&&P[0].isRenderPass===!0;const E=a.width,y=a.height;P.length>0&&l===null&&(l=new Xn(E,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new Xn(E,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&P.some(D=>D.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&o===null&&(o=new pr(E,y),r===!0&&(o.format=ms,o.type=fr)),a.dispose(),a.depthTexture=A?o:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let D=0;D<P.length;D++){const I=P[D];I.setSize&&I.setSize(E,y),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(w,E){if(g||w.toneMapping===ki&&P.length===0)return!1;if(S=E,E!==null){const y=E.width,A=E.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ki,!0},this.hasRenderPass=function(){return v},this.end=function(w,E){w.toneMapping=m,g=!0;let y=a,A=l;for(let D=0;D<P.length;D++){const I=P[D];I.enabled!==!1&&(I.render(w,A,y,E),I.needsSwap!==!1&&(y=A,A=A===l?c:l))}if(u!==w.outputColorSpace||_!==w.toneMapping){u=w.outputColorSpace,_=w.toneMapping,h.defines={},Ft.getTransfer(u)===Kt&&(h.defines.SRGB_TRANSFER="");const D=yg[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(S),w.render(f,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const rf=new Dn,of=new pr(1,1),af=new Wd(1),lf=new Ud,cf=new xh,uf=new Vd,du=[],fu=[],hu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function Tg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;mu.set(i),n.uniformMatrix2fv(this.addr,!1,mu),xn(t,i)}}function Ag(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;pu.set(i),n.uniformMatrix3fv(this.addr,!1,pu),xn(t,i)}}function Rg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),xn(t,i)}}function Cg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function Lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function Ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function Dg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function Ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function ma(n){return n.version===0&&(n.compareFunction=kd,n.needsUpdate=!0),n}function Ug(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(of):r=rf,t.setTexture2D(e||r,s)}function Fg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cf,s)}function Og(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(af):r=uf,t.setTextureCube(e||r,s)}function Bg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lf,s)}function Hg(n){switch(n){case 5126:return Mg;case 35664:return wg;case 35665:return Sg;case 35666:return Eg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ig;case 5125:return Dg;case 36294:return zg;case 36295:return kg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}function Gg(n,e){n.uniform1fv(this.addr,e)}function Vg(n,e){const t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Wg(n,e){const t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Xg(n,e){const t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function qg(n,e){const t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $g(n,e){const t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yg(n,e){const t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kg(n,e){n.uniform1iv(this.addr,e)}function Jg(n,e){n.uniform2iv(this.addr,e)}function Zg(n,e){n.uniform3iv(this.addr,e)}function jg(n,e){n.uniform4iv(this.addr,e)}function Qg(n,e){n.uniform1uiv(this.addr,e)}function ex(n,e){n.uniform2uiv(this.addr,e)}function tx(n,e){n.uniform3uiv(this.addr,e)}function nx(n,e){n.uniform4uiv(this.addr,e)}function ix(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ma(of):a=rf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function sx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cf,r[a])}function rx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ma(af):a=uf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function ox(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lf,r[a])}function ax(n){switch(n){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return $g;case 35676:return Yg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return Zg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}class lx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}}class cx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}}class ux{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function gu(n,e){n.seq.push(e),n.map[e.id]=e}function dx(n,e,t){const i=n.name,s=i.length;for(Ja.lastIndex=0;;){const r=Ja.exec(i),a=Ja.lastIndex;let l=r[1];const c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){gu(t,o===void 0?new lx(l,n,e):new cx(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new ux(l),gu(t,h)),t=h}}}class qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);dx(l,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function xu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const fx=37297;let hx=0;function px(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const vu=new Ct;function mx(n){Ft._getMatrix(vu,Ft.workingColorSpace,n);const e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return St("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _u(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+px(n.getShaderSource(e),l)}else return r}function gx(n,e){const t=mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xx={[_d]:"Linear",[yd]:"Reinhard",[bd]:"Cineon",[Md]:"ACESFilmic",[Sd]:"AgX",[Ed]:"Neutral",[wd]:"Custom"};function vx(n,e){const t=xx[e];return t===void 0?(St("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ro=new ce;function _x(){Ft.getLuminanceCoefficients(Ro);const n=Ro.x.toFixed(4),e=Ro.y.toFixed(4),t=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function bx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Nr(n){return n!==""}function yu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(n){return n.replace(wx,Sx)}function Sx(n,e){const t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ql(t)}const Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(Ex,Tx)}function Tx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Ax={[Br]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function Rx(n){return Ax[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cx={[Yr]:"ENVMAP_MODE_REFRACTION"};function Px(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lx={[oc]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function Ix(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[n.combine]||"ENVMAP_BLENDING_NONE"}function Dx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=Rx(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Px(t),h=Ix(t),f=yx(t),p=bx(r),u=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`)):(_=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),g=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?It.tonemapping_pars_fragment:"",t.toneMapping!==ki?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),a=ql(a),a=yu(a,t),a=bu(a,t),l=ql(l),l=yu(l,t),l=bu(l,t),a=Mu(a),l=Mu(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+_+a,P=m+g+l,v=xu(s,s.VERTEX_SHADER,S),w=xu(s,s.FRAGMENT_SHADER,P);s.attachShader(u,v),s.attachShader(u,w),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function E(I){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(u)||"",z=s.getShaderInfoLog(v)||"",Y=s.getShaderInfoLog(w)||"",F=O.trim(),K=z.trim(),te=Y.trim();let ee=!0,Ie=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,v,w);else{const ae=_u(s,v,"vertex"),Me=_u(s,w,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ae+`
`+Me)}else F!==""?St("WebGLProgram: Program Info Log:",F):(K===""||te==="")&&(Ie=!1);Ie&&(I.diagnostics={runnable:ee,programLog:F,vertexShader:{log:K,prefix:_},fragmentShader:{log:te,prefix:g}})}s.deleteShader(v),s.deleteShader(w),y=new qo(s,u),A=Mx(s,u)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(u,fx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=w,this}let zx=0;class kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Nx(e),t.set(e,i)),i}}class Nx{constructor(e){this.id=zx++,this.code=e,this.usedTimes=0}}function Ux(n){return n===ks||n===ea||n===ta}function Fx(n,e,t,i,s,r){const a=new Fd,l=new kx,c=new Set,o=[],d=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function u(y,A,D,I,O,z){const Y=I.fog,F=O.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ee=e.get(y.envMap||K,te),Ie=f[y.type];let ae=i.precision;y.precision!==null&&(ae=i.getMaxPrecision(y.precision),ae!==y.precision&&St("WebGLProgram.getParameters:",y.precision,"not supported, using",ae,"instead."));const Me=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,be=Me!==void 0?Me.length:0;let xe=0;F.morphAttributes.position!==void 0&&(xe=1),F.morphAttributes.normal!==void 0&&(xe=2),F.morphAttributes.color!==void 0&&(xe=3);let Ue,de,Fe,He;if(Ie){const he=Li[Ie];Ue=he.vertexShader,de=he.fragmentShader}else{Ue=y.vertexShader,de=y.fragmentShader;const he=l.getVertexShaderStage(y),tt=l.getFragmentShaderStage(y);l.update(y,he,tt),Fe=he.id,He=tt.id}const We=n.getRenderTarget(),Xe=n.state.buffers.depth.getReversed(),Ze=O.isInstancedMesh===!0,ft=O.isBatchedMesh===!0,Ye=!!y.map,pt=!!y.matcap,st=!!ee,ot=st&&ee.isPMREMTexture===!0,mt=!!y.aoMap,Dt=!!y.lightMap,kt=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,jt=!!y.displacementMap,Ge=!!y.emissiveMap,Ke=!!y.metalnessMap,at=!!y.roughnessMap,ct=y.anisotropy>0,ne=y.clearcoat>0,Nt=y.diffuseRoughness>0,ut=y.dispersion>0,lt=y.retroreflectivity>0,qe=y.iridescence>0,Mt=y.sheen>0,V=y.transmission>0,Z=ct&&!!y.anisotropyMap,L=ne&&!!y.clearcoatMap,C=ne&&!!y.clearcoatNormalMap,J=ne&&!!y.clearcoatRoughnessMap,Se=Nt&&!!y.diffuseRoughnessMap,fe=qe&&!!y.iridescenceMap,Le=qe&&!!y.iridescenceThicknessMap,Ne=Mt&&!!y.sheenColorMap,Ee=Mt&&!!y.sheenRoughnessMap,De=!!y.specularMap,R=!!y.specularColorMap,T=!!y.specularIntensityMap,H=V&&!!y.transmissionMap,$=V&&!!y.thicknessMap,j=!!y.gradientMap,me=!!y.alphaMap,ve=y.alphaTest>0,ue=!!y.alphaHash,Pe=!!y.extensions;let Ae=ki;y.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(Ae=n.toneMapping);const Be=ot?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,$e={shaderID:Ie,shaderType:y.type,shaderName:y.name,vertexShader:Ue,fragmentShader:de,defines:y.defines,customVertexShaderID:Fe,customFragmentShaderID:He,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ae,batching:ft,batchingColor:ft&&O._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&O.instanceColor!==null,instancingMorph:Ze&&O.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:pt,envMap:st,envMapMode:st&&ee.mapping,envMapPMREM:ot,envMapMaxLod:ot?Be.length-1:null,envMapSize:ot?Be[0].width:null,aoMap:mt,lightMap:Dt,bumpMap:kt,normalMap:wt,displacementMap:jt,emissiveMap:Ge,normalMapObjectSpace:wt&&y.normalMapType===Jf,normalMapTangentSpace:wt&&y.normalMapType===na,packedNormalMap:wt&&y.normalMapType===na&&Ux(y.normalMap.format),metalnessMap:Ke,roughnessMap:at,anisotropy:ct,anisotropyMap:Z,clearcoat:ne,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:Nt,diffuseRoughnessMap:Se,dispersion:ut,retroreflection:lt,iridescence:qe,iridescenceMap:fe,iridescenceThicknessMap:Le,sheen:Mt,sheenColorMap:Ne,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:R,specularIntensityMap:T,transmission:V,transmissionMap:H,thicknessMap:$,gradientMap:j,opaque:y.transparent===!1&&y.blending===Hr&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:ve,alphaHash:ue,combine:y.combine,mapUv:Ye&&p(y.map.channel),aoMapUv:mt&&p(y.aoMap.channel),lightMapUv:Dt&&p(y.lightMap.channel),bumpMapUv:kt&&p(y.bumpMap.channel),normalMapUv:wt&&p(y.normalMap.channel),displacementMapUv:jt&&p(y.displacementMap.channel),emissiveMapUv:Ge&&p(y.emissiveMap.channel),metalnessMapUv:Ke&&p(y.metalnessMap.channel),roughnessMapUv:at&&p(y.roughnessMap.channel),anisotropyMapUv:Z&&p(y.anisotropyMap.channel),clearcoatMapUv:L&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(y.sheenRoughnessMap.channel),specularMapUv:De&&p(y.specularMap.channel),specularColorMapUv:R&&p(y.specularColorMap.channel),specularIntensityMapUv:T&&p(y.specularIntensityMap.channel),transmissionMapUv:H&&p(y.transmissionMap.channel),thicknessMapUv:$&&p(y.thicknessMap.channel),alphaMapUv:me&&p(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(wt||ct),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Ye||me),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Xe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:xe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:z.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&Ft.getTransfer(y.map.colorSpace)===Kt,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(y.emissiveMap.colorSpace)===Kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qi,flipSided:y.side===On,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function _(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)A.push(D),A.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(g(A,y),m(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function m(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){const A=f[y.type];let D;if(A){const I=Li[A];D=op.clone(I.uniforms)}else D=y.uniforms;return D}function P(y,A){let D=d.get(A);return D!==void 0?++D.usedTimes:(D=new Dx(n,A,y,s),o.push(D),d.set(A,D)),D}function v(y){if(--y.usedTimes===0){const A=o.indexOf(y);o[A]=o[o.length-1],o.pop(),d.delete(y.cacheKey),y.destroy()}}function w(y){l.remove(y)}function E(){l.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:S,acquireProgram:P,releaseProgram:v,releaseShaderCache:w,programs:o,dispose:E}}function Ox(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Bx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Su(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Eu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,u,_,g,m){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:u,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=u,S.materialVariant=a(f),S.groupOrder=_,S.renderOrder=f.renderOrder,S.z=g,S.group=m),e++,S}function c(f,p,u,_,g,m,S){S.reversedDepth===!0&&(g=-g);const P=l(f,p,u,_,g,m);u.transmission>0?i.push(P):u.transparent===!0?s.push(P):t.push(P)}function o(f,p,u,_,g,m){const S=l(f,p,u,_,g,m);u.transmission>0?i.unshift(S):u.transparent===!0?s.unshift(S):t.unshift(S)}function d(f,p){t.length>1&&t.sort(f||Bx),i.length>1&&i.sort(p||Su),s.length>1&&s.sort(p||Su)}function h(){for(let f=e,p=n.length;f<p;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:h,sort:d}}function Hx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Eu,n.set(i,[a])):s>=r.length?(a=new Eu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ce,color:new Et};break;case"SpotLight":t={position:new ce,direction:new ce,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ce,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ce,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return n[e.id]=t,t}}}function Vx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Wx=0;function Xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qx(n){const e=new Gx,t=Vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new ce);const s=new ce,r=new Wt,a=new Wt;function l(o){let d=0,h=0,f=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,u=0,_=0,g=0,m=0,S=0,P=0,v=0,w=0,E=0,y=0,A=0,D=0,I=0;o.sort(Xx);for(let z=0,Y=o.length;z<Y;z++){const F=o[z],K=F.color,te=F.intensity,ee=F.distance;let Ie=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ks?Ie=F.shadow.map.texture:Ie=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=K.r*te,h+=K.g*te,f+=K.b*te;else if(F.isLightProbe){for(let ae=0;ae<9;ae++)i.probe[ae].addScaledVector(F.sh.coefficients[ae],te);I++}else if(F.isSunLight){const ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const Me=F.shadow,be=t.get(F);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize.copy(Me.mapSize).multiply(Me.getFrameExtents()),i.sunShadow[u]=be,i.sunShadowMap[u]=Ie;const xe=Me.getViewportCount();for(let Ue=0;Ue<xe;Ue++)i.sunShadowMatrix[_+Ue]=Me.getMatrix(Ue),i.sunShadowCascade[_+Ue]=Me._cascadeData[Ue];_+=xe,u++}i.sun[p]=ae,p++}else if(F.isDirectionalLight){const ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const Me=F.shadow,be=t.get(F);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize=Me.mapSize,i.directionalShadow[g]=be,i.directionalShadowMap[g]=Ie,i.directionalShadowMatrix[g]=F.shadow.matrix,w++}i.directional[g]=ae,g++}else if(F.isSpotLight){const ae=e.get(F);ae.position.setFromMatrixPosition(F.matrixWorld),ae.color.copy(K).multiplyScalar(te),ae.distance=ee,ae.coneCos=Math.cos(F.angle),ae.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ae.decay=F.decay,i.spot[S]=ae;const Me=F.shadow;if(F.map&&(i.spotLightMap[A]=F.map,A++,Me.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[S]=Me.matrix,F.castShadow){const be=t.get(F);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize=Me.mapSize,i.spotShadow[S]=be,i.spotShadowMap[S]=Ie,y++}S++}else if(F.isRectAreaLight){const ae=e.get(F);ae.color.copy(K).multiplyScalar(te),ae.halfWidth.set(F.width*.5,0,0),ae.halfHeight.set(0,F.height*.5,0),i.rectArea[P]=ae,P++}else if(F.isPointLight){const ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),ae.distance=F.distance,ae.decay=F.decay,F.castShadow){const Me=F.shadow,be=t.get(F);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize=Me.mapSize,be.shadowCameraNear=Me.camera.near,be.shadowCameraFar=Me.camera.far,i.pointShadow[m]=be,i.pointShadowMap[m]=Ie,i.pointShadowMatrix[m]=F.shadow.matrix,E++}i.point[m]=ae,m++}else if(F.isHemisphereLight){const ae=e.get(F);ae.skyColor.copy(F.color).multiplyScalar(te),ae.groundColor.copy(F.groundColor).multiplyScalar(te),i.hemi[v]=ae,v++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const O=i.hash;(O.sunLength!==p||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==S||O.rectAreaLength!==P||O.hemiLength!==v||O.numSunShadows!==u||O.numDirectionalShadows!==w||O.numPointShadows!==E||O.numSpotShadows!==y||O.numSpotMaps!==A||O.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=P,i.point.length=m,i.hemi.length=v,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+A-D,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=I,O.sunLength=p,O.directionalLength=g,O.pointLength=m,O.spotLength=S,O.rectAreaLength=P,O.hemiLength=v,O.numSunShadows=u,O.numDirectionalShadows=w,O.numPointShadows=E,O.numSpotShadows=y,O.numSpotMaps=A,O.numLightProbes=I,i.version=Wx++)}function c(o,d){let h=0,f=0,p=0,u=0,_=0,g=0;const m=d.matrixWorldInverse;for(let S=0,P=o.length;S<P;S++){const v=o[S];if(v.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),h++}else if(v.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(v.isSpotLight){const w=i.spot[u];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Tu(n){const e=new qx(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function o(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function $x(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new Tu(n),e.set(s,[l])):r>=a.length?(l=new Tu(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,Jx=[new ce(1,0,0),new ce(-1,0,0),new ce(0,1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1)],Zx=[new ce(0,-1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1),new ce(0,-1,0),new ce(0,-1,0)],Au=new Wt,Tr=new ce,Za=new ce;function jx(n,e,t){let i=new hr;const s=new dt,r=new dt,a=new an,l=new dp,c=new fp,o={},d=t.maxTextureSize,h={[zs]:On,[On]:zs,[qi]:qi},f=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Yx,fragmentShader:Kx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const u=new fn;u.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let m=this.type;this.render=function(E,y,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Af&&(St("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);const D=n.getRenderTarget(),I=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),z=n.state;z.setBlending(cr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Y=m!==this.type;Y&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(K=>K.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,K=E.length;F<K;F++){const te=E[F],ee=te.shadow;if(ee===void 0){St("WebGLShadowMap:",te,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);const Ie=ee.getFrameExtents();s.multiply(Ie),r.copy(ee.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ie.x),s.x=r.x*Ie.x,ee.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ie.y),s.y=r.y*Ie.y,ee.mapSize.y=r.y));const ae=n.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=ae,ee.map===null||Y===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===kr){if(te.isPointLight){St("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new Xn(s.x,s.y,{format:ks,type:Mi,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),ee.map.texture.name=te.name+".shadowMap",ee.map.depthTexture=new pr(s.x,s.y,jn),ee.map.depthTexture.name=te.name+".shadowMapDepth",ee.map.depthTexture.format=xs,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=En,ee.map.depthTexture.magFilter=En}else te.isPointLight?(ee.map=new yc(s.x),ee.map.depthTexture=new Wd(s.x,bi)):(ee.map=new Xn(s.x,s.y),ee.map.depthTexture=new pr(s.x,s.y,bi)),ee.map.depthTexture.name=te.name+".shadowMap",ee.map.depthTexture.format=xs,this.type===Br?(ee.map.depthTexture.compareFunction=ae?zd:Dd,ee.map.depthTexture.minFilter=Wn,ee.map.depthTexture.magFilter=Wn):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=En,ee.map.depthTexture.magFilter=En);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);const Me=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();te.isPointLight!==!0&&ee.updateMatrices(te,A);const be=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:A.layers;for(let xe=0;xe<Me;xe++){const Ue=ee.getCamera(xe);if(te.isPointLight){const de=ee.camera,Fe=ee.matrix,He=te.distance||de.far;He!==de.far&&(de.far=He,de.updateProjectionMatrix()),Tr.setFromMatrixPosition(te.matrixWorld),de.position.copy(Tr),Za.copy(de.position),Za.add(Jx[xe]),de.up.copy(Zx[xe]),de.lookAt(Za),de.updateMatrixWorld(),Fe.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Au.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(Au,de.coordinateSystem,de.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)n.setRenderTarget(ee.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(ee.map),n.clear());const de=ee.getViewport(xe);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),z.viewport(a)}i=ee.getFrustum(xe),v(y,A,Ue,te,be,this.type)}ee.isPointLightShadow!==!0&&this.type===kr&&S(ee,A),ee.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,I,O)};function S(E,y){const A=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xn(s.x,s.y,{format:ks,type:Mi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,A,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,A,p,_,null)}function P(E,y,A,D){let I=null;const O=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)I=O;else if(I=A.isPointLight===!0?c:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const z=I.uuid,Y=y.uuid;let F=o[z];F===void 0&&(F={},o[z]=F);let K=F[Y];K===void 0&&(K=I.clone(),F[Y]=K,y.addEventListener("dispose",w)),I=K}if(I.visible=y.visible,I.wireframe=y.wireframe,D===kr?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:h[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const z=n.properties.get(I);z.light=A}return I}function v(E,y,A,D,I,O){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===kr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const F=e.update(E),K=E.material;if(Array.isArray(K)){const te=F.groups;for(let ee=0,Ie=te.length;ee<Ie;ee++){const ae=te[ee],Me=K[ae.materialIndex];if(Me&&Me.visible){const be=P(E,Me,D,O);E.onBeforeShadow(n,E,y,A,F,be,ae),n.renderBufferDirect(A,null,F,be,E,ae),E.onAfterShadow(n,E,y,A,F,be,ae)}}}else if(K.visible){const te=P(E,K,D,O);E.onBeforeShadow(n,E,y,A,F,te,null),n.renderBufferDirect(A,null,F,te,E,null),E.onAfterShadow(n,E,y,A,F,te,null)}}const Y=E.children;for(let F=0,K=Y.length;F<K;F++)v(Y[F],y,A,D,I,O)}function w(E){E.target.removeEventListener("dispose",w);for(const A in o){const D=o[A],I=E.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function Qx(n,e){function t(){let T=!1;const H=new an;let $=null;const j=new an(0,0,0,0);return{setMask:function(me){$!==me&&!T&&(n.colorMask(me,me,me,me),$=me)},setLocked:function(me){T=me},setClear:function(me,ve,ue,Pe,Ae){Ae===!0&&(me*=Pe,ve*=Pe,ue*=Pe),H.set(me,ve,ue,Pe),j.equals(H)===!1&&(n.clearColor(me,ve,ue,Pe),j.copy(H))},reset:function(){T=!1,$=null,j.set(-1,0,0,0)}}}function i(){let T=!1,H=!1,$=null,j=null,me=null;return{setReversed:function(ve){if(H!==ve){const ue=e.get("EXT_clip_control");ve?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),H=ve;const Pe=me;me=null,this.setClear(Pe)}},getReversed:function(){return H},setTest:function(ve){ve?Xe(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(ve){$!==ve&&!T&&(n.depthMask(ve),$=ve)},setFunc:function(ve){if(H&&(ve=ah[ve]),j!==ve){switch(ve){case al:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case fl:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ve}},setLocked:function(ve){T=ve},setClear:function(ve){me!==ve&&(me=ve,H&&(ve=1-ve),n.clearDepth(ve))},reset:function(){T=!1,$=null,j=null,me=null,H=!1}}}function s(){let T=!1,H=null,$=null,j=null,me=null,ve=null,ue=null,Pe=null,Ae=null;return{setTest:function(Be){T||(Be?Xe(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Be){H!==Be&&!T&&(n.stencilMask(Be),H=Be)},setFunc:function(Be,$e,he){($!==Be||j!==$e||me!==he)&&(n.stencilFunc(Be,$e,he),$=Be,j=$e,me=he)},setOp:function(Be,$e,he){(ve!==Be||ue!==$e||Pe!==he)&&(n.stencilOp(Be,$e,he),ve=Be,ue=$e,Pe=he)},setLocked:function(Be){T=Be},setClear:function(Be){Ae!==Be&&(n.clearStencil(Be),Ae=Be)},reset:function(){T=!1,H=null,$=null,j=null,me=null,ve=null,ue=null,Pe=null,Ae=null}}}const r=new t,a=new i,l=new s;let c={};const o=new WeakMap;let d={},h={},f={},p=new WeakMap,u=[],_=null,g=!1,m=null,S=null,P=null,v=null,w=null,E=null,y=null,A=new Et(0,0,0),D=0,I=!1,O=null,z=null,Y=null,F=null,K=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,Ie=0;const ae=n.getParameter(n.VERSION);ae.indexOf("WebGL")!==-1?(Ie=parseFloat(/^WebGL (\d)/.exec(ae)[1]),ee=Ie>=1):ae.indexOf("OpenGL ES")!==-1&&(Ie=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),ee=Ie>=2);let Me=null,be={};const xe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),de=new an().fromArray(xe),Fe=new an().fromArray(Ue);function He(T,H,$,j){const me=new Uint8Array(4),ve=n.createTexture();n.bindTexture(T,ve),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<$;ue++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(H,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(H+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ve}const We={};We[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Xe(n.DEPTH_TEST),a.setFunc($r),kt(!1),wt(Ec),Xe(n.CULL_FACE),mt(cr);function Xe(T){d[T]!==!0&&(n.enable(T),d[T]=!0)}function Ze(T){d[T]!==!1&&(n.disable(T),d[T]=!1)}function ft(T,H){return f[T]!==H?(n.bindFramebuffer(T,H),f[T]=H,T===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=H),T===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=H),!0):!1}function Ye(T,H){let $=u,j=!1;if(T){$=p.get(H),$===void 0&&($=[],p.set(H,$));const me=T.textures;if($.length!==me.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,ue=me.length;ve<ue;ve++)$[ve]=n.COLOR_ATTACHMENT0+ve;$.length=me.length,j=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,j=!0);j&&n.drawBuffers($)}function pt(T){return _!==T?(n.useProgram(T),_=T,!0):!1}const st={[sr]:n.FUNC_ADD,[Cf]:n.FUNC_SUBTRACT,[Pf]:n.FUNC_REVERSE_SUBTRACT};st[Lf]=n.MIN,st[If]=n.MAX;const ot={[Df]:n.ZERO,[zf]:n.ONE,[kf]:n.SRC_COLOR,[xd]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[Of]:n.DST_COLOR,[Uf]:n.DST_ALPHA,[Nf]:n.ONE_MINUS_SRC_COLOR,[vd]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Ff]:n.ONE_MINUS_DST_ALPHA,[Gf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[Xf]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(T,H,$,j,me,ve,ue,Pe,Ae,Be){if(T===cr){g===!0&&(Ze(n.BLEND),g=!1);return}if(g===!1&&(Xe(n.BLEND),g=!0),T!==Rf){if(T!==m||Be!==I){if((S!==sr||w!==sr)&&(n.blendEquation(n.FUNC_ADD),S=sr,w=sr),Be)switch(T){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",T);break}else switch(T){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ac:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",T);break}P=null,v=null,E=null,y=null,A.set(0,0,0),D=0,m=T,I=Be}return}me=me||H,ve=ve||$,ue=ue||j,(H!==S||me!==w)&&(n.blendEquationSeparate(st[H],st[me]),S=H,w=me),($!==P||j!==v||ve!==E||ue!==y)&&(n.blendFuncSeparate(ot[$],ot[j],ot[ve],ot[ue]),P=$,v=j,E=ve,y=ue),(Pe.equals(A)===!1||Ae!==D)&&(n.blendColor(Pe.r,Pe.g,Pe.b,Ae),A.copy(Pe),D=Ae),m=T,I=!1}function Dt(T,H){T.side===qi?Ze(n.CULL_FACE):Xe(n.CULL_FACE);let $=T.side===On;H&&($=!$),kt($),T.blending===Hr&&T.transparent===!1?mt(cr):mt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);const j=T.stencilWrite;l.setTest(j),j&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Ge(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(T){O!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),O=T)}function wt(T){T!==Ef?(Xe(n.CULL_FACE),T!==z&&(T===Ec?n.cullFace(n.BACK):T===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),z=T}function jt(T){T!==Y&&(ee&&n.lineWidth(T),Y=T)}function Ge(T,H,$){T?(Xe(n.POLYGON_OFFSET_FILL),(F!==H||K!==$)&&(F=H,K=$,a.getReversed()&&(H=-H,$=-$),n.polygonOffset(H,$))):Ze(n.POLYGON_OFFSET_FILL)}function Ke(T){T?Xe(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function at(T){T===void 0&&(T=n.TEXTURE0+te-1),Me!==T&&(n.activeTexture(T),Me=T)}function ct(T,H,$){$===void 0&&(Me===null?$=n.TEXTURE0+te-1:$=Me);let j=be[$];j===void 0&&(j={type:void 0,texture:void 0},be[$]=j),(j.type!==T||j.texture!==H)&&(Me!==$&&(n.activeTexture($),Me=$),n.bindTexture(T,H||We[T]),j.type=T,j.texture=H)}function ne(){const T=be[Me];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(T){qt("WebGLState:",T)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(T){qt("WebGLState:",T)}}function lt(){try{n.texSubImage2D(...arguments)}catch(T){qt("WebGLState:",T)}}function qe(){try{n.texSubImage3D(...arguments)}catch(T){qt("WebGLState:",T)}}function Mt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){qt("WebGLState:",T)}}function V(){try{n.compressedTexSubImage3D(...arguments)}catch(T){qt("WebGLState:",T)}}function Z(){try{n.texStorage2D(...arguments)}catch(T){qt("WebGLState:",T)}}function L(){try{n.texStorage3D(...arguments)}catch(T){qt("WebGLState:",T)}}function C(){try{n.texImage2D(...arguments)}catch(T){qt("WebGLState:",T)}}function J(){try{n.texImage3D(...arguments)}catch(T){qt("WebGLState:",T)}}function Se(T){return h[T]!==void 0?h[T]:n.getParameter(T)}function fe(T,H){h[T]!==H&&(n.pixelStorei(T,H),h[T]=H)}function Le(T){de.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),de.copy(T))}function Ne(T){Fe.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),Fe.copy(T))}function Ee(T,H){let $=o.get(H);$===void 0&&($=new WeakMap,o.set(H,$));let j=$.get(T);j===void 0&&(j=n.getUniformBlockIndex(H,T.name),n.uniformBlockBinding(H,j,j),$.set(T,j))}function De(T,H,$){const me=o.get(H).get(T);c[me]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,$),c[me]=$)}function R(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},Me=null,be={},f={},c={},p=new WeakMap,u=[],_=null,g=!1,m=null,S=null,P=null,v=null,w=null,E=null,y=null,A=new Et(0,0,0),D=0,I=!1,O=null,z=null,Y=null,F=null,K=null,de.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Xe,disable:Ze,bindFramebuffer:ft,drawBuffers:Ye,useProgram:pt,setBlending:mt,setMaterial:Dt,setFlipSided:kt,setCullFace:wt,setLineWidth:jt,setPolygonOffset:Ge,setScissorTest:Ke,activeTexture:at,bindTexture:ct,unbindTexture:ne,compressedTexImage2D:Nt,compressedTexImage3D:ut,texImage2D:C,texImage3D:J,pixelStorei:fe,getParameter:Se,updateUBOMapping:Ee,uniformBlockBinding:De,texStorage2D:Z,texStorage3D:L,texSubImage2D:lt,texSubImage3D:qe,compressedTexSubImage2D:Mt,compressedTexSubImage3D:V,scissor:Le,viewport:Ne,reset:R}}function ev(n,e,t,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new dt,d=new WeakMap,h=new Set;let f;const p=new WeakMap,u=new Set,_=new FinalizationRegistry(L=>u.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return g?new OffscreenCanvas(L,C):ra("canvas")}function S(L,C,J){let Se=1;const fe=Z(L);if((fe.width>J||fe.height>J)&&(Se=J/Math.max(fe.width,fe.height)),Se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Le=Math.floor(Se*fe.width),Ne=Math.floor(Se*fe.height);f===void 0&&(f=m(Le,Ne));const Ee=C?m(Le,Ne):f;return Ee.width=Le,Ee.height=Ne,Ee.getContext("2d").drawImage(L,0,0,Le,Ne),St("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Le+"x"+Ne+")."),Ee}else return"data"in L&&St("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function P(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,C,J,Se,fe,Le=!1){if(L!==null){if(n[L]!==void 0)return n[L];St("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ne;Se&&(Ne=e.get("EXT_texture_norm16"),Ne||St("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ee=C;if(C===n.RED&&(J===n.FLOAT&&(Ee=n.R32F),J===n.HALF_FLOAT&&(Ee=n.R16F),J===n.UNSIGNED_BYTE&&(Ee=n.R8),J===n.UNSIGNED_SHORT&&Ne&&(Ee=Ne.R16_EXT),J===n.SHORT&&Ne&&(Ee=Ne.R16_SNORM_EXT)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(Ee=n.R8UI),J===n.UNSIGNED_SHORT&&(Ee=n.R16UI),J===n.UNSIGNED_INT&&(Ee=n.R32UI),J===n.BYTE&&(Ee=n.R8I),J===n.SHORT&&(Ee=n.R16I),J===n.INT&&(Ee=n.R32I)),C===n.RG&&(J===n.FLOAT&&(Ee=n.RG32F),J===n.HALF_FLOAT&&(Ee=n.RG16F),J===n.UNSIGNED_BYTE&&(Ee=n.RG8),J===n.UNSIGNED_SHORT&&Ne&&(Ee=Ne.RG16_EXT),J===n.SHORT&&Ne&&(Ee=Ne.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(Ee=n.RG8UI),J===n.UNSIGNED_SHORT&&(Ee=n.RG16UI),J===n.UNSIGNED_INT&&(Ee=n.RG32UI),J===n.BYTE&&(Ee=n.RG8I),J===n.SHORT&&(Ee=n.RG16I),J===n.INT&&(Ee=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(Ee=n.RGB8UI),J===n.UNSIGNED_SHORT&&(Ee=n.RGB16UI),J===n.UNSIGNED_INT&&(Ee=n.RGB32UI),J===n.BYTE&&(Ee=n.RGB8I),J===n.SHORT&&(Ee=n.RGB16I),J===n.INT&&(Ee=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(Ee=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(Ee=n.RGBA16UI),J===n.UNSIGNED_INT&&(Ee=n.RGBA32UI),J===n.BYTE&&(Ee=n.RGBA8I),J===n.SHORT&&(Ee=n.RGBA16I),J===n.INT&&(Ee=n.RGBA32I)),C===n.RGB&&(J===n.UNSIGNED_SHORT&&Ne&&(Ee=Ne.RGB16_EXT),J===n.SHORT&&Ne&&(Ee=Ne.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(Ee=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(Ee=n.R11F_G11F_B10F)),C===n.RGBA){const De=Le?sa:Ft.getTransfer(fe);J===n.FLOAT&&(Ee=n.RGBA32F),J===n.HALF_FLOAT&&(Ee=n.RGBA16F),J===n.UNSIGNED_BYTE&&(Ee=De===Kt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ne&&(Ee=Ne.RGBA16_EXT),J===n.SHORT&&Ne&&(Ee=Ne.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(Ee=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(Ee=n.RGB5_A1)}return(Ee===n.R16F||Ee===n.R32F||Ee===n.RG16F||Ee===n.RG32F||Ee===n.RGBA16F||Ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Ee}function y(L,C){let J;return L?C===null||C===bi||C===fr?J=n.DEPTH24_STENCIL8:C===jn?J=n.DEPTH32F_STENCIL8:C===Jr&&(J=n.DEPTH24_STENCIL8,St("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===bi||C===fr?J=n.DEPTH_COMPONENT24:C===jn?J=n.DEPTH_COMPONENT32F:C===Jr&&(J=n.DEPTH_COMPONENT16),J}function A(L,C){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Wn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function D(L){const C=new WeakRef(L);i.get(L).__ref=C,u.add(C),_.register(L,C,C)}function I(L){const C=i.get(L).__ref;C!==void 0&&(u.delete(C),_.unregister(C))}function O(L){Y(L.target)}function z(L){F(L.target)}function Y(L){L.removeEventListener("dispose",O),I(L),te(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&h.delete(L)}function F(L){L.removeEventListener("dispose",z),I(L),Ie(L)}function K(){for(const L of u){const C=L.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):Y(C))}u.clear(),h.clear()}function te(L){const C=i.get(L);if(C.__webglInit===void 0)return;const J=L.source,Se=p.get(J);if(Se){const fe=Se[C.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&ee(L),Object.keys(Se).length===0&&p.delete(J)}i.remove(L)}function ee(L){const C=i.get(L);n.deleteTexture(C.__webglTexture);const J=L.source,Se=p.get(J);delete Se[C.__cacheKey],a.memory.textures--}function Ie(L){const C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();const J=L.depthTexture;if(J&&J.renderTarget===L&&Y(J),L.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(C.__webglFramebuffer[fe]))for(let Le=0;Le<C.__webglFramebuffer[fe].length;Le++)n.deleteFramebuffer(C.__webglFramebuffer[fe][Le]);else n.deleteFramebuffer(C.__webglFramebuffer[fe]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[fe])}else{if(Array.isArray(C.__webglFramebuffer))for(let fe=0;fe<C.__webglFramebuffer.length;fe++)n.deleteFramebuffer(C.__webglFramebuffer[fe]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let fe=0;fe<C.__webglColorRenderbuffer.length;fe++)C.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[fe]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Se=L.textures;for(let fe=0,Le=Se.length;fe<Le;fe++){const Ne=i.get(Se[fe]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),a.memory.textures--),i.remove(Se[fe])}i.remove(L)}let ae=0;function Me(){ae=0}function be(){return ae}function xe(L){ae=L}function Ue(){const L=ae;return L>=s.maxTextures&&St("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),ae+=1,L}function de(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function Fe(L,C){const J=i.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){const Se=L.image;if(Se===null)St("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)St("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(J,L,C);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function He(L,C){const J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Dt(J,L,C);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function We(L,C){const J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Dt(J,L,C);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function Xe(L,C){const J=i.get(L);if(L.version>0&&J.__version!==L.version){kt(J,L,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}const Ze={[Kr]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[pl]:n.MIRRORED_REPEAT},ft={[En]:n.NEAREST,[Yf]:n.NEAREST_MIPMAP_NEAREST,[io]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},Ye={[jf]:n.NEVER,[kd]:n.ALWAYS,[Qf]:n.LESS,[Dd]:n.LEQUAL,[eh]:n.EQUAL,[zd]:n.GEQUAL,[th]:n.GREATER,[nh]:n.NOTEQUAL};function pt(L,C){if(C.type===jn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Wn||C.magFilter===_a||C.magFilter===io||C.magFilter===ji||C.minFilter===Wn||C.minFilter===_a||C.minFilter===io||C.minFilter===ji)&&St("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ze[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ze[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ze[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ft[C.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ft[C.minFilter]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ye[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===En||C.minFilter!==io&&C.minFilter!==ji||C.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function st(L,C){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",O),D(C));const Se=C.source;let fe=p.get(Se);fe===void 0&&(fe={},p.set(Se,fe));const Le=de(C);if(Le!==L.__cacheKey){fe[Le]===void 0&&(fe[Le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),fe[Le].usedTimes++;const Ne=fe[L.__cacheKey];Ne!==void 0&&(fe[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&ee(C)),L.__cacheKey=Le,L.__webglTexture=fe[Le].texture}return J}function ot(L,C,J){return Math.floor(Math.floor(L/J)/C)}function mt(L,C,J,Se){const Le=L.updateRanges;if(Le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,J,Se,C.data);else{Le.sort((T,H)=>T.start-H.start);let Ne=0;for(let T=1;T<Le.length;T++){const H=Le[Ne],$=Le[T],j=H.start+H.count,me=ot($.start,C.width,4),ve=ot(H.start,C.width,4);$.start<=j+1&&me===ve&&ot($.start+$.count-1,C.width,4)===me?H.count=Math.max(H.count,$.start+$.count-H.start):(++Ne,Le[Ne]=$)}Le.length=Ne+1;const Ee=t.getParameter(n.UNPACK_ROW_LENGTH),De=t.getParameter(n.UNPACK_SKIP_PIXELS),R=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let T=0,H=Le.length;T<H;T++){const $=Le[T],j=Math.floor($.start/4),me=Math.ceil($.count/4),ve=j%C.width,ue=Math.floor(j/C.width),Pe=me,Ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,ue,Pe,Ae,J,Se,C.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,De),t.pixelStorei(n.UNPACK_SKIP_ROWS,R)}}function Dt(L,C,J){let Se=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Se=n.TEXTURE_3D);const fe=st(L,C),Le=C.source;t.bindTexture(Se,L.__webglTexture,n.TEXTURE0+J);const Ne=i.get(Le);if(Le.version!==Ne.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const Ae=Ft.getPrimaries(Ft.workingColorSpace),Be=C.colorSpace===$i?null:Ft.getPrimaries(C.colorSpace),$e=C.colorSpace===$i||Ae===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let De=S(C.image,!1,s.maxTextureSize);De=V(C,De);const R=r.convert(C.format,C.colorSpace),T=r.convert(C.type);let H=E(C.internalFormat,R,T,C.normalized,C.colorSpace,C.isVideoTexture);pt(Se,C);let $;const j=C.mipmaps,me=C.isVideoTexture!==!0,ve=Ne.__version===void 0||fe===!0,ue=Le.dataReady,Pe=A(C,De);if(C.isDepthTexture)H=y(C.format===ms,C.type),ve&&(me?t.texStorage2D(n.TEXTURE_2D,1,H,De.width,De.height):t.texImage2D(n.TEXTURE_2D,0,H,De.width,De.height,0,R,T,null));else if(C.isDataTexture)if(j.length>0){me&&ve&&t.texStorage2D(n.TEXTURE_2D,Pe,H,j[0].width,j[0].height);for(let Ae=0,Be=j.length;Ae<Be;Ae++)$=j[Ae],me?ue&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,$.width,$.height,R,T,$.data):t.texImage2D(n.TEXTURE_2D,Ae,H,$.width,$.height,0,R,T,$.data);C.generateMipmaps=!1}else me?(ve&&t.texStorage2D(n.TEXTURE_2D,Pe,H,De.width,De.height),ue&&mt(C,De,R,T)):t.texImage2D(n.TEXTURE_2D,0,H,De.width,De.height,0,R,T,De.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){me&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,H,j[0].width,j[0].height,De.depth);for(let Ae=0,Be=j.length;Ae<Be;Ae++)if($=j[Ae],C.format!==oi)if(R!==null)if(me){if(ue)if(C.layerUpdates.size>0){const $e=ou($.width,$.height,C.format,C.type);for(const he of C.layerUpdates){const tt=$.data.subarray(he*$e/$.data.BYTES_PER_ELEMENT,(he+1)*$e/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,he,$.width,$.height,1,R,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,$.width,$.height,De.depth,R,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,H,$.width,$.height,De.depth,0,$.data,0,0);else St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,$.width,$.height,De.depth,R,T,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,H,$.width,$.height,De.depth,0,R,T,$.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{me&&ve&&t.texStorage2D(n.TEXTURE_2D,Pe,H,j[0].width,j[0].height);for(let Ae=0,Be=j.length;Ae<Be;Ae++)$=j[Ae],C.format!==oi?R!==null?me?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,$.width,$.height,R,$.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,H,$.width,$.height,0,$.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ue&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,$.width,$.height,R,T,$.data):t.texImage2D(n.TEXTURE_2D,Ae,H,$.width,$.height,0,R,T,$.data)}else if(C.isDataArrayTexture)if(me){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,H,De.width,De.height,De.depth),ue)if(C.layerUpdates.size>0){const Ae=ou(De.width,De.height,C.format,C.type);for(const Be of C.layerUpdates){const $e=De.data.subarray(Be*Ae/De.data.BYTES_PER_ELEMENT,(Be+1)*Ae/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,De.width,De.height,1,R,T,$e)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,R,T,De.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,De.width,De.height,De.depth,0,R,T,De.data);else if(C.isData3DTexture)me?(ve&&t.texStorage3D(n.TEXTURE_3D,Pe,H,De.width,De.height,De.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,R,T,De.data)):t.texImage3D(n.TEXTURE_3D,0,H,De.width,De.height,De.depth,0,R,T,De.data);else if(C.isFramebufferTexture){if(ve)if(me)t.texStorage2D(n.TEXTURE_2D,Pe,H,De.width,De.height);else{let Ae=De.width,Be=De.height;for(let $e=0;$e<Pe;$e++)t.texImage2D(n.TEXTURE_2D,$e,H,Ae,Be,0,R,T,null),Ae>>=1,Be>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const Ae=n.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),De.parentNode!==Ae){Ae.appendChild(De),h.add(C),Ae.onpaint=Be=>{const $e=Be.changedElements;for(const he of h)$e.includes(he.image)&&(he.needsUpdate=!0)},Ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,De);else{const $e=n.RGBA,he=n.RGBA,tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,he,tt,De)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(j.length>0){if(me&&ve){const Ae=Z(j[0]);t.texStorage2D(n.TEXTURE_2D,Pe,H,Ae.width,Ae.height)}for(let Ae=0,Be=j.length;Ae<Be;Ae++)$=j[Ae],me?ue&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,R,T,$):t.texImage2D(n.TEXTURE_2D,Ae,H,R,T,$);C.generateMipmaps=!1}else if(me){if(ve){const Ae=Z(De);t.texStorage2D(n.TEXTURE_2D,Pe,H,Ae.width,Ae.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,R,T,De)}else t.texImage2D(n.TEXTURE_2D,0,H,R,T,De);P(C)&&C.mipmapsAutoUpdate===!0&&v(Se),Ne.__version=Le.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function kt(L,C,J){if(C.image.length!==6)return;const Se=st(L,C),fe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+J);const Le=i.get(fe);if(fe.version!==Le.__version||Se===!0){t.activeTexture(n.TEXTURE0+J);const Ne=Ft.getPrimaries(Ft.workingColorSpace),Ee=C.colorSpace===$i?null:Ft.getPrimaries(C.colorSpace),De=C.colorSpace===$i||Ne===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const R=C.isCompressedTexture||C.image[0].isCompressedTexture,T=C.image[0]&&C.image[0].isDataTexture,H=[];for(let he=0;he<6;he++)!R&&!T?H[he]=S(C.image[he],!0,s.maxCubemapSize):H[he]=T?C.image[he].image:C.image[he],H[he]=V(C,H[he]);const $=H[0],j=r.convert(C.format,C.colorSpace),me=r.convert(C.type);let ve=E(C.internalFormat,j,me,C.normalized,C.colorSpace);const ue=C.isVideoTexture!==!0,Pe=Le.__version===void 0||Se===!0,Ae=fe.dataReady;let Be=A(C,$);pt(n.TEXTURE_CUBE_MAP,C);let $e;if(C.isDepthTexture){if(ve=y(C.format===ms,C.type),Pe)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ve,$.width,$.height,0,j,me,null)}else if(R){ue&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ve,$.width,$.height);for(let he=0;he<6;he++){$e=H[he].mipmaps;for(let tt=0;tt<$e.length;tt++){const gt=$e[tt];C.format!==oi?j!==null?ue?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt,0,0,gt.width,gt.height,j,gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt,ve,gt.width,gt.height,0,gt.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt,0,0,gt.width,gt.height,j,me,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt,ve,gt.width,gt.height,0,j,me,gt.data)}}}else{if($e=C.mipmaps,ue&&Pe){$e.length>0&&Be++;const he=Z(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ve,he.width,he.height)}for(let he=0;he<6;he++)if(T){ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,H[he].width,H[he].height,j,me,H[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ve,H[he].width,H[he].height,0,j,me,H[he].data);for(let tt=0;tt<$e.length;tt++){const _t=$e[tt].image[he].image;ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt+1,0,0,_t.width,_t.height,j,me,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt+1,ve,_t.width,_t.height,0,j,me,_t.data)}}else{ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,j,me,H[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ve,j,me,H[he]);for(let tt=0;tt<$e.length;tt++){const gt=$e[tt];ue?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt+1,0,0,j,me,gt.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,tt+1,ve,j,me,gt.image[he])}}}P(C)&&C.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Le.__version=fe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function wt(L,C,J,Se,fe,Le){const Ne=r.convert(J.format,J.colorSpace),Ee=r.convert(J.type),De=E(J.internalFormat,Ne,Ee,J.normalized,J.colorSpace),R=i.get(C),T=i.get(J);if(T.__renderTarget=C,!R.__hasExternalTextures){const H=Math.max(1,C.width>>Le),$=Math.max(1,C.height>>Le);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Le,De,H,$,C.depth,0,Ne,Ee,null):t.texImage2D(fe,Le,De,H,$,0,Ne,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),qe(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,fe,T.__webglTexture,0,lt(C)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,fe,T.__webglTexture,Le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(L,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){const Se=C.depthTexture,fe=Se&&Se.isDepthTexture?Se.type:null,Le=y(C.stencilBuffer,fe),Ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;qe(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(C),Le,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(C),Le,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Le,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,L)}else{const Se=C.textures;for(let fe=0;fe<Se.length;fe++){const Le=Se[fe],Ne=r.convert(Le.format,Le.colorSpace),Ee=r.convert(Le.type),De=E(Le.internalFormat,Ne,Ee,Le.normalized,Le.colorSpace);qe(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(C),De,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(C),De,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,De,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(L,C,J){const Se=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(C.depthTexture);fe.__renderTarget=C;const Le=Se?C.depthTexture.image[0]:C.depthTexture.image;(!fe.__webglTexture||Le.width!==C.width||Le.height!==C.height)&&(Le.width=C.width,Le.height=C.height,C.depthTexture.needsUpdate=!0),Se?Xe(C.depthTexture,0):Fe(C.depthTexture,0);const Ne=fe.__webglTexture,Ee=lt(C),De=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,R=C.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===xs)qe(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,De,Ne,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,R,De,Ne,0);else if(C.depthTexture.format===ms)qe(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,De,Ne,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,R,De,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){const C=i.get(L),J=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const Se=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Se){const fe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Se.removeEventListener("dispose",fe)};Se.addEventListener("dispose",fe),C.__depthDisposeCallback=fe}C.__boundDepthTexture=Se}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let Se=0;Se<6;Se++)Ge(C.__webglFramebuffer[Se],L,Se);else L.texture.mipmaps.length>0?Ge(C.__webglFramebuffer[0],L,0):Ge(C.__webglFramebuffer,L,0);else if(J){C.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Se]),C.__webglDepthbuffer[Se]===void 0)C.__webglDepthbuffer[Se]=n.createRenderbuffer(),jt(C.__webglDepthbuffer[Se],L,!1);else{const fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=C.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),jt(C.__webglDepthbuffer,L,!1);else{const fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(L,C,J){const Se=i.get(L);C!==void 0&&wt(Se.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ke(L)}function ct(L){const C=L.texture,J=i.get(L),Se=i.get(C);L.addEventListener("dispose",z),D(L);const fe=L.textures,Le=L.isWebGLCubeRenderTarget===!0,Ne=fe.length>1;if(Ne||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=C.version,a.memory.textures++),Le){J.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(C.mipmaps.length>0){J.__webglFramebuffer[Ee]=[];for(let De=0;De<C.mipmaps.length;De++)J.__webglFramebuffer[Ee][De]=n.createFramebuffer()}else J.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)J.__webglFramebuffer[Ee]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let Ee=0,De=fe.length;Ee<De;Ee++){const R=i.get(fe[Ee]);R.__webglTexture===void 0&&(R.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&qe(L)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ee=0;Ee<fe.length;Ee++){const De=fe[Ee];J.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Ee]);const R=r.convert(De.format,De.colorSpace),T=r.convert(De.type),H=E(De.internalFormat,R,T,De.normalized,De.colorSpace,L.isXRRenderTarget===!0),$=lt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,H,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,J.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Le){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),pt(n.TEXTURE_CUBE_MAP,C);for(let Ee=0;Ee<6;Ee++)if(C.mipmaps.length>0)for(let De=0;De<C.mipmaps.length;De++)wt(J.__webglFramebuffer[Ee][De],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,De);else wt(J.__webglFramebuffer[Ee],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);P(C)?v(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let Ee=0,De=fe.length;Ee<De;Ee++){const R=fe[Ee],T=i.get(R);let H=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(H=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,T.__webglTexture),pt(H,R),wt(J.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0+Ee,H,0),P(R)&&v(H)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Se.__webglTexture),pt(Ee,C),C.mipmaps.length>0)for(let De=0;De<C.mipmaps.length;De++)wt(J.__webglFramebuffer[De],L,C,n.COLOR_ATTACHMENT0,Ee,De);else wt(J.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,Ee,0);P(C)?v(Ee):C.mipmaps.length>0&&n.texParameteri(Ee,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ke(L)}function ne(L){const C=L.textures;for(let J=0,Se=C.length;J<Se;J++){const fe=C[J];if(P(fe)&&fe.mipmapsAutoUpdate===!0){const Le=w(L),Ne=i.get(fe).__webglTexture;t.bindTexture(Le,Ne),v(Le),t.unbindTexture()}}}const Nt=[];function ut(L){if(L.samples>0){if(qe(L)===!1){const C=L.textures,J=L.width,Se=L.height;let fe=n.COLOR_BUFFER_BIT;const Le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(L),Ee=C.length>1;if(Ee)for(let R=0;R<C.length;R++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let R=0;R<C.length;R++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[R]);const T=i.get(C[R]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0)}n.blitFramebuffer(0,0,J,Se,0,0,J,Se,fe,n.NEAREST),c===!0&&(Nt.length=0,Nt.push(n.COLOR_ATTACHMENT0+R),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Nt.push(Le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let R=0;R<C.length;R++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[R]);const T=i.get(C[R]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,T,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function lt(L){return Math.min(s.maxSamples,L.samples)}function qe(L){const C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(L){const C=a.render.frame;d.get(L)!==C&&(d.set(L,C),L.update())}function V(L,C){const J=L.colorSpace,Se=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==ia&&J!==$i&&(Ft.getTransfer(J)===Kt?(Se!==oi||fe!==Vn)&&St("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",J)),C}function Z(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(o.width=L.naturalWidth||L.width,o.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(o.width=L.displayWidth,o.height=L.displayHeight):(o.width=L.width,o.height=L.height),o}this.allocateTextureUnit=Ue,this.resetTextureUnits=Me,this.getTextureUnits=be,this.setTextureUnits=xe,this.setTexture2D=Fe,this.setTexture2DArray=He,this.setTexture3D=We,this.setTextureCube=Xe,this.rebindTextures=at,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=qe,this.dispose=K}function tv(n,e){function t(i,s=$i){let r;const a=Ft.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ad)return n.BYTE;if(i===Rd)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===ac)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Id)return n.RGB;if(i===oi)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===uc)return n.RED;if(i===fa)return n.RED_INTEGER;if(i===ks)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===Bo||i===Ho||i===Go||i===Vo)if(a===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===bl||i===Ml||i===wl||i===ea||i===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Il||i===Dl||i===zl||i===kl||i===Nl||i===Ul||i===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Bl||i===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Vl||i===ta||i===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`;class sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vs({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends Us{constructor(e,t){super();const i=this;let s=null,r=1,a=null,l="local-floor",c=1,o=null,d=null,h=null,f=null,p=null,u=null;const _=typeof XRWebGLBinding<"u",g=new sv,m={},S=t.getContextAttributes();let P=null,v=null;const w=[],E=[],y=new dt;let A=null,D=null;const I=new Jn;I.viewport=new an;const O=new Jn;O.viewport=new an;const z=[I,O],Y=new xp;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Fe=w[de];return Fe===void 0&&(Fe=new Ra,w[de]=Fe),Fe.getTargetRaySpace()},this.getControllerGrip=function(de){let Fe=w[de];return Fe===void 0&&(Fe=new Ra,w[de]=Fe),Fe.getGripSpace()},this.getHand=function(de){let Fe=w[de];return Fe===void 0&&(Fe=new Ra,w[de]=Fe),Fe.getHandSpace()};function te(de){const Fe=E.indexOf(de.inputSource);if(Fe===-1)return;const He=w[Fe];He!==void 0&&(He.update(de.inputSource,de.frame,o||a),He.dispatchEvent({type:de.type,data:de.inputSource}))}function ee(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",Ie);for(let de=0;de<w.length;de++){const Fe=E[de];Fe!==null&&(E[de]=null,w[de].disconnect(Fe))}F=null,K=null,g.reset();for(const de in m)delete m[de];if(e.setRenderTarget(P),p=null,f=null,h=null,s=null,v=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(y.width,y.height,!1),D!==null){const de=D.camera;de.fov=D.fov,de.zoom=D.zoom,de.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&St("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){l=de,i.isPresenting===!0&&St("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(de){o=de},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",Ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,We=null,Xe=null;S.depth&&(Xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=S.stencil?ms:xs,We=S.stencil?fr:bi);const Ze={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Xn(f.textureWidth,f.textureHeight,{format:oi,type:Vn,depthTexture:new pr(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const He={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Xn(p.framebufferWidth,p.framebufferHeight,{format:oi,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ie(de){for(let Fe=0;Fe<de.removed.length;Fe++){const He=de.removed[Fe],We=E.indexOf(He);We>=0&&(E[We]=null,w[We].disconnect(He))}for(let Fe=0;Fe<de.added.length;Fe++){const He=de.added[Fe];let We=E.indexOf(He);if(We===-1){for(let Ze=0;Ze<w.length;Ze++)if(Ze>=E.length){E.push(He),We=Ze;break}else if(E[Ze]===null){E[Ze]=He,We=Ze;break}if(We===-1)break}const Xe=w[We];Xe&&Xe.connect(He)}}function ae(de,Fe){Fe===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Fe.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let Fe=de.near,He=de.far;g.texture!==null&&(g.depthNear>0&&(Fe=g.depthNear),g.depthFar>0&&(He=g.depthFar)),Y.near=O.near=I.near=Fe,Y.far=O.far=I.far=He,(F!==Y.near||K!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),F=Y.near,K=Y.far),Y.layers.mask=de.layers.mask|6,I.layers.mask=Y.layers.mask&-5,O.layers.mask=Y.layers.mask&-3;const We=de.parent,Xe=Y.cameras;ae(Y,We);for(let Ze=0;Ze<Xe.length;Ze++)ae(Xe[Ze],We);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&de.isPerspectiveCamera&&(D={camera:de,fov:de.fov,zoom:de.zoom}),Me(de,Y,We)};function Me(de,Fe,He){He===null?de.matrix.copy(Fe.matrixWorld):(de.matrix.copy(He.matrixWorld),de.matrix.invert(),de.matrix.multiply(Fe.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Fe.projectionMatrix),de.projectionMatrixInverse.copy(Fe.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=oa*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(de){c=de,f!==null&&(f.fixedFoveation=de),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=de)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(de){return m[de]};let be=null;function xe(de,Fe){if(d=Fe.getViewerPose(o||a),u=Fe,d!==null){const He=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let We=!1;He.length!==Y.cameras.length&&(Y.cameras.length=0,We=!0);for(let Ye=0;Ye<He.length;Ye++){const pt=He[Ye];let st=null;if(p!==null)st=p.getViewport(pt);else{const mt=h.getViewSubImage(f,pt);st=mt.viewport,Ye===0&&(e.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(v))}let ot=z[Ye];ot===void 0&&(ot=new Jn,ot.layers.enable(Ye),ot.viewport=new an,z[Ye]=ot),ot.matrix.fromArray(pt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(pt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(st.x,st.y,st.width,st.height),Ye===0&&(Y.matrix.copy(ot.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),We===!0&&Y.cameras.push(ot)}const Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Ye=h.getDepthInformation(He[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,s.renderState)}if(Xe&&Xe.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Ye=0;Ye<He.length;Ye++){const pt=He[Ye].camera;if(pt){let st=m[pt];st||(st=new Xd,m[pt]=st);const ot=h.getCameraImage(pt);st.sourceTexture=ot}}}}for(let He=0;He<w.length;He++){const We=E[He],Xe=w[He];We!==null&&Xe!==void 0&&Xe.update(We,Fe,o||a)}be&&be(de,Fe),Fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Fe}),u=null}const Ue=new ef;Ue.setAnimationLoop(xe),this.setAnimationLoop=function(de){be=de},this.dispose=function(){}}}const ov=new Wt,df=new Ct;df.set(-1,0,0,0,1,0,0,0,1);function av(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Kd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,P,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,S,P):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===On&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===On&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),P=S.envMap,v=S.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(v)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(df),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=P*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lv(n,e,t,i){let s={},r={};function a(S,P){const v=P.program;i.uniformBlockBinding(S,v,s[S.id])}function l(S,P){let v=s[S.id];v===void 0&&(u(S),v=c(S),s[S.id]=v,S.addEventListener("dispose",g));const w=P.program;i.updateUBOMapping(S,w);const E=e.render.frame;r[S.id]!==E&&(o(S),r[S.id]=E)}function c(S){const P=n.createBuffer(),v=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function o(S){const P=s[S.id],v=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let E=0,y=v.length;E<y;E++){const A=v[E];if(Array.isArray(A))for(let D=0,I=A.length;D<I;D++)d(A[D],E,D,w);else d(A,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,P,v,w){if(f(S,P,v,w)===!0){const E=S.__offset,y=S.value;if(Array.isArray(y)){let A=0;for(let D=0;D<y.length;D++){const I=y[D],O=_(I,!0);h(I,S.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function h(S,P,v){typeof S=="number"||typeof S=="boolean"?P[v]=S:S.isMatrix3?(P[v]=S.elements[0],P[v+1]=S.elements[1],P[v+2]=S.elements[2],P[v+3]=0,P[v+4]=S.elements[3],P[v+5]=S.elements[4],P[v+6]=S.elements[5],P[v+7]=0,P[v+8]=S.elements[6],P[v+9]=S.elements[7],P[v+10]=S.elements[8],P[v+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-v),v):S.toArray(P,v)}function f(S,P,v,w){const E=S.value,y=P+"_"+v;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const A=w[y];let D=!1;for(let I=0;I<E.length;I++)p(E[I],A,I)===!0&&(D=!0);return D}return p(E,w,y)}function p(S,P,v){if(P[v]===void 0)return typeof S=="number"||typeof S=="boolean"?P[v]=S:ArrayBuffer.isView(S)?P[v]=S.slice():P[v]=S.clone(),!0;{const w=P[v];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return P[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function u(S){const P=S.uniforms;let v=0;const w=16;for(let y=0,A=P.length;y<A;y++){const D=Array.isArray(P[y])?P[y]:[P[y]];for(let I=0,O=D.length;I<O;I++){const z=D[I],Y=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(P[y])||Array.isArray(z.value);let K=v;for(let ee=0,Ie=Y.length;ee<Ie;ee++){const ae=Y[ee],Me=_(ae,F),be=v%w,xe=be%Me.boundary,Ue=be+xe;v+=xe,Ue!==0&&w-Ue<Me.storage&&(v+=w-Ue),ee===0&&(K=v),v+=Me.storage}const te=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new te((v-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}const E=v%w;return E>0&&(v+=w-E),S.__size=v,S.__cache={},this}function _(S,P){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?St("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):St("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){const P=S.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:m}}const cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ti=null;function uv(){return Ti===null&&(Ti=new Gr(cv,16,16,ks,Mi),Ti.name="DFG_LUT",Ti.minFilter=Wn,Ti.magFilter=Wn,Ti.wrapS=Zi,Ti.wrapT=Zi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}class dv{constructor(e={}){const{canvas:t=rh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Vn}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const _=p,g=new Set([fc,dc,fa]),m=new Set([Vn,bi,Jr,fr,lc,cc]),S=new Uint32Array(4),P=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],A=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let O=!1,z=null,Y=null,F=null,K=null;this._outputColorSpace=Gn;let te=0,ee=0,Ie=null,ae=-1,Me=null;const be=new an,xe=new an;let Ue=null;const de=new Et(0);let Fe=0,He=t.width,We=t.height,Xe=1,Ze=null,ft=null;const Ye=new an(0,0,He,We),pt=new an(0,0,He,We);let st=!1;const ot=new hr,mt=new ha;let Dt=!1,kt=!1;const wt=new Wt,jt=new ce,Ge=new an,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function ct(){return Ie===null?Xe:1}let ne=i;function Nt(N,oe){return t.getContext(N,oe)}let ut,lt,qe,Mt,V,Z,L,C,J,Se,fe,Le,Ne,Ee,De,R,T,H,$,j,me,ve,ue;try{const N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rc}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",he,!1),ne===null){const oe="webgl2";if(ne=Nt(oe,N),ne===null)throw Nt(oe)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(N){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",he,!1),qt("WebGLRenderer: "+N.message),N}function Pe(){ut=new pg(ne),ut.init(),me=new tv(ne,ut),lt=new ig(ne,ut,e,me),qe=new Qx(ne,ut),lt.reversedDepthBuffer&&f&&qe.buffers.depth.setReversed(!0),Y=ne.createFramebuffer(),F=ne.createFramebuffer(),K=ne.createFramebuffer(),Mt=new xg(ne),V=new Ox,Z=new ev(ne,ut,qe,V,lt,me,Mt),L=new hg(I),C=new _p(ne),ve=new tg(ne,C),J=new mg(ne,C,Mt,ve),Se=new _g(ne,J,C,ve,Mt),H=new vg(ne,lt,Z),De=new sg(V),fe=new Fx(I,L,ut,lt,ve,De),Le=new av(I,V),Ne=new Hx,Ee=new $x(ut),T=new eg(I,L,qe,Se,u,c),R=new jx(I,Se,lt),ue=new lv(ne,Mt,lt,qe),$=new ng(ne,ut,Mt),j=new gg(ne,ut,Mt),Mt.programs=fe.programs,I.capabilities=lt,I.extensions=ut,I.properties=V,I.renderLists=Ne,I.shadowMap=R,I.state=qe,I.info=Mt}_!==Vn&&(D=new bg(_,t.width,t.height,l,s,r));const Ae=new rv(I,ne);this.xr=Ae,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const N=ut.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ut.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Xe},this.setPixelRatio=function(N){N!==void 0&&(Xe=N,this.setSize(He,We,!1))},this.getSize=function(N){return N.set(He,We)},this.setSize=function(N,oe,Ce=!0){if(Ae.isPresenting){St("WebGLRenderer: Can't change size while VR device is presenting.");return}He=N,We=oe,t.width=Math.floor(N*Xe),t.height=Math.floor(oe*Xe),Ce===!0&&(t.style.width=N+"px",t.style.height=oe+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,N,oe)},this.getDrawingBufferSize=function(N){return N.set(He*Xe,We*Xe).floor()},this.setDrawingBufferSize=function(N,oe,Ce){He=N,We=oe,Xe=Ce,t.width=Math.floor(N*Ce),t.height=Math.floor(oe*Ce),this.setViewport(0,0,N,oe)},this.setEffects=function(N){if(_===Vn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let oe=0;oe<N.length;oe++)if(N[oe].isOutputPass===!0){St("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(be)},this.getViewport=function(N){return N.copy(Ye)},this.setViewport=function(N,oe,Ce,Te){N.isVector4?Ye.set(N.x,N.y,N.z,N.w):Ye.set(N,oe,Ce,Te),qe.viewport(be.copy(Ye).multiplyScalar(ct()).round())},this.getScissor=function(N){return N.copy(pt)},this.setScissor=function(N,oe,Ce,Te){N.isVector4?pt.set(N.x,N.y,N.z,N.w):pt.set(N,oe,Ce,Te),qe.scissor(xe.copy(pt).multiplyScalar(ct()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(N){qe.setScissorTest(st=N)},this.setOpaqueSort=function(N){Ze=N},this.setTransparentSort=function(N){ft=N},this.getClearColor=function(N){return N.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(N=!0,oe=!0,Ce=!0){let Te=0;if(N){let Re=!1;if(Ie!==null){const je=Ie.texture.format;Re=g.has(je)}if(Re){const je=Ie.texture.type,x=m.has(je),M=T.getClearColor(),k=T.getClearAlpha(),B=M.r,X=M.g,ye=M.b;x?(S[0]=B,S[1]=X,S[2]=ye,S[3]=k,ne.clearBufferuiv(ne.COLOR,0,S)):(P[0]=B,P[1]=X,P[2]=ye,P[3]=k,ne.clearBufferiv(ne.COLOR,0,P))}else Te|=ne.COLOR_BUFFER_BIT}oe&&(Te|=ne.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ce&&(Te|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Te!==0&&ne.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),z=N},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",he,!1),T.dispose(),Ne.dispose(),Ee.dispose(),Z.dispose(),V.dispose(),L.dispose(),Se.dispose(),J.dispose(),ve.dispose(),ue.dispose(),fe.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",nt),Ae.removeEventListener("sessionend",Zt),ht.stop()};function Be(N){N.preventDefault(),Lc("WebGLRenderer: Context Lost."),O=!0}function $e(){Lc("WebGLRenderer: Context Restored."),O=!1;const N=Mt.autoReset,oe=R.enabled,Ce=R.autoUpdate,Te=R.needsUpdate,Re=R.type;Pe(),Mt.autoReset=N,R.enabled=oe,R.autoUpdate=Ce,R.needsUpdate=Te,R.type=Re}function he(N){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function tt(N){const oe=N.target;oe.removeEventListener("dispose",tt),gt(oe)}function gt(N){_t(N),V.remove(N)}function _t(N){const oe=V.get(N).programs;oe!==void 0&&(oe.forEach(function(Ce){fe.releaseProgram(Ce)}),N.isShaderMaterial&&fe.releaseShaderCache(N))}this.renderBufferDirect=function(N,oe,Ce,Te,Re,je){oe===null&&(oe=Ke);const x=Re.isMesh&&Re.matrixWorld.determinantAffine()<0,M=ys(N,oe,Ce,Te,Re);qe.setMaterial(Te,x);let k=Ce.index,B=1;if(Te.wireframe===!0){if(k=J.getWireframeAttribute(Ce),k===void 0)return;B=2}const X=Ce.drawRange,ye=Ce.attributes.position;let q=X.start*B,G=(X.start+X.count)*B;je!==null&&(q=Math.max(q,je.start*B),G=Math.min(G,(je.start+je.count)*B)),k!==null?(q=Math.max(q,0),G=Math.min(G,k.count)):ye!=null&&(q=Math.max(q,0),G=Math.min(G,ye.count));const we=G-q;if(we<0||we===1/0)return;ve.setup(Re,Te,M,Ce,k);let re,Ve=$;if(k!==null&&(re=C.get(k),Ve=j,Ve.setIndex(re)),Re.isMesh)Te.wireframe===!0?(qe.setLineWidth(Te.wireframeLinewidth*ct()),Ve.setMode(ne.LINES)):Ve.setMode(ne.TRIANGLES);else if(Re.isLine){let Je=Te.linewidth;Je===void 0&&(Je=1),qe.setLineWidth(Je*ct()),Re.isLineSegments?Ve.setMode(ne.LINES):Re.isLineLoop?Ve.setMode(ne.LINE_LOOP):Ve.setMode(ne.LINE_STRIP)}else Re.isPoints?Ve.setMode(ne.POINTS):Re.isSprite&&Ve.setMode(ne.TRIANGLES);if(Re.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Re._multiDrawStarts,Re._multiDrawCounts,Re._multiDrawCount);else{const Je=Re._multiDrawStarts,Oe=Re._multiDrawCounts,b=Re._multiDrawCount,U=k?C.get(k).bytesPerElement:1,W=V.get(Te).currentProgram.getUniforms();for(let ie=0;ie<b;ie++)W.setValue(ne,"_gl_DrawID",ie),Ve.render(Je[ie]/U,Oe[ie])}else if(Re.isInstancedMesh)Ve.renderInstances(q,we,Re.count);else if(Ce.isInstancedBufferGeometry){const Je=Ce._maxInstanceCount!==void 0?Ce._maxInstanceCount:1/0,Oe=Math.min(Ce.instanceCount,Je);Ve.renderInstances(q,we,Oe)}else Ve.render(q,we)};function Gt(N,oe,Ce,Te){z!==null&&N.isNodeMaterial&&z.setObject(Te,N),Dt===!0&&De.setState(N,Ce,!1),N.transparent===!0&&N.side===qi&&N.forceSinglePass===!1?(N.side=On,N.needsUpdate=!0,Mn(N,oe,Te),N.side=zs,N.needsUpdate=!0,Mn(N,oe,Te),N.side=qi):Mn(N,oe,Te)}this.compile=function(N,oe,Ce=null){Ce===null&&(Ce=N),z!==null&&z.renderStart(N,oe,Ce),E=Ee.get(Ce),E.init(oe),A.push(E),Ce.traverseVisible(function(Re){Re.isLight&&Re.layers.test(oe.layers)&&(E.pushLight(Re),Re.castShadow&&E.pushShadow(Re))}),N!==Ce&&N.traverseVisible(function(Re){Re.isLight&&Re.layers.test(oe.layers)&&(E.pushLight(Re),Re.castShadow&&E.pushShadow(Re))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),kt=this.localClippingEnabled,Dt=De.init(this.clippingPlanes,kt),Dt===!0&&De.setGlobalState(this.clippingPlanes,oe),z!==null&&R.render(E.state.shadowsArray,Ce,oe);const Te=new Set;return N.traverse(function(Re){if(!(Re.isMesh||Re.isPoints||Re.isLine||Re.isSprite))return;const je=Re.material;if(je)if(Array.isArray(je))for(let x=0;x<je.length;x++){const M=je[x];Gt(M,Ce,oe,Re),Te.add(M)}else Gt(je,Ce,oe,Re),Te.add(je)}),E=A.pop(),z!==null&&z.renderEnd(),Te},this.compileAsync=function(N,oe,Ce=null){const Te=this.compile(N,oe,Ce);return new Promise(Re=>{function je(){if(Te.forEach(function(x){const k=V.get(x).currentProgram;(k===void 0||k.isReady())&&Te.delete(x)}),Te.size===0){Re(N);return}setTimeout(je,10)}ut.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let Ot=null;function Jt(N){Ot&&Ot(N)}function nt(){ht.stop()}function Zt(){ht.start()}const ht=new ef;ht.setAnimationLoop(Jt),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(N){Ot=N,Ae.setAnimationLoop(N),N===null?ht.stop():ht.start()},Ae.addEventListener("sessionstart",nt),Ae.addEventListener("sessionend",Zt),this.render=function(N,oe){if(oe!==void 0&&oe.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(N,oe);const Ce=Ae.enabled===!0&&Ae.isPresenting===!0,Te=D!==null&&(Ie===null||Ce)&&D.begin(I,Ie);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(oe),oe=Ae.getCamera()),N.isScene===!0&&N.onBeforeRender(I,N,oe,Ie),E=Ee.get(N,A.length),E.init(oe),E.state.textureUnits=Z.getTextureUnits(),A.push(E),wt.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),oe.isArrayCamera?mt.setFromArrayCamera(oe):ot.setFromProjectionMatrix(wt,vi,oe.reversedDepth),kt=this.localClippingEnabled,Dt=De.init(this.clippingPlanes,kt),w=Ne.get(N,y.length),w.init(),y.push(w),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){const x=I.xr.getDepthSensingMesh();x!==null&&yt(x,oe,-1/0,I.sortObjects)}yt(N,oe,0,I.sortObjects),w.finish(),z!==null&&z.updateLights(E.state.lightsArray),I.sortObjects===!0&&w.sort(Ze,ft),at=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,at&&T.addToRenderList(w,N),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&De.beginShadows();const Re=E.state.shadowsArray;if(R.render(Re,N,oe),Dt===!0&&De.endShadows(),(Te&&D.hasRenderPass())===!1){const x=w.opaque,M=w.transmissive;if(E.setupLights(),oe.isArrayCamera){const k=oe.cameras;if(M.length>0)for(let B=0,X=k.length;B<X;B++){const ye=k[B];Vt(x,M,N,ye)}at&&T.render(N);for(let B=0,X=k.length;B<X;B++){const ye=k[B];Xt(w,N,ye,ye.viewport)}}else M.length>0&&Vt(x,M,N,oe),at&&T.render(N),Xt(w,N,oe)}Ie!==null&&ee===0&&(Z.updateMultisampleRenderTarget(Ie),Z.updateRenderTargetMipmap(Ie)),Te&&D.end(I),N.isScene===!0&&N.onAfterRender(I,N,oe),ve.resetDefaultState(),ae=-1,Me=null,A.pop(),A.length>0?(E=A[A.length-1],Z.setTextureUnits(E.state.textureUnits),Dt===!0&&De.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,z!==null&&z.renderEnd()};function yt(N,oe,Ce,Te){if(N.visible===!1)return;if(N.layers.test(oe.layers)){if(N.isGroup)Ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(oe);else if(N.isLight)E.pushLight(N),N.castShadow&&E.pushShadow(N);else if(N.isSprite){const x=oe.isArrayCamera?mt:ot;if(!N.frustumCulled||N.intersectsFrustum(x)){Te&&Ge.setFromMatrixPosition(N.matrixWorld).applyMatrix4(wt);const M=Se.update(N),k=N.material;k.visible&&w.push(N,M,k,Ce,Ge.z,null,oe)}}else if(N.isMesh||N.isLine||N.isPoints){const x=oe.isArrayCamera?mt:ot;if(!N.frustumCulled||N.intersectsFrustum(x)){const M=Se.update(N),k=N.material;if(Te&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ge.copy(N.boundingSphere.center)):(M.boundingSphere===null&&M.computeBoundingSphere(),Ge.copy(M.boundingSphere.center)),Ge.applyMatrix4(N.matrixWorld).applyMatrix4(wt)),Array.isArray(k)){const B=M.groups;for(let X=0,ye=B.length;X<ye;X++){const q=B[X],G=k[q.materialIndex];G&&G.visible&&w.push(N,M,G,Ce,Ge.z,q,oe)}}else k.visible&&w.push(N,M,k,Ce,Ge.z,null,oe)}}}const je=N.children;for(let x=0,M=je.length;x<M;x++)yt(je[x],oe,Ce,Te)}function Xt(N,oe,Ce,Te){const{opaque:Re,transmissive:je,transparent:x}=N;E.setupLightsView(Ce),Dt===!0&&De.setGlobalState(I.clippingPlanes,Ce),Te&&qe.viewport(be.copy(Te)),Re.length>0&&ln(Re,oe,Ce),je.length>0&&ln(je,oe,Ce),x.length>0&&ln(x,oe,Ce),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function Vt(N,oe,Ce,Te){if((Ce.isScene===!0?Ce.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Te.id]===void 0){const q=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Te.id]=new Xn(1,1,{generateMipmaps:!0,type:q?Mi:Vn,minFilter:ji,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const je=E.state.transmissionRenderTarget[Te.id],x=Te.viewport||be;je.setSize(x.z*I.transmissionResolutionScale,x.w*I.transmissionResolutionScale);const M=I.getRenderTarget(),k=I.getActiveCubeFace(),B=I.getActiveMipmapLevel();I.setRenderTarget(je),I.getClearColor(de),Fe=I.getClearAlpha(),Fe<1&&I.setClearColor(16777215,.5),I.clear(),at&&T.render(Ce);const X=I.toneMapping;I.toneMapping=ki;const ye=Te.viewport;if(Te.viewport!==void 0&&(Te.viewport=void 0),E.setupLightsView(Te),Dt===!0&&De.setGlobalState(I.clippingPlanes,Te),ln(N,Ce,Te),Z.updateMultisampleRenderTarget(je),Z.updateRenderTargetMipmap(je),ut.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let G=0,we=oe.length;G<we;G++){const re=oe[G],{object:Ve,geometry:Je,material:Oe,group:b}=re;if(Oe.side===qi&&Ve.layers.test(Te.layers)){const U=Oe.side;Oe.side=On,Oe.needsUpdate=!0,Qn(Ve,Ce,Te,Je,Oe,b),Oe.side=U,Oe.needsUpdate=!0,q=!0}}q===!0&&(Z.updateMultisampleRenderTarget(je),Z.updateRenderTargetMipmap(je))}I.setRenderTarget(M,k,B),I.setClearColor(de,Fe),ye!==void 0&&(Te.viewport=ye),I.toneMapping=X}function ln(N,oe,Ce){const Te=oe.isScene===!0?oe.overrideMaterial:null;for(let Re=0,je=N.length;Re<je;Re++){const x=N[Re],{object:M,geometry:k,group:B}=x;let X=x.material;X.allowOverride===!0&&Te!==null&&(X=Te),M.layers.test(Ce.layers)&&Qn(M,oe,Ce,k,X,B)}}function Qn(N,oe,Ce,Te,Re,je){z!==null&&Re.isNodeMaterial&&z.setObject(N,Re),N.onBeforeRender(I,oe,Ce,Te,Re,je),N.modelViewMatrix.multiplyMatrices(Ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Re.onBeforeRender(I,oe,Ce,Te,N,je),Re.transparent===!0&&Re.side===qi&&Re.forceSinglePass===!1?(Re.side=On,Re.needsUpdate=!0,I.renderBufferDirect(Ce,oe,Te,Re,N,je),Re.side=zs,Re.needsUpdate=!0,I.renderBufferDirect(Ce,oe,Te,Re,N,je),Re.side=qi):I.renderBufferDirect(Ce,oe,Te,Re,N,je),N.onAfterRender(I,oe,Ce,Te,Re,je)}function _s(N){let oe=0;for(const Ce of N)Ce.texture!==null&&oe++;return oe}function Mn(N,oe,Ce){oe.isScene!==!0&&(oe=Ke);const Te=V.get(N),Re=E.state.lights,je=E.state.shadowsArray,x=Re.state.version,M=fe.getParameters(N,Re.state,je,oe,Ce,E.state.lightProbeGridArray),k=fe.getProgramCacheKey(M);let B=Te.programs;Te.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?oe.environment:null,Te.fog=oe.fog;const X=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;Te.envMap=L.get(N.envMap||Te.environment,X),Te.envMapRotation=Te.environment!==null&&N.envMap===null?oe.environmentRotation:N.envMapRotation,B===void 0&&(N.addEventListener("dispose",tt),B=new Map,Te.programs=B,Te.programVariants=new Map);let ye=B.get(k);if(ye!==void 0){if(Te.currentProgram===ye&&Te.lightsStateVersion===x)return Fs(N,M),ye}else M.uniforms=fe.getUniforms(N),z!==null&&N.isNodeMaterial&&z.build(N,Ce,M),N.onBeforeCompile(M,I),ye=fe.acquireProgram(M,k),B.set(k,ye),Te.uniforms=M.uniforms;const q=Te.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(q.clippingPlanes=De.uniform),Fs(N,M),Te.needsLights=ns(N),Te.lightsStateVersion=x,Te.needsLights&&(q.ambientLightColor.value=Re.state.ambient,q.lightProbe.value=Re.state.probe,q.sunLights.value=Re.state.sun,q.sunLightShadows.value=Re.state.sunShadow,q.directionalLights.value=Re.state.directional,q.directionalLightShadows.value=Re.state.directionalShadow,q.spotLights.value=Re.state.spot,q.spotLightShadows.value=Re.state.spotShadow,q.rectAreaLights.value=Re.state.rectArea,q.ltc_1.value=Re.state.rectAreaLTC1,q.ltc_2.value=Re.state.rectAreaLTC2,q.pointLights.value=Re.state.point,q.pointLightShadows.value=Re.state.pointShadow,q.hemisphereLights.value=Re.state.hemi,q.sunShadowMatrix.value=Re.state.sunShadowMatrix,q.sunShadowCascade.value=Re.state.sunShadowCascade,q.directionalShadowMatrix.value=Re.state.directionalShadowMatrix,q.spotLightMatrix.value=Re.state.spotLightMatrix,q.spotLightMap.value=Re.state.spotLightMap,q.pointShadowMatrix.value=Re.state.pointShadowMatrix),Te.numLightProbeGrids=_s(E.state.lightProbeGridArray),Te.currentProgram=ye,Te.uniformsList=null,ye}function qn(N,oe,Ce,Te,Re){const je=V.get(N),x=je.currentProgram.id+","+Te+","+Re;let M=je.programVariants.get(x);return M===void 0?(M=Mn(N,oe,Ce),je.programVariants.set(x,M)):(je.currentProgram=M,je.uniformsList=null,je.outputColorSpace=Te,je.toneMapping=Re),M}function Ui(N){if(N.uniformsList===null){const oe=N.currentProgram.getUniforms();N.uniformsList=qo.seqWithValue(oe.seq,N.uniforms)}return N.uniformsList}function Fs(N,oe){const Ce=V.get(N);Ce.outputColorSpace=oe.outputColorSpace,Ce.batching=oe.batching,Ce.batchingColor=oe.batchingColor,Ce.instancing=oe.instancing,Ce.instancingColor=oe.instancingColor,Ce.instancingMorph=oe.instancingMorph,Ce.skinning=oe.skinning,Ce.morphTargets=oe.morphTargets,Ce.morphNormals=oe.morphNormals,Ce.morphColors=oe.morphColors,Ce.morphTargetsCount=oe.morphTargetsCount,Ce.numClippingPlanes=oe.numClippingPlanes,Ce.numIntersection=oe.numClipIntersection,Ce.vertexAlphas=oe.vertexAlphas,Ce.vertexTangents=oe.vertexTangents,Ce.toneMapping=oe.toneMapping}function ys(N,oe,Ce,Te,Re){oe.isScene!==!0&&(oe=Ke),Z.resetTextureUnits();const je=oe.fog,x=Te.isMeshStandardMaterial||Te.isMeshLambertMaterial||Te.isMeshPhongMaterial?oe.environment:null,M=Ie===null?I.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ft.workingColorSpace,k=Te.isMeshStandardMaterial||Te.isMeshLambertMaterial&&!Te.envMap||Te.isMeshPhongMaterial&&!Te.envMap,B=L.get(Te.envMap||x,k),X=Te.vertexColors===!0&&!!Ce.attributes.color&&Ce.attributes.color.itemSize===4,ye=!!Ce.attributes.tangent&&(!!Te.normalMap||Te.anisotropy>0),q=!!Ce.morphAttributes.position,G=!!Ce.morphAttributes.normal,we=!!Ce.morphAttributes.color;let re=ki;Te.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(re=I.toneMapping);const Ve=Ce.morphAttributes.position||Ce.morphAttributes.normal||Ce.morphAttributes.color,Je=Ve!==void 0?Ve.length:0,Oe=V.get(Te),b=E.state.lights;if(Dt===!0&&(kt===!0||N!==Me)){const Q=N===Me&&Te.id===ae;De.setState(Te,N,Q)}let U=!1,W=!1;Te.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==b.state.version||Re.isBatchedMesh&&Oe.batching===!1||!Re.isBatchedMesh&&Oe.batching===!0||Re.isBatchedMesh&&Oe.batchingColor===!0&&Re._colorsTexture===null||Re.isBatchedMesh&&Oe.batchingColor===!1&&Re._colorsTexture!==null||Re.isInstancedMesh&&Oe.instancing===!1||!Re.isInstancedMesh&&Oe.instancing===!0||Re.isSkinnedMesh&&Oe.skinning===!1||!Re.isSkinnedMesh&&Oe.skinning===!0||Re.isInstancedMesh&&Oe.instancingColor===!0&&Re.instanceColor===null||Re.isInstancedMesh&&Oe.instancingColor===!1&&Re.instanceColor!==null||Re.isInstancedMesh&&Oe.instancingMorph===!0&&Re.morphTexture===null||Re.isInstancedMesh&&Oe.instancingMorph===!1&&Re.morphTexture!==null||Oe.envMap!==B||Te.fog===!0&&Oe.fog!==je||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==De.numPlanes||Oe.numIntersection!==De.numIntersection)||Oe.vertexAlphas!==X||Oe.vertexTangents!==ye||Oe.morphTargets!==q||Oe.morphNormals!==G||Oe.morphColors!==we||Oe.morphTargetsCount!==Je||Oe.numLightProbeGrids!==_s(E.state.lightProbeGridArray)?U=!0:(Oe.outputColorSpace!==M||Oe.toneMapping!==re)&&(W=!0):(U=!0,Oe.__version=Te.version);let ie=Oe.currentProgram;(U===!0||W===!0)&&(ie=W===!0?qn(Te,oe,Re,M,re):Mn(Te,oe,Re),z&&Te.isNodeMaterial&&z.onUpdateProgram(Te,ie,Oe));let pe=!1,se=!1,_e=!1;const ge=ie.getUniforms(),ze=Oe.uniforms;if(qe.useProgram(ie.program)&&(pe=!0,se=!0,_e=!0),Te.id!==ae&&(ae=Te.id,se=!0),pe||Me!==N){qe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ge.setValue(ne,"projectionMatrix",N.projectionMatrix),ge.setValue(ne,"viewMatrix",N.matrixWorldInverse);const ke=ge.map.cameraPosition;ke!==void 0&&ke.setValue(ne,jt.setFromMatrixPosition(N.matrixWorld)),lt.logarithmicDepthBuffer&&ge.setValue(ne,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Te.isMeshPhongMaterial||Te.isMeshToonMaterial||Te.isMeshLambertMaterial||Te.isMeshBasicMaterial||Te.isMeshStandardMaterial||Te.isShaderMaterial)&&ge.setValue(ne,"isOrthographic",N.isOrthographicCamera===!0),Me!==N&&(Me=N,se=!0,_e=!0)}if(Oe.needsLights&&(b.state.sunShadowMap.length>0&&ge.setValue(ne,"sunShadowMap",b.state.sunShadowMap,Z),b.state.directionalShadowMap.length>0&&ge.setValue(ne,"directionalShadowMap",b.state.directionalShadowMap,Z),b.state.spotShadowMap.length>0&&ge.setValue(ne,"spotShadowMap",b.state.spotShadowMap,Z),b.state.pointShadowMap.length>0&&ge.setValue(ne,"pointShadowMap",b.state.pointShadowMap,Z)),Re.isSkinnedMesh){ge.setOptional(ne,Re,"bindMatrix"),ge.setOptional(ne,Re,"bindMatrixInverse");const Q=Re.skeleton;Q&&(Q.boneTexture===null&&Q.computeBoneTexture(),ge.setValue(ne,"boneTexture",Q.boneTexture,Z))}Re.isBatchedMesh&&(ge.setOptional(ne,Re,"batchingTexture"),ge.setValue(ne,"batchingTexture",Re._matricesTexture,Z),ge.setOptional(ne,Re,"batchingIdTexture"),ge.setValue(ne,"batchingIdTexture",Re._indirectTexture,Z),ge.setOptional(ne,Re,"batchingColorTexture"),Re._colorsTexture!==null&&ge.setValue(ne,"batchingColorTexture",Re._colorsTexture,Z));const le=Ce.morphAttributes;if((le.position!==void 0||le.normal!==void 0||le.color!==void 0)&&H.update(Re,Ce,ie),(se||Oe.receiveShadow!==Re.receiveShadow)&&(Oe.receiveShadow=Re.receiveShadow,ge.setValue(ne,"receiveShadow",Re.receiveShadow)),(Te.isMeshStandardMaterial||Te.isMeshLambertMaterial||Te.isMeshPhongMaterial)&&Te.envMap===null&&oe.environment!==null&&(ze.envMapIntensity.value=oe.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=uv()),se){if(ge.setValue(ne,"toneMappingExposure",I.toneMappingExposure),Oe.needsLights&&Os(ze,_e),je&&Te.fog===!0&&Le.refreshFogUniforms(ze,je),Le.refreshMaterialUniforms(ze,Te,Xe,We,E.state.transmissionRenderTarget[N.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const Q=v;let ke=0;for(const Qe of E.state.lightProbeGridArray)Qe.texture!==null&&(Q.textures[ke]=Qe.texture,Q.min[ke]=Qe.boundingBox.min,Q.max[ke]=Qe.boundingBox.max,Q.resolution[ke]=Qe.resolution,ke++);for(const Qe in Q)Q[Qe].length=ke;ze.probesSH.value=Q.textures,ze.probesMin.value=Q.min,ze.probesMax.value=Q.max,ze.probesResolution.value=Q.resolution}qo.upload(ne,Ui(Oe),ze,Z)}if(Te.isShaderMaterial&&Te.uniformsNeedUpdate===!0&&(qo.upload(ne,Ui(Oe),ze,Z),Te.uniformsNeedUpdate=!1),Te.isSpriteMaterial&&ge.setValue(ne,"center",Re.center),ge.setValue(ne,"modelViewMatrix",Re.modelViewMatrix),ge.setValue(ne,"normalMatrix",Re.normalMatrix),ge.setValue(ne,"modelMatrix",Re.matrixWorld),Te.uniformsGroups!==void 0){const Q=Te.uniformsGroups;for(let ke=0,Qe=Q.length;ke<Qe;ke++){const et=Q[ke];ue.update(et,ie),ue.bind(et,ie)}}return ie}function Os(N,oe){N.ambientLightColor.needsUpdate=oe,N.lightProbe.needsUpdate=oe,N.sunLights.needsUpdate=oe,N.sunLightShadows.needsUpdate=oe,N.directionalLights.needsUpdate=oe,N.directionalLightShadows.needsUpdate=oe,N.pointLights.needsUpdate=oe,N.pointLightShadows.needsUpdate=oe,N.spotLights.needsUpdate=oe,N.spotLightShadows.needsUpdate=oe,N.rectAreaLights.needsUpdate=oe,N.hemisphereLights.needsUpdate=oe}function ns(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return Ie},this.setRenderTargetTextures=function(N,oe,Ce){const Te=V.get(N);Te.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Te.__autoAllocateDepthBuffer===!1&&(Te.__useRenderToTexture=!1),V.get(N.texture).__webglTexture=oe,V.get(N.depthTexture).__webglTexture=Te.__autoAllocateDepthBuffer?void 0:Ce,Te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,oe){const Ce=V.get(N);Ce.__webglFramebuffer=oe,Ce.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(N,oe=0,Ce=0){Ie=N,te=oe,ee=Ce;let Te=null,Re=!1,je=!1;if(N){const M=V.get(N);if(M.__useDefaultFramebuffer!==void 0){qe.bindFramebuffer(ne.FRAMEBUFFER,M.__webglFramebuffer),be.copy(N.viewport),xe.copy(N.scissor),Ue=N.scissorTest,qe.viewport(be),qe.scissor(xe),qe.setScissorTest(Ue),ae=-1;return}else if(M.__webglFramebuffer===void 0)Z.setupRenderTarget(N);else if(M.__hasExternalTextures)Z.rebindTextures(N,V.get(N.texture).__webglTexture,V.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const X=N.depthTexture;if(M.__boundDepthTexture!==X){if(X!==null&&V.has(X)&&(N.width!==X.image.width||N.height!==X.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(N)}}const k=N.texture;(k.isData3DTexture||k.isDataArrayTexture||k.isCompressedArrayTexture)&&(je=!0);const B=V.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(B[oe])?Te=B[oe][Ce]:Te=B[oe],Re=!0):N.samples>0&&Z.useMultisampledRTT(N)===!1?Te=V.get(N).__webglMultisampledFramebuffer:Array.isArray(B)?Te=B[Ce]:Te=B,be.copy(N.viewport),xe.copy(N.scissor),Ue=N.scissorTest}else be.copy(Ye).multiplyScalar(Xe).floor(),xe.copy(pt).multiplyScalar(Xe).floor(),Ue=st;if(Ce!==0&&(Te=Y),qe.bindFramebuffer(ne.FRAMEBUFFER,Te)&&qe.drawBuffers(N,Te),qe.viewport(be),qe.scissor(xe),qe.setScissorTest(Ue),Re){const M=V.get(N.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+oe,M.__webglTexture,Ce)}else if(je){const M=oe;for(let k=0;k<N.textures.length;k++){const B=V.get(N.textures[k]);ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0+k,B.__webglTexture,Ce,M)}}else if(N!==null&&Ce!==0){const M=V.get(N.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,M.__webglTexture,Ce)}ae=-1};function wi(N){const oe=V.get(N);return(oe.__readFormat!==N.format||oe.__readType!==N.type)&&(oe.__readFormat=N.format,oe.__readType=N.type,oe.__formatReadable=lt.textureFormatReadable(N.format),oe.__typeReadable=lt.textureTypeReadable(N.type)),oe}this.readRenderTargetPixels=function(N,oe,Ce,Te,Re,je,x,M=0){if(!(N&&N.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k=V.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&x!==void 0&&(k=k[x],Array.isArray(k)&&(k=k[0])),k){qe.bindFramebuffer(ne.FRAMEBUFFER,k);try{const B=N.textures[M],X=B.format,ye=B.type;N.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+M);const q=wi(B);if(q.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(q.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=N.width-Te&&Ce>=0&&Ce<=N.height-Re&&ne.readPixels(oe,Ce,Te,Re,me.convert(X),me.convert(ye),je)}finally{const B=Ie!==null?V.get(Ie).__webglFramebuffer:null;qe.bindFramebuffer(ne.FRAMEBUFFER,B)}}},this.readRenderTargetPixelsAsync=async function(N,oe,Ce,Te,Re,je,x,M=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k=V.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&x!==void 0&&(k=k[x],Array.isArray(k)&&(k=k[0])),k)if(oe>=0&&oe<=N.width-Te&&Ce>=0&&Ce<=N.height-Re){qe.bindFramebuffer(ne.FRAMEBUFFER,k);const B=N.textures[M],X=B.format,ye=B.type;N.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+M);const q=wi(B);if(q.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(q.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const G=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,G),ne.bufferData(ne.PIXEL_PACK_BUFFER,je.byteLength,ne.STREAM_READ),ne.readPixels(oe,Ce,Te,Re,me.convert(X),me.convert(ye),0),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null);const we=Ie!==null?V.get(Ie).__webglFramebuffer:null;qe.bindFramebuffer(ne.FRAMEBUFFER,we);const re=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await oh(ne,re,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,G),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,je),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null),ne.deleteBuffer(G),ne.deleteSync(re),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,oe=null,Ce=0){const Te=Math.pow(2,-Ce),Re=Math.floor(N.image.width*Te),je=Math.floor(N.image.height*Te),x=oe!==null?oe.x:0,M=oe!==null?oe.y:0;Z.setTexture2D(N,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,Ce,0,0,x,M,Re,je),qe.unbindTexture()},this.copyTextureToTexture=function(N,oe,Ce=null,Te=null,Re=0,je=0){let x,M,k,B,X,ye,q,G,we;const re=N.isCompressedTexture?N.mipmaps[je]:N.image;if(Ce!==null)x=Ce.max.x-Ce.min.x,M=Ce.max.y-Ce.min.y,k=Ce.isBox3?Ce.max.z-Ce.min.z:1,B=Ce.min.x,X=Ce.min.y,ye=Ce.isBox3?Ce.min.z:0;else{const ge=Math.pow(2,-Re);x=Math.floor(re.width*ge),M=Math.floor(re.height*ge),N.isDataArrayTexture?k=re.depth:N.isData3DTexture?k=Math.floor(re.depth*ge):k=1,B=0,X=0,ye=0}Te!==null?(q=Te.x,G=Te.y,we=Te.z):(q=0,G=0,we=0);const Ve=me.convert(oe.format),Je=me.convert(oe.type);let Oe;oe.isData3DTexture?(Z.setTexture3D(oe,0),Oe=ne.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(Z.setTexture2DArray(oe,0),Oe=ne.TEXTURE_2D_ARRAY):(Z.setTexture2D(oe,0),Oe=ne.TEXTURE_2D),qe.activeTexture(ne.TEXTURE0),qe.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,oe.flipY),qe.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),qe.pixelStorei(ne.UNPACK_ALIGNMENT,oe.unpackAlignment);const b=qe.getParameter(ne.UNPACK_ROW_LENGTH),U=qe.getParameter(ne.UNPACK_IMAGE_HEIGHT),W=qe.getParameter(ne.UNPACK_SKIP_PIXELS),ie=qe.getParameter(ne.UNPACK_SKIP_ROWS),pe=qe.getParameter(ne.UNPACK_SKIP_IMAGES);qe.pixelStorei(ne.UNPACK_ROW_LENGTH,re.width),qe.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,re.height),qe.pixelStorei(ne.UNPACK_SKIP_PIXELS,B),qe.pixelStorei(ne.UNPACK_SKIP_ROWS,X),qe.pixelStorei(ne.UNPACK_SKIP_IMAGES,ye);const se=N.isDataArrayTexture||N.isData3DTexture,_e=oe.isDataArrayTexture||oe.isData3DTexture;if(N.isDepthTexture){const ge=V.get(N),ze=V.get(oe),le=V.get(ge.__renderTarget),Q=V.get(ze.__renderTarget);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,le.__webglFramebuffer),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let ke=0;ke<k;ke++)se&&(ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,V.get(N).__webglTexture,Re,ye+ke),ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,V.get(oe).__webglTexture,je,we+ke)),ne.blitFramebuffer(B,X,B+x,X+M,q,G,q+x,G+M,ne.DEPTH_BUFFER_BIT,ne.NEAREST);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,null),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else if(Re!==0||N.isRenderTargetTexture||V.has(N)){const ge=V.get(N),ze=V.get(oe);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,F),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,K);for(let le=0;le<k;le++)se?ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ge.__webglTexture,Re,ye+le):ne.framebufferTexture2D(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,ge.__webglTexture,Re),_e?ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ze.__webglTexture,je,we+le):ne.framebufferTexture2D(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,ze.__webglTexture,je),Re!==0?ne.blitFramebuffer(B,X,B+x,X+M,q,G,q+x,G+M,ne.COLOR_BUFFER_BIT,ne.NEAREST):_e?ne.copyTexSubImage3D(Oe,je,q,G,we+le,B,X,x,M):ne.copyTexSubImage2D(Oe,je,q,G,B,X,x,M);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,null),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else _e?N.isDataTexture||N.isData3DTexture?ne.texSubImage3D(Oe,je,q,G,we,x,M,k,Ve,Je,re.data):oe.isCompressedArrayTexture?ne.compressedTexSubImage3D(Oe,je,q,G,we,x,M,k,Ve,re.data):ne.texSubImage3D(Oe,je,q,G,we,x,M,k,Ve,Je,re):N.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,je,q,G,x,M,Ve,Je,re.data):N.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,je,q,G,re.width,re.height,Ve,re.data):ne.texSubImage2D(ne.TEXTURE_2D,je,q,G,x,M,Ve,Je,re);qe.pixelStorei(ne.UNPACK_ROW_LENGTH,b),qe.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,U),qe.pixelStorei(ne.UNPACK_SKIP_PIXELS,W),qe.pixelStorei(ne.UNPACK_SKIP_ROWS,ie),qe.pixelStorei(ne.UNPACK_SKIP_IMAGES,pe),je===0&&oe.generateMipmaps===!0&&oe.mipmapsAutoUpdate===!0&&ne.generateMipmap(Oe),qe.unbindTexture()},this.initRenderTarget=function(N){V.get(N).__webglFramebuffer===void 0&&Z.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Z.setTextureCube(N,0):N.isData3DTexture?Z.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Z.setTexture2DArray(N,0):Z.setTexture2D(N,0),qe.unbindTexture()},this.resetState=function(){te=0,ee=0,Ie=null,qe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}}class fv extends Bd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Yt;e.deleteAttribute("uv");const t=new wn({side:On}),i=new wn,s=new jd(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Lt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new fi(e,i,6),l=new hn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const c=new Lt(e,Qs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const o=new Lt(e,Qs(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);const d=new Lt(e,Qs(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const h=new Lt(e,Qs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new Lt(e,Qs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const p=new Lt(e,Qs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Qs(n){return new up({color:0,emissive:16777215,emissiveIntensity:n})}function hv(n){let e=n>>>0||2654435769;return function(){e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function er(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function pv(n,e,t){const i=new Float32Array(t*t);for(let a=0;a<i.length;a++)i[a]=n();const s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=l/e*t,o=a/e*t,d=Math.floor(c),h=Math.floor(o),f=r(c-d),p=r(o-h),u=i[h%t*t+d%t],_=i[h%t*t+(d+1)%t],g=i[(h+1)%t*t+d%t],m=i[(h+1)%t*t+(d+1)%t];s[a*e+l]=(u*(1-f)+_*f)*(1-p)+(g*(1-f)+m*f)*p}return s}function Ru(n,e,t=4,i=5){const s=new Float32Array(e*e);let r=.5,a=0;for(let l=0;l<i;l++){const c=pv(n,e,t<<l);for(let o=0;o<s.length;o++)s[o]+=c[o]*r;a+=r,r*=.5}for(let l=0;l<s.length;l++)s[l]/=a;return s}function ja(n,e,t=!0){return n.colorSpace=e?Gn:$i,t&&(n.wrapS=n.wrapT=Kr),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=ji,n.needsUpdate=!0,n}function Ar(n,e,t,{bump:i=2,grime:s=.35}={}){const r=hv(n),a=er(e),l=er(e),c=er(e),o=er(e),d=a.getContext("2d"),h=l.getContext("2d"),f=c.getContext("2d"),p=o.getContext("2d");h.fillStyle="#808080",h.fillRect(0,0,e,e),t(d,h,f,p,e,r);const u=d.getImageData(0,0,e,e),_=h.getImageData(0,0,e,e),g=f.getImageData(0,0,e,e),m=p.getImageData(0,0,e,e),S=Ru(r,e,4,6),P=Ru(r,e,32,3),v=new Float32Array(e*e);for(let I=0;I<e*e;I++){const O=1-s*Math.max(0,S[I]*1.6-.45);u.data[I*4]*=O,u.data[I*4+1]*=O,u.data[I*4+2]*=O*.98,v[I]=_.data[I*4]/255+(P[I]-.5)*.06,g.data[I*4]=Math.max(0,Math.min(255,g.data[I*4]+(S[I]-.5)*90+(P[I]-.5)*40))}d.putImageData(u,0,0);const w=new Uint8ClampedArray(e*e*4),E=new Uint8ClampedArray(e*e*4),y=(I,O)=>v[(O+e)%e*e+(I+e)%e];for(let I=0;I<e;I++)for(let O=0;O<e;O++){const z=(y(O+1,I)-y(O-1,I))*i*e/512*4,Y=(y(O,I+1)-y(O,I-1))*i*e/512*4,F=1/Math.hypot(z,Y,1),K=(I*e+O)*4;w[K]=(-z*F*.5+.5)*255,w[K+1]=(Y*F*.5+.5)*255,w[K+2]=(F*.5+.5)*255,w[K+3]=255,E[K]=255,E[K+1]=g.data[K],E[K+2]=m.data[K],E[K+3]=255}const A=er(e),D=er(e);return A.getContext("2d").putImageData(new ImageData(w,e,e),0,0),D.getContext("2d").putImageData(new ImageData(E,e,e),0,0),{map:ja(new Xo(a),!0),normalMap:ja(new Xo(A),!1),orm:ja(new Xo(D),!1)}}const tn=n=>{const e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function Ns(n,e,t,i,s,r=.2,a=1){n.strokeStyle=s,n.lineCap="round";for(let l=0;l<i;l++){const c=e()*t,o=e()*t,d=e()*Math.PI,h=(.02+e()*r)*t;n.lineWidth=a*(.4+e()),n.globalAlpha=.15+e()*.5,n.beginPath(),n.moveTo(c,o),n.lineTo(c+Math.cos(d)*h,o+Math.sin(d)*h),n.stroke()}n.globalAlpha=1}function $l(n,e,t,i,s){for(let r=0;r<i;r++){const a=e()*t,l=e()*t*.6,c=(.15+e()*.5)*t,o=2+e()*10,d=n.createLinearGradient(0,l,0,l+c);d.addColorStop(0,s),d.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.12+e()*.25,n.fillStyle=d,n.fillRect(a,l,o,c)}n.globalAlpha=1}function mv(n,e,t,i,s,r){n.fillStyle="#8f9690",n.fillRect(0,0,s,s),t.fillStyle=tn(.62),t.fillRect(0,0,s,s),i.fillStyle=tn(.25),i.fillRect(0,0,s,s);const a=s/2;for(let l=0;l<2;l++)for(let c=0;c<2;c++){const o=c*a,d=l*a,h=.88+r()*.2;n.fillStyle=`rgb(${132*h|0},${141*h|0},${136*h|0})`,n.fillRect(o+3,d+3,a-6,a-6);const f=a*.12;e.fillStyle=tn(.56),e.fillRect(o+f,d+f,a-2*f,a-2*f),e.strokeStyle=tn(.36),e.lineWidth=3,e.strokeRect(o+f,d+f,a-2*f,a-2*f),n.strokeStyle="rgba(30,34,36,0.5)",n.lineWidth=2,n.strokeRect(o+f,d+f,a-2*f,a-2*f),e.strokeStyle=tn(.12),e.lineWidth=5,e.strokeRect(o,d,a,a),n.strokeStyle="#1a1d1f",n.lineWidth=4,n.strokeRect(o,d,a,a),t.strokeStyle=tn(.9),t.lineWidth=6,t.strokeRect(o,d,a,a);for(let p=0;p<6;p++)for(const[u,_]of[[o+f*.5+(a-f)*p/6+6,d+f*.5],[o+f*.5+(a-f)*p/6+6,d+a-f*.5],[o+f*.5,d+f*.5+(a-f)*p/6+6],[o+a-f*.5,d+f*.5+(a-f)*p/6+6]])e.fillStyle=tn(.85),e.beginPath(),e.arc(u,_,3.2,0,7),e.fill(),n.fillStyle="rgba(200,205,200,0.5)",n.beginPath(),n.arc(u-.6,_-.6,2.2,0,7),n.fill(),i.fillStyle=tn(.9),i.beginPath(),i.arc(u,_,3.2,0,7),i.fill()}for(let l=0;l<260;l++){const c=r()<.5,o=Math.round(r()*2)*a+(r()-.5)*22,d=r()*s,h=1+r()*5,f=c?o:d,p=c?d:o;n.fillStyle=`rgba(${70+r()*40|0},${72+r()*30|0},${70+r()*30|0},0.9)`,n.beginPath(),n.ellipse(f,p,h,h*(.4+r()),r()*3,0,7),n.fill(),i.fillStyle=tn(1),i.beginPath(),i.arc(f,p,h,0,7),i.fill(),t.fillStyle=tn(.35),t.beginPath(),t.arc(f,p,h,0,7),t.fill()}$l(n,r,s,46,"rgba(40,30,22,0.9)"),$l(t,r,s,30,"rgba(255,255,255,0.8)"),Ns(n,r,s,150,"#cfd3cf",.12,1),Ns(e,r,s,80,"#606060",.12,1.4)}function gv(n,e,t,i,s,r){n.fillStyle="#3a3d40",n.fillRect(0,0,s,s),t.fillStyle=tn(.5),t.fillRect(0,0,s,s),i.fillStyle=tn(.85),i.fillRect(0,0,s,s);const a=s/2;for(let o=0;o<2;o++)for(let d=0;d<2;d++){const h=d*a,f=o*a,p=.8+r()*.35;n.fillStyle=`rgb(${58*p|0},${61*p|0},${64*p|0})`,n.fillRect(h+2,f+2,a-4,a-4);const u=a/14;for(let _=0;_<14;_++)for(let g=0;g<14;g++){const m=h+(_+.5)*u,S=f+(g+.5)*u,P=(_+g)%2?.785:-.785;e.fillStyle=tn(.78),e.beginPath(),e.ellipse(m,S,u*.36,u*.11,P,0,7),e.fill(),n.fillStyle="rgba(120,124,128,0.35)",n.beginPath(),n.ellipse(m-.5,S-.5,u*.34,u*.09,P,0,7),n.fill(),t.fillStyle=tn(.3),t.beginPath(),t.ellipse(m,S,u*.34,u*.1,P,0,7),t.fill()}e.strokeStyle=tn(.1),e.lineWidth=6,e.strokeRect(h,f,a,a),n.strokeStyle="#0c0d0e",n.lineWidth=5,n.strokeRect(h,f,a,a);for(const[_,g]of[[h+14,f+14],[h+a-14,f+14],[h+14,f+a-14],[h+a-14,f+a-14]])e.fillStyle=tn(.25),e.beginPath(),e.arc(_,g,5,0,7),e.fill(),n.fillStyle="#17181a",n.beginPath(),n.arc(_,g,5,0,7),n.fill()}const l=n.createLinearGradient(0,0,s,0);l.addColorStop(.2,"rgba(150,155,160,0)"),l.addColorStop(.5,"rgba(150,155,160,0.16)"),l.addColorStop(.8,"rgba(150,155,160,0)"),n.fillStyle=l,n.fillRect(0,0,s,s);const c=t.createLinearGradient(0,0,s,0);c.addColorStop(.2,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.35)"),c.addColorStop(.8,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(0,0,s,s),Ns(n,r,s,260,"#8d9196",.2,1.2),Ns(t,r,s,200,"#202020",.2,2);for(let o=0;o<26;o++){const d=r()*s,h=r()*s,f=6+r()*34,p=n.createRadialGradient(d,h,0,d,h,f);p.addColorStop(0,"rgba(8,8,10,0.55)"),p.addColorStop(1,"rgba(8,8,10,0)"),n.fillStyle=p,n.fillRect(d-f,h-f,2*f,2*f);const u=t.createRadialGradient(d,h,0,d,h,f);u.addColorStop(0,"rgba(0,0,0,0.6)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(d-f,h-f,2*f,2*f)}}function xv(n,e,t,i,s,r){n.fillStyle="#6c7074",n.fillRect(0,0,s,s),t.fillStyle=tn(.42),t.fillRect(0,0,s,s),i.fillStyle=tn(1),i.fillRect(0,0,s,s);for(let a=0;a<1400;a++){const l=r()*s,c=r()*s,o=20+r()*160,d=90+r()*70|0;n.strokeStyle=`rgba(${d},${d+3},${d+6},0.25)`,n.lineWidth=1,n.beginPath(),n.moveTo(c,l),n.lineTo(c+o,l+(r()-.5)*2),n.stroke()}for(let a=0;a<60;a++){const l=r()*s,c=r()*s,o=8+r()*46,d=n.createRadialGradient(l,c,0,l,c,o);d.addColorStop(0,r()<.5?"rgba(92,52,28,0.5)":"rgba(20,20,24,0.5)"),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l-o,c-o,2*o,2*o);const h=t.createRadialGradient(l,c,0,l,c,o);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(l-o,c-o,2*o,2*o)}Ns(n,r,s,200,"#c2c6ca",.15,1),Ns(e,r,s,120,"#555",.15,1.5)}function vv(n,e,t,i,s,r){n.fillStyle="#e4e4e0",n.fillRect(0,0,s,s),t.fillStyle=tn(.55),t.fillRect(0,0,s,s),i.fillStyle=tn(.1),i.fillRect(0,0,s,s);for(let a=0;a<300;a++){const l=r()*s,c=r()*s,o=.8+r()*r()*r()*9;n.fillStyle=`rgba(${100+r()*50|0},${100+r()*45|0},${104+r()*40|0},0.8)`,n.beginPath(),n.ellipse(l,c,o,o*(.3+r()*.8),r()*3,0,7),n.fill(),i.fillStyle=tn(.5),i.beginPath(),i.arc(l,c,o,0,7),i.fill(),e.fillStyle=tn(.42),e.beginPath(),e.arc(l,c,o,0,7),e.fill(),t.fillStyle=tn(.3),t.beginPath(),t.arc(l,c,o,0,7),t.fill()}$l(n,r,s,30,"rgba(50,38,28,0.8)"),Ns(n,r,s,200,"#70706c",.1,1)}function _v(n,e,t,i,s,r){n.fillStyle="#d8d6d0",n.fillRect(0,0,s,s),t.fillStyle=tn(.92),t.fillRect(0,0,s,s),i.fillStyle=tn(0),i.fillRect(0,0,s,s);for(let a=0;a<s;a+=4)e.fillStyle=tn(.44),e.fillRect(0,a,s,2);for(let a=0;a<s;a+=4)e.fillStyle="rgba(160,160,160,0.5)",e.fillRect(a,0,2,s);for(let a=0;a<40;a++){const l=r()*s,c=6+r()*20,o=e.createLinearGradient(0,l,0,l+c);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.5)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,l,s,c),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,l+c*.6,s,c*.5)}for(let a=0;a<50;a++){const l=r()*s,c=r()*s,o=10+r()*50,d=n.createRadialGradient(l,c,0,l,c,o);d.addColorStop(0,"rgba(40,34,28,0.3)"),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l-o,c-o,2*o,2*o)}}let Co=null;function ff(){return Co||(Co={panel:Ar(11,1024,mv,{bump:2.4}),floor:Ar(23,1024,gv,{bump:3,grime:.45}),metal:Ar(37,512,xv,{bump:1.2}),paint:Ar(41,512,vv,{bump:1.6}),cloth:Ar(53,256,_v,{bump:2.2,grime:.2})},Co)}const Cu={neonViolet:14242287,turquoise:8702925},$o=6,yv={uWake:{value:0},uTime:{value:0},uUzQ:{value:2},uUzOff:{value:0},uAO:{value:.5},uWakeA:{value:new Et(Cu.turquoise)},uWakeB:{value:new Et(Cu.neonViolet)}},bv=`
attribute vec3 aFlat; attribute vec3 aFlatN;
varying vec3 vFlat; varying vec3 vFlatN;
`,Mv=`
varying vec3 vFlat; varying vec3 vFlatN;
uniform vec4 uFrost[${$o}];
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
  for (int i = 0; i < ${$o}; i++) {
    vec3 d = vFlat - uFrost[i].xyz; float r = uFrost[i].w * (1.0 + 0.4 * uWake) * 1.45;
    m0 = max(m0, 1.0 - dot(d, d) / (r * r));
  }
  if (m0 <= 0.0) return;
  float n1 = uzNoise(p * 2.3), n2 = uzNoise(p * 7.1), n3 = uzNoise(p * 23.0);
  float nz = n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
  float m = 0.0;
  for (int i = 0; i < ${$o}; i++) {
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
`,wv=`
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
`,Sv=`
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= uzAO;
reflectedLight.indirectSpecular *= uzAO;
`;function Ev(n){Object.assign(n.uniforms,yv,this.userData.room),n.vertexShader=bv+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlat = aFlat; vFlatN = aFlatN;`),n.fragmentShader=Mv+n.fragmentShader.replace("#include <normal_fragment_maps>",wv).replace("#include <aomap_fragment>",Sv)}function Tv(n,e){return{uFrost:{value:Array.from({length:$o},()=>new an(0,-100,0,.001))},uRoomMin:{value:new ce(...n)},uRoomMax:{value:new ce(...e)}}}function Rr(n,e,{color:t=16777215,rough:i=1,metal:s=1,normal:r=1}={}){const a=ff()[n],l=new wn({map:a.map,normalMap:a.normalMap,roughnessMap:a.orm,metalnessMap:a.orm,color:t,roughness:i,metalness:s,vertexColors:!0});return l.normalScale.set(r,r),l.userData.room=e,l.onBeforeCompile=Ev,l.customProgramCacheKey=()=>"uzor2",l}const aa={wall:["panel",16777215],wallDark:["panel",6120555],ceil:["panel",4014663],floor:["floor",16777215],steel:["metal",16777215],steelDark:["metal",4869458],bronze:["metal",12092746],copper:["metal",13662538],weld:["metal",15133938],orange:["paint",13132830],yellow:["paint",13214247],teal:["paint",3112838],white:["paint",14276559],paper:["paint",6118229],red:["paint",9316898],rubber:["cloth",1776671],cloth:["cloth",7305827],clothBlue:["cloth",3952491],clothWarm:["cloth",10123861]};function Wi(n,e=1,t=null){const i=new gs({color:new Et(n).multiplyScalar(e),map:t,toneMapped:!1});return i.userData.unlit=!0,i.userData.noShadow=!0,i}function Av(n){return{panel:Rr("panel",n),floor:Rr("floor",n,{rough:.85}),metal:Rr("metal",n),paint:Rr("paint",n),cloth:Rr("cloth",n)}}const ii={max:.45,thin:.012,vol:.035,gap:.014,touch:.006,item:.6},Ur=n=>[n.x1-n.x0,n.y1-n.y0,n.z1-n.z0],Rv=n=>{const[e,t,i]=Ur(n);return Math.max(e,t,i)<=ii.max&&t>=ii.thin&&Math.min(e,i)>=ii.thin&&e*t*i<=ii.vol};function Cv(n,{floors:e=[0]}={}){const i=new Map,s=(m,S)=>m+","+S,r=(m,S)=>{if(!(m.x1-m.x0>60||m.z1-m.z0>200))for(let P=Math.floor((m.x0-.01)/.5);P<=Math.floor((m.x1+.01)/.5);P++)for(let v=Math.floor((m.z0-.01)/.5);v<=Math.floor((m.z1+.01)/.5);v++)S(s(P,v))},a=[];n.forEach((m,S)=>{m._n=S,m._small=Rv(m),m.x1-m.x0>60||m.z1-m.z0>200?a.push(m):r(m,P=>(i.get(P)||i.set(P,[]).get(P)).push(m))});const l=m=>{const S=new Set(a);return r(m,P=>{for(const v of i.get(P)||[])S.add(v)}),S.delete(m),S},c=[],o=new Set;for(const m of n){if(!m._small||m.fix||m.loose||m.soft===!1)continue;const S=(m.x0+m.x1)/2,P=(m.y0+m.y1)/2,v=(m.z0+m.z1)/2,w=(m.x1-m.x0)*(m.z1-m.z0);let E=e.some(D=>Math.abs(m.y0-D)<=ii.gap),y=!1,A=!1;for(const D of l(m)){const I=(D.x1-D.x0)*(D.z1-D.z0),O=S>=D.x0-.005&&S<=D.x1+.005&&v>=D.z0-.005&&v<=D.z1+.005;if(O&&!D._small&&P>D.y0&&P<D.y1-.004){y=!0;break}O&&!E&&Math.abs(m.y0-D.y1)<=ii.gap&&(!D._small||I>=w*2.5)&&(E=!0),Math.abs(D.y0-m.y1)<=ii.gap&&I>w*1.5&&D.x0<m.x1&&D.x1>m.x0&&D.z0<m.z1&&D.z1>m.z0&&(A=!0)}y||A||(c.push(m),E&&o.add(m))}const d=new Map(c.map(m=>[m,m])),h=new Map(c.map(m=>[m,{x0:m.x0,x1:m.x1,y0:m.y0,y1:m.y1,z0:m.z0,z1:m.z1}])),f=m=>{for(;d.get(m)!==m;)d.set(m,d.get(d.get(m))),m=d.get(m);return m},p=new Set(c),u=ii.touch;for(const m of c)for(const S of l(m)){if(!p.has(S)||S._n<m._n||m.x0>S.x1+u||S.x0>m.x1+u||m.y0>S.y1+u||S.y0>m.y1+u||m.z0>S.z1+u||S.z0>m.z1+u||m.solo&&S.solo&&o.has(m)&&o.has(S))continue;const P=f(m),v=f(S);if(P===v)continue;const w=h.get(P),E=h.get(v),y={x0:Math.min(w.x0,E.x0),x1:Math.max(w.x1,E.x1),y0:Math.min(w.y0,E.y0),y1:Math.max(w.y1,E.y1),z0:Math.min(w.z0,E.z0),z1:Math.max(w.z1,E.z1)};Math.max(...Ur(y))>ii.item||(d.set(v,P),h.set(P,y))}const _=new Map;for(const m of c){const S=f(m);(_.get(S)||_.set(S,[]).get(S)).push(m)}const g=[];for(const m of _.values()){if(!m.some(E=>o.has(E)))continue;const S=h.get(f(m[0])),P=new Set(m);let v=!1;const w=[];for(const E of m)for(const y of l(E))if(!(P.has(y)||p.has(y)||y.fix||y.loose||Math.max(...Ur(y))>ii.max)&&!(E.x0>y.x1+u||y.x0>E.x1+u||E.y0>y.y1+u||y.y0>E.y1+u||E.z0>y.z1+u||y.z0>E.z1+u)){if(y.soft===!1){v=!0;break}y.y0>=S.y0+.008&&!y._small&&Math.max(Math.max(S.x1,y.x1)-Math.min(S.x0,y.x0),Math.max(S.z1,y.z1)-Math.min(S.z0,y.z0))<=ii.item&&(P.add(y),w.push(y))}if(!v){for(const E of w)S.x0=Math.min(S.x0,E.x0),S.x1=Math.max(S.x1,E.x1),S.y1=Math.max(S.y1,E.y1),S.z0=Math.min(S.z0,E.z0),S.z1=Math.max(S.z1,E.z1);g.push({parts:[...m,...w].map(E=>E._n),box:S})}}for(let m=g.length-1;m>=0;m--){const S=g[m].box;if(Math.max(...Ur(S))>.07)continue;const P=(S.x0+S.x1)/2,v=(S.z0+S.z1)/2,w=g.find(E=>E!==g[m]&&Math.max(...Ur(E.box))>.07&&P>E.box.x0&&P<E.box.x1&&v>E.box.z0&&v<E.box.z1&&S.y0>=E.box.y0+.015&&S.y0<=E.box.y1+ii.gap+.01);w&&(w.parts.push(...g[m].parts),w.box.y1=Math.max(w.box.y1,S.y1),g.splice(m,1))}return g.sort((m,S)=>m.parts[0]-S.parts[0]),g}function Pv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,c=new fn;c.morphTargetsRelative=l;let o=0;for(let d=0;d<n.length;++d){const h=n[d];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,u,d),o+=u}}if(t){let d=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let u=0;u<p.count;++u)h.push(p.getX(u)+d);d+=n[f].attributes.position.count}c.setIndex(h)}for(const d in r){const h=Pu(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in a){const h=a[d][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<h;++f){const p=[];for(let _=0;_<a[d].length;++_)p.push(a[d][_][f]);const u=Pu(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(u)}}}return c}function Pu(n){let e,t,i,s=-1,r=0;for(let o=0;o<n.length;++o){const d=n[o];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),l=new Tn(a,t,i);let c=0;for(let o=0;o<n.length;++o){const d=n[o];if(d.isInterleavedBufferAttribute){const h=c/t;for(let f=0,p=d.count;f<p;f++)for(let u=0;u<t;u++){const _=d.getComponent(f,u);l.setComponent(f+h,u,_)}}else a.set(d.array,c);c+=d.count*t}return s!==void 0&&(l.gpuType=s),l}const Cr=new ce;function ti(n,e,t,i,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Cr.copy(e),Cr[i]=0,Cr.normalize();const o=.5*a/(a+l),d=1-Cr.angleTo(n)/c;return Math.sign(Cr[t])===1?d*o:l/(a+l)+o+o*(1-d)}class bc extends Yt{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new ce,o=new ce,d=new ce(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,u=h.length/6,_=new ce,g=.5/a;for(let m=0,S=0;m<h.length;m+=3,S+=2)switch(c.fromArray(h,m),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[m+0]=d.x*Math.sign(c.x)+o.x*r,h[m+1]=d.y*Math.sign(c.y)+o.y*r,h[m+2]=d.z*Math.sign(c.z)+o.z*r,f[m+0]=o.x,f[m+1]=o.y,f[m+2]=o.z,Math.floor(m/u)){case 0:_.set(1,0,0),p[S+0]=ti(_,o,"z","y",r,i),p[S+1]=1-ti(_,o,"y","z",r,t);break;case 1:_.set(-1,0,0),p[S+0]=1-ti(_,o,"z","y",r,i),p[S+1]=1-ti(_,o,"y","z",r,t);break;case 2:_.set(0,1,0),p[S+0]=1-ti(_,o,"x","z",r,e),p[S+1]=ti(_,o,"z","x",r,i);break;case 3:_.set(0,-1,0),p[S+0]=1-ti(_,o,"x","z",r,e),p[S+1]=1-ti(_,o,"z","x",r,i);break;case 4:_.set(0,0,1),p[S+0]=1-ti(_,o,"x","y",r,e),p[S+1]=1-ti(_,o,"y","x",r,t);break;case 5:_.set(0,0,-1),p[S+0]=ti(_,o,"x","y",r,e),p[S+1]=1-ti(_,o,"y","x",r,t);break}}static fromJSON(e){return new bc(e.width,e.height,e.depth,e.segments,e.radius)}}const Xr=42,Po=new Et,Lv=new ce(1,0,0);function hf(n){const e=n.z/Xr,t=Xr-n.y;return n.set(n.x,Xr-t*Math.cos(e),t*Math.sin(e))}function Ps(n,e=new bn){return e.setFromAxisAngle(Lv,-n/Xr)}function Zn(n,e,t,i=new ce){return hf(i.set(n,e,t))}function Iv(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new ce;for(let a=0;a<e.count;a++){const l=e.getX(a),c=e.getY(a),o=e.getZ(a);i[a*3]=l,i[a*3+1]=c,i[a*3+2]=o;const d=t.getX(a),h=t.getY(a),f=t.getZ(a);s[a*3]=d,s[a*3+1]=h,s[a*3+2]=f,hf(r.set(l,c,o)),e.setXYZ(a,r.x,r.y,r.z);const p=o/Xr,u=Math.cos(p),_=Math.sin(p);t.setXYZ(a,d,h*u+f*_,-h*_+f*u)}return n.setAttribute("aFlat",new Tn(i,3)),n.setAttribute("aFlatN",new Tn(s,3)),n.computeBoundingSphere(),n.computeBoundingBox(),n}new Wt;const Dv=new In,zv=new ce,kv=new ce(1,1,1),Lu=[],Nv={floors:[0]};function Uv(n,e){const t=[],i=(d,h,f,p,u,_)=>{h-d>1e-4&&p-f>1e-4&&_-u>1e-4&&t.push({x0:d,x1:h,y0:f,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}class si{constructor({record:e=!1}={}){this.bins=new Map,this.record=e,this.fix="",this.solo=!1,this.parts=[]}fixed(e,t){const i=this.fix;this.fix=e||"закреплено";try{t()}finally{this.fix=i}return this}note(e,t){if(!this.record)return;t.computeBoundingBox();const i=t.boundingBox,s=aa[e],r={mat:e,fix:this.fix,solo:this.solo,soft:!!s,at:si.trace?si.trace():"",x0:i.min.x,x1:i.max.x,y0:i.min.y,y1:i.max.y,z0:i.min.z,z1:i.max.z};this.parts.push({p:r,g:t,bin:s?s[0]:e})}takeLoose(){const e=this.parts,t=Cv(e.map(s=>s.p),{floors:Nv.floors}),i=new Set;for(const s of t){const r=s.box,a=(r.x0+r.x1)/2,l=(r.y0+r.y1)/2,c=(r.z0+r.z1)/2,o="lz"+Lu.length,d=s.parts.map(h=>{const f=e[h];return i.add(f.g),f.p.loose=o,f.g.translate(-a,-l,-c),{mat:f.p.mat,faktura:f.bin,g:f.g}});Lu.push({id:o,x:a,y:l,z:c,h:[Math.max(.02,(r.x1-r.x0)/2),Math.max(.012,(r.y1-r.y0)/2),Math.max(.02,(r.z1-r.z0)/2)],vol:(r.x1-r.x0)*(r.y1-r.y0)*(r.z1-r.z0),geos:d})}if(i.size)for(const[s,r]of[...this.bins]){const a=r.filter(l=>!i.has(l));a.length?this.bins.set(s,a):this.bins.delete(s)}this.parts=[]}add(e,t,i){let s=t.index?t.toNonIndexed():t.clone();for(const a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);s.attributes.uv||s.setAttribute("uv",new Tn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),this.note(e,s);const r=aa[e];if(r){Po.set(r[1]);const a=s.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=Po.r,l[c*3+1]=Po.g,l[c*3+2]=Po.b;s.setAttribute("color",new Tn(l,3)),e=r[0]}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s),this}addColored(e,t){const i=t.index?t.toNonIndexed():t.clone();for(const s of Object.keys(i.attributes))["position","normal","uv","color"].includes(s)||i.deleteAttribute(s);if(i.attributes.uv||i.setAttribute("uv",new Tn(new Float32Array(i.attributes.position.count*2),2)),!i.attributes.color){const s=i.attributes.position.count,r=new Float32Array(s*3).fill(1);i.setAttribute("color",new Tn(r,3))}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(i),this}mtx(e,t,i,s=0,r=0,a=0,l=1,c=1,o=1){return new Wt().compose(zv.set(e,t,i),new bn().setFromEuler(Dv.set(s,r,a,"YXZ")),kv.set(l,c,o)).clone()}box(e,t,i,s,r,a,l,{rx:c=0,ry:o=0,rz:d=0,tile:h=2,uo:f=0,vo:p=0,bevel:u}={}){const _=c||o||d;if(si.holes&&si.holes.length&&!_&&!this.noHoles){const D={x0:t-r/2,x1:t+r/2,y0:i-a/2,y1:i+a/2,z0:s-l/2,z1:s+l/2},I=si.holes.filter(O=>O.x0<D.x1&&O.x1>D.x0&&O.y0<D.y1&&O.y1>D.y0&&O.z0<D.z1&&O.z1>D.z0);if(I.length){let O=[D];for(const z of I)O=O.flatMap(Y=>Uv(Y,z));this.noHoles=!0;try{for(const z of O)this.box(e,(z.x0+z.x1)/2,(z.y0+z.y1)/2,(z.z0+z.z1)/2,z.x1-z.x0,z.y1-z.y0,z.z1-z.z0,{tile:h,uo:f,vo:p,bevel:0})}finally{this.noHoles=!1}return this}}const g=_?1:Math.max(1,Math.ceil(l/.8)),m=_&&Math.abs(Math.abs(o)-Math.PI/2)<.01?Math.max(1,Math.ceil(r/.8)):1,S=Math.min(r,a,l),P=Math.max(r,a,l);u===void 0&&(u=S>=.1&&P<=2.2&&g<=3?Math.min(.022,S*.14):0);const v=u?new bc(r,a,l,1,u):new Yt(r,a,l,m,1,g),w=v.index?v.toNonIndexed():v,E=w.attributes.position,y=w.attributes.normal,A=w.attributes.uv;for(let D=0;D<E.count;D++){const I=E.getX(D)+(_?0:t),O=E.getY(D)+(_?0:i),z=E.getZ(D)+(_?0:s),Y=Math.abs(y.getX(D)),F=Math.abs(y.getY(D));Y>.5?A.setXY(D,z/h+f,O/h+p):F>.5?A.setXY(D,I/h+f,z/h+p):A.setXY(D,I/h+f,O/h+p)}return this.add(e,w,this.mtx(t,i,s,c,o,d))}slab(e,t,i,s,r,a,l,c){return this.box(e,(t+r)/2,(i+a)/2,(s+l)/2,Math.abs(r-t),Math.abs(a-i),Math.abs(l-s),c)}pipe(e,t,i,s,{seg:r=12,cap:a=!1}={}){const l=new ce(...t),c=new ce(...i),o=l.distanceTo(c),d=new Ci(s,s,o,r,Math.max(1,Math.ceil(o/.8)),!a),h=d.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,h.getX(p)*Math.max(1,Math.round(s*12)),h.getY(p)*o/2);const f=new bn().setFromUnitVectors(new ce(0,1,0),c.clone().sub(l).normalize());return this.add(e,d,new Wt().compose(l.clone().add(c).multiplyScalar(.5),f,new ce(1,1,1)))}cable(e,t,i=.025,{seg:s=6,tension:r=.5}={}){const a=new $d(t.map(c=>new ce(...c)),!1,"catmullrom",r),l=Math.max(8,Math.ceil(a.getLength()/.12));return this.add(e,new vc(a,l,i,s,!1))}wall(e,t,i,s,r,a,l,c,o=[],d){const h=o.slice().sort((_,g)=>_.a0-g.a0),f=(_,g,m,S)=>{g-_<1e-4||S-m<1e-4||(t==="x"?this.slab(e,i-c/2,m,_,i+c/2,S,g,d):this.slab(e,_,m,i-c/2,g,S,i+c/2,d))},p=.003;let u=s;for(const _ of h)f(u,_.a0-p,a,l),f(_.a0-p,_.a1+p,a,_.y0-p),f(_.a0-p,_.a1+p,_.y1+p,l),u=_.a1+p;return f(u,r,a,l),this}build(e,{shadows:t=!0}={}){this.record&&this.takeLoose();const i=new or;for(const[s,r]of this.bins){const a=e[s];if(!a)throw new Error("нет материала "+s);const l=Iv(Pv(r,!1));for(const o of r)o.dispose();const c=new Lt(l,a);c.name=s,c.castShadow=t&&!a.transparent&&!a.userData.noShadow,c.receiveShadow=!a.userData.unlit,i.add(c)}return this.bins.clear(),i}}class Fv{constructor(e,{spots:t=3,points:i=3}={}){this.defs=[],this.spots=[],this.points=[],this.slotDef=[],this.dirty=[],this.rr=0,this.shadowsPerFrame=3,this.forceShadows=!1;for(let s=0;s<t;s++){const r=new mp(16777215,0,30,.6,.5,1.6);r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.0015,r.shadow.normalBias=.03,r.shadow.camera.near=.2,r.shadow.autoUpdate=!1,e.add(r,r.target),this.spots.push(r),this.slotDef.push(null),this.dirty.push(!0)}for(let s=0;s<i;s++){const r=new jd(16777215,0,12,1.8);e.add(r),this.points.push(r)}this.nSpots=t,this.nPoints=i}setTier({spots:e,shadowSpots:t,shadowSize:i,points:s,shadowsPerFrame:r}){this.nSpots=Math.min(e,this.spots.length),this.nPoints=Math.min(s,this.points.length),this.shadowsPerFrame=r,this.spots.forEach((a,l)=>{a.visible=l<this.nSpots,a.castShadow=l<t,a.shadow.mapSize.x!==i&&(a.shadow.mapSize.set(i,i),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),this.dirty[l]=!0}),this.points.forEach((a,l)=>{a.visible=l<this.nPoints})}add(e){return e.world=Zn(...e.pos),e.to&&(e.worldTo=Zn(...e.to)),e.reach=e.reach||26,e.col=new Et(e.color),this.defs.push(e),e}touch(e,t){this.spots.forEach((i,s)=>{const r=this.slotDef[s];r&&Math.hypot(r.pos[0]-e,r.pos[2]-t)<(r.dist||14)+1&&(this.dirty[s]=!0)})}update(e,t,i,s=0,r=null){const a=(o,d,h)=>{const f=[];for(const p of this.defs){if(p.kind!==o||p.off)continue;const u=Math.hypot(p.pos[0]-e,p.pos[2]-t),_=1-Math.min(1,Math.max(0,(u-(p.reach-5))/5));_>0&&f.push([_*(p.prio||1),_,p])}f.sort((p,u)=>u[0]-p[0]);for(let p=0;p<d.length;p++){const u=d[p],_=p<h?f[p]:null;if(!_){u.intensity=0,o==="spot"&&(this.slotDef[p]=null);continue}const g=_[2],m=g.wakeKeep??.16;u.color.copy(g.col),s>0&&r&&u.color.lerp(r,s*.75),u.intensity=g.power*_[1]*(g.flicker?g.flicker(i):1)*(1-s*(1-m)),u.position.copy(g.world),u.distance=g.dist||14,u.decay=g.decay??(o==="spot"?1.6:1.8),o==="spot"&&(u.target.position.copy(g.worldTo),u.target.updateMatrixWorld(),u.angle=g.angle||.6,u.penumbra=g.penumbra??.6,u.shadow.camera.far=u.distance,u.shadow.camera.near=g.near||.2,this.slotDef[p]!==g&&(this.slotDef[p]=g,this.dirty[p]=!0))}};a("spot",this.spots,this.nSpots),a("point",this.points,this.nPoints);let l=this.forceShadows?99:this.shadowsPerFrame,c=0;for(let o=0;o<this.spots.length&&l>0;o++){const d=(this.rr+o)%this.spots.length,h=this.spots[d];!h.castShadow||!h.visible||(this.forceShadows||this.dirty[d]&&h.intensity>0)&&(h.shadow.needsUpdate=!0,this.dirty[d]=!1,l--,c++,this.rr=d+1)}return c}}let Tt=null;function pf(n){Tt=n}function tr(n,e,t,i=1e9){let s=null,r=i,a=0,l=0;for(const o of t){let d=0,h=r,f=-1,p=0,u=!1;for(let _=0;_<3&&!u;_++){const g=_===0?o.x0:_===1?o.y0:o.z0,m=_===0?o.x1:_===1?o.y1:o.z1,S=n[_],P=e[_];if(Math.abs(P)<1e-9){(S<g||S>m)&&(u=!0);continue}let v=(g-S)/P,w=(m-S)/P,E=-1;if(v>w){const y=v;v=w,w=y,E=1}v>d&&(d=v,f=_,p=E),w<h&&(h=w),d>h&&(u=!0)}!u&&f>=0&&d>1e-4&&d<r&&(r=d,s=o,a=f,l=p)}if(!s)return null;const c=[0,0,0];return c[a]=l,{box:s,t:r,n:c}}const Ov=(n,e,t)=>n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1;function Bv(n,e,t,i,s){let r=0,a=1;const l=t-n,c=i-e;for(const[o,d]of[[-l,n-s.x0],[l,s.x1-n],[-c,e-s.z0],[c,s.z1-e]]){if(Math.abs(o)<1e-12){if(d<0)return!1;continue}const h=d/o;if(o<0){if(h>a)return!1;h>r&&(r=h)}else{if(h<r)return!1;h<a&&(a=h)}}return r<a}function la(n,e,t,i,s,r,a,l=Tt.PH){if(l.legacyPush){for(const p of i)for(const u of p){if(!a(u))continue;const _=Math.max(u.x0,Math.min(n.x,u.x1)),g=Math.max(u.z0,Math.min(n.z,u.z1)),m=n.x-_,S=n.z-g,P=Math.hypot(m,S);if(P<r&&P>1e-6)n.x=_+m/P*r,n.z=g+S/P*r;else if(P<=1e-6){const v=[[u.x0-r-n.x,0],[u.x1+r-n.x,0],[0,u.z0-r-n.z],[0,u.z1+r-n.z]].sort((w,E)=>Math.abs(w[0]+w[1])-Math.abs(E[0]+E[1]))[0];n.x+=v[0],n.z+=v[1]}}return!1}const c=(p,u)=>{for(const _ of i)for(const g of _)if(a(g)&&Ov(p,u,g))return g;return null},o=c(e,t);if(!o)for(const p of i)for(const u of p)a(u)&&Bv(e,t,n.x,n.z,u)&&(n.x=e,n.z=t);for(let p=0;p<2;p++){for(const u of s){if(!a(u))continue;const _=n.x-u.x,g=n.z-u.z,m=Math.hypot(_,g),S=u.r+r;m<S&&m>1e-6&&(n.x=u.x+_/m*S,n.z=u.z+g/m*S)}for(const u of i)for(const _ of u){if(!a(_))continue;const g=Math.max(_.x0,Math.min(n.x,_.x1)),m=Math.max(_.z0,Math.min(n.z,_.z1)),S=n.x-g,P=n.z-m,v=Math.hypot(S,P);v<r&&v>1e-6&&(n.x=g+S/v*r,n.z=m+P/v*r)}}const d=c(n.x,n.z);if(!d)return!1;if(!o)return n.x=e,n.z=t,!0;const h=.01,f=[[d.x0-r-h,n.z],[d.x1+r+h,n.z],[n.x,d.z0-r-h],[n.x,d.z1+r+h]].filter(p=>!c(p[0],p[1])&&(l.exitAnywhere||Tt.placeAt(p[0],p[1],.02,n.y||0))).sort((p,u)=>Math.hypot(p[0]-n.x,p[1]-n.z)-Math.hypot(u[0]-n.x,u[1]-n.z));return f.length?(n.x=f[0][0],n.z=f[0][1]):(n.x=e,n.z=t),!0}function Iu(n,e,t,i=.3,s=.6,r=n.x,a=n.z){return la(n,r,a,[e.boxes],e.circles,t,l=>l.y1>i&&l.y0<s)}const Du=n=>({x0:n.x-n.hx,x1:n.x+n.hx,z0:n.z-n.hz,z1:n.z+n.hz,y0:n.y-n.hy,y1:n.y+n.hy,body:n});function mf(n,e,t,i,s=[],r=Tt.playerR*.75){let a=0;const l=c=>{c.y1>a&&c.y1<=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y1)};for(const c of i.boxes)c.y1<50&&l(c);for(const c of s)l(c);return a}function Lo(n,e,t,i,s=[],r=Tt.playerR*.9){let a=99;const l=c=>{c.y0<a&&c.y0>=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y0)};for(const c of i.boxes)c.y0>0&&l(c);for(const c of s)l(c);return a}function Hv(n=Tt.spawn.x,e=Tt.spawn.z){return{x:n,z:e,y:0,vy:0,ground:!0,crouch:!1,crawl:!1,h:Tt.PH.stand,eye:Tt.PH.eye,landed:0,yaw:Tt.spawn.yaw,pitch:Tt.spawn.pitch,input:{forward:0,strafe:0,jump:!1,crouch:!1},speed:Tt.speed}}function Gv(n,e,t,i=[],s=[]){const r=Math.max(-1,Math.min(1,n.input.forward)),a=Math.max(-1,Math.min(1,n.input.strafe)),l=Math.sin(n.yaw),c=Math.cos(n.yaw);n.crawl&&!n.input.crawl&&Lo(n.x,n.z,n.y+Tt.PH.crawl-.05,e,i,Tt.playerR+.06)>=n.y+Tt.PH.crouch&&(n.crawl=!1),n.input.crawl&&n.ground&&!n.noCrawl&&(n.crawl=!0),n.input.crouch||n.crawl?n.crouch=!0:n.crouch&&Lo(n.x,n.z,n.y+Tt.PH.crouch-.05,e,i)>=n.y+Tt.PH.stand&&(n.crouch=!1),n.h=n.crawl?Tt.PH.crawl:n.crouch?Tt.PH.crouch:Tt.PH.stand,n.eye+=((n.crawl?Tt.PH.eyeCrawl:n.crouch?Tt.PH.eyeCrouch:Tt.PH.eye)-n.eye)*Math.min(1,t*12);const o=n.crawl?Math.min(n.speed,Tt.PH.crawlSpeed):n.speed*(n.crouch?Tt.PH.crouchSpeed:1),d=n.ground||Tt.PH.legacyPush?Tt.PH.step:Tt.PH.ledge,h=n.y+d;let f=n.y+n.h;const p=w=>w.y1>h&&w.y0<f,u=Math.max(1,Math.ceil(o*t/.15)),_=n.y;for(let w=0;w<u;w++){const E=n.x,y=n.z;if(n.x+=(-l*r+c*a)*o*t/u,n.z+=(-c*r-l*a)*o*t/u,la(n,E,y,[e.boxes,i],e.circles,Tt.playerR,p),n.crouch&&!n.crawl&&n.ground&&!n.noCrawl&&(r||a)){const A=o*t/u;if(Math.hypot(n.x-E,n.z-y)<A*.6){const I=n.x,O=n.z;f=n.y+Tt.PH.crawl,n.x=E+(-l*r+c*a)*A,n.z=y+(-c*r-l*a)*A,la(n,E,y,[e.boxes,i],e.circles,Tt.playerR,p),Math.hypot(n.x-E,n.z-y)>A*.9?(n.crawl=!0,n.h=Tt.PH.crawl):(f=n.y+n.h,n.x=I,n.z=O)}}}{const w=Tt.boundsAt(n.x);n.x=Math.max(w.x0+Tt.playerR,Math.min(w.x1-Tt.playerR,n.x)),n.z=Math.max(w.z0+Tt.playerR,Math.min(w.z1-Tt.playerR,n.z))}const g=n.g||Tt.PH.g,m=n.jumpH||Tt.PH.jumpH;n.landed=0,n.input.jump&&n.ground&&Lo(n.x,n.z,n.y+n.h-.05,e,i)>n.y+n.h+.15&&(n.vy=Math.sqrt(2*g*m),n.ground=!1,n.jumped=!0),n.input.jump=!1,n.vy-=g*t;let S=n.y+n.vy*t;const P=mf(n.x,n.z,n.y+(Tt.PH.legacyPush&&!n.ground?.02:d),e,i.concat(s));S<=P?(!n.ground&&n.vy<-1.5&&(n.landed=Math.min(1,-n.vy/6)),S=P,n.vy=0,n.ground=!0):S>P+.02&&(n.ground=!1);const v=Math.min(Lo(n.x,n.z,n.y+n.h-.05,e,i),Tt.roomHeight(n.x,n.z,_));S+n.h>v&&(S=v-n.h,n.vy>0&&(n.vy=0)),n.y=Math.max(0,S)}function Vv(n,e,t,i=[]){n.vy-=Tt.PH.gBody*t;let s=0;const r=Math.max(n.hx,n.hz),a=n.x,l=n.z;n.x+=n.vx*t,n.z+=n.vz*t;const c={x:n.x,z:n.z,y:n.y};Iu(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l);let o=null,d=!1;for(const _ of i){if(_.y1<=n.y-n.hy+.05||_.y0>=n.y+n.hy)continue;const g=Math.min(c.x+n.hx-_.x0,_.x1-(c.x-n.hx)),m=Math.min(c.z+n.hz-_.z0,_.z1-(c.z-n.hz));g>0&&m>0&&(o=_,d=g<m,g<m?c.x+=c.x<(_.x0+_.x1)/2?-g:g:c.z+=c.z<(_.z0+_.z1)/2?-m:m)}let h=0;if(o){const _=c.x,g=c.z;Iu(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l),Math.hypot(c.x-_,c.z-g)>.01&&(h=d?c.z<(o.z0+o.z1)/2?-1:1:c.x<(o.x0+o.x1)/2?-1:1)}Math.abs(c.x-n.x)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vx)/8)),n.vx*=-.25),Math.abs(c.z-n.z)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vz)/8)),n.vz*=-.25),h&&(s=0,d?n.vz=h*Tt.PH.squeeze:n.vx=h*Tt.PH.squeeze);{const _=Tt.boundsAt(c.x);n.x=Math.max(_.x0+r,Math.min(_.x1-r,c.x)),n.z=Math.max(_.z0+r,Math.min(_.z1-r,c.z))}const f=n.y-n.hy,p=n.y+n.vy*t,u=mf(n.x,n.z,f+.03,e,i,r*.7);if(p-n.hy<=u){n.vy<-1.2&&(s=Math.max(s,Math.min(1,-n.vy/7))),n.y=u+n.hy,n.vy=n.vy<-2.5?-n.vy*.2:0;const _=Math.pow(.004,t);n.vx*=_,n.vz*=_,Math.abs(n.vx)+Math.abs(n.vz)<.05&&n.vy===0&&(n.vx=n.vz=0,n.rest=!0)}else n.y=p;return s}const Wv=new Qd(-1,1,1,-1,0,1);class Xv extends fn{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}}const qv=new Xv;class $v{constructor(e){this._mesh=new Lt(qv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Yv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Kv=`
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
  }`,Jv=`
  uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
  vec3 tap(vec2 o) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb, vec3(0.0)), vec3(48.0)); }
  void main() {
    vec3 c = (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(0.95, 1.7, l), 1.0);
  }`,Zv=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`;function jv(n,e,t,i){const s={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new ce(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0}},r=S=>new $v(new vs({...S,vertexShader:Yv,depthTest:!1,depthWrite:!1})),a=r({uniforms:s,fragmentShader:Kv}),l={tDiffuse:{value:null},uTexel:{value:new dt}},c={tDiffuse:{value:null},uDir:{value:new dt}},o=r({uniforms:l,fragmentShader:Jv}),d=r({uniforms:c,fragmentShader:Zv}),h=new dt;let f=null,p=null,u=[];const _=new Et(0);function g(){f&&f.dispose();for(const v of u)v.a.dispose(),v.b.dispose();u=[],n.getDrawingBufferSize(h);const S=p.hdr&&!p.ldr?Mi:Vn;f=new Xn(h.x,h.y,{type:S,samples:p.msaa});const P=p.bloomFrom||2;if(l.uTexel.value.set(P>1?1/h.x:0,P>1?1/h.y:0),p.bloom)for(let v=0;v<3;v++){const w=Math.max(8,h.x>>v+P),E=Math.max(8,h.y>>v+P),y={type:S,depthBuffer:!1};u.push({a:new Xn(w,E,y),b:new Xn(w,E,y),w,h:E})}}function m(S,P){c.tDiffuse.value=S.texture,c.uDir.value.set(1/P.w,0),n.setRenderTarget(P.b),d.render(n),c.tDiffuse.value=P.b.texture,c.uDir.value.set(0,1/P.h),n.setRenderTarget(P.a),d.render(n)}return{uniforms:s,configure(S){p={...S},g()},resize(){p&&g()},render(){n.setRenderTarget(f),n.setClearColor(_,1),n.clear(),p.prepass,n.render(e,t),s.tDiffuse.value=f.texture,u.length?(l.tDiffuse.value=f.texture,n.setRenderTarget(u[0].a),o.render(n),m(u[0].a,u[0]),m(u[0].a,u[1]),m(u[1].a,u[2]),s.tB0.value=u[0].a.texture,s.tB1.value=u[1].a.texture,s.tB2.value=u[2].a.texture,s.uBloom.value=.75):(s.tB0.value=s.tB1.value=s.tB2.value=f.texture,s.uBloom.value=0),n.setRenderTarget(null),a.render(n)}}}const Qv={high:{msaa:2,bloom:!0,hdr:!0,spots:3,shadowSpots:3,shadowSize:1024,points:3,shadowsPerFrame:3,mirror:1,mirrorWorld:!0,prepass:!0,env:!0,uzor:2,sunSteps:24,particles:1,shafts:!0},medium:{msaa:0,bloom:!0,hdr:!0,spots:3,shadowSpots:2,shadowSize:512,points:3,shadowsPerFrame:1,mirror:.5,mirrorWorld:!0,prepass:!0,env:!0,uzor:1,sunSteps:12,particles:.5,shafts:!0},lite:{msaa:0,bloom:!1,hdr:!0,spots:3,shadowSpots:0,shadowSize:512,points:3,shadowsPerFrame:0,mirror:0,mirrorWorld:!0,prepass:!1,habMirror:.5,env:!0,uzor:0,sunSteps:0,particles:.25,shafts:!0}},e1={KeyE:"e",KeyF:"f",Space:"jump",KeyQ:"throw",KeyV:"kick"};function t1(n){return{fwd:(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),strafe:(n("KeyD")?1:0)-(n("KeyA")?1:0),run:n("ShiftLeft")||n("ShiftRight"),wheel:(n("KeyD")?1:0)-(n("KeyA")?1:0),eHeld:n("KeyE"),crouch:n("KeyC")}}const n1={e:"interact",f:"mode",jump:"jump",throw:"throw",kick:"kick"},zu={interact:"e",mode:"f",jump:"jump",throw:"throw",kick:"kick"};function i1({coarse:n=!1,mut:e=[]}={}){const t=new Set,i=new Set(e),s={x:0,y:0,sprint:!1,lookX:0,lookY:0,cutter:!1,crouch:!1,crawl:!1,interactHold:!1,throwHold:!1,tool:""},r=new Set;let a=n?"touch":"kbm";const l=[];return{keys:t,touch:s,get device(){return a},setDevice(o){if(!(o!=="touch"&&o!=="kbm")&&!(i.has("nodevswitch")&&a!==o&&l.length)&&o!==a){a=o;for(const d of l)try{d(o)}catch{}}},onDevice(o){l.push(o)},keyDown(o){t.add(o);const d=e1[o];d&&r.add(n1[d])},keyUp(o){t.delete(o)},press(o){r.add(o)},drop(){r.clear(),s.lookX=s.lookY=0},stick(o,d,h=!1){s.x=o,s.y=d,s.sprint=!!h},look(o,d){s.lookX+=o,s.lookY+=d},hold(o,d){o in s&&o!=="tool"&&(s[o]=!!d)},want(o){(o==="cut"||o==="grip")&&(s.tool=o)},reset(){i.has("noreset")||(t.clear(),r.clear(),s.x=s.y=0,s.sprint=!1,s.lookX=s.lookY=0,s.cutter=!1,s.interactHold=!1,s.throwHold=!1,s.tool="")},frame(o,d){const h=p=>t.has(p),f=t1(h);o.fwd=f.fwd,o.strafe=f.strafe,o.run=f.run,o.wheel=f.wheel,o.eHeld=f.eHeld,o.crouch=f.crouch,o.tool="",o.crawl=!1,o.touch=a==="touch",(s.x||s.y)&&(o.fwd=s.y,o.strafe=s.x,o.run=s.sprint,o.wheel=Math.abs(s.x)>.3?Math.sign(s.x):0),(s.lookX||s.lookY)&&(d(s.lookX,s.lookY),s.lookX=s.lookY=0),s.crouch&&(o.crouch=!0),s.crawl&&(o.crawl=!0,o.crouch=!0),s.interactHold&&(o.eHeld=!0),o.throwHeld=h("KeyQ")||!!o.rmb||s.throwHold,s.tool&&(o.tool=s.tool,s.tool=""),s.cutter?(o.fire=!0,o.tool="cut",o.touchFire=!0):o.touchFire&&(o.fire=!1,o.touchFire=!1);for(const p of r)p==="grab"?(o.tool="grip",o.press.add("fire")):zu[p]&&o.press.add(zu[p]);return r.clear(),o}}}function s1(n,e,t,i){const s=()=>{t.reset()};n.addEventListener("blur",()=>t.reset()),n.addEventListener("pagehide",s),e.addEventListener("visibilitychange",()=>{e.hidden&&s()})}const ku={dist:.9,drop:.26},Di={tap:.15,full:.65,kMax:1.3,v0:11.5,vMass:5,up:1.6};function r1(n){const e=Math.max(0,Math.min(1,(n-Di.tap)/(Di.full-Di.tap)));return 1+(Di.kMax-1)*e}const o1=(n,e=1)=>(Di.v0-Di.vMass*n)*e;function a1(n,e,t=1){const i=o1(e,t);return[n[0]*i,n[1]*i+Di.up,n[2]*i]}function l1({mut:n=[]}={}){const e=new Set(n),t={lastFire:!1,gripFire:!1,gripAt:-1,q:-1,charge:0};return{s:t,sense(i){return i.fireNew=i.fire&&!t.lastFire||i.press.has("fire"),t.lastFire=i.fire,i.fireNew},modes(i,s,r=!0){const a=[];let l=s;return i.press.has("f")&&r&&(l=l==="grip"?"cut":"grip",a.push(l)),i.tool&&r&&l!==i.tool&&!e.has("notouchtool")&&(l=i.tool,a.push(l)),a},grip(i,{able:s=!0,holding:r=!1,t:a=0}={}){const l=s&&i.fireNew,c=!i.fire&&t.gripFire;return t.gripFire=i.fire,l?r?(t.gripAt=-1,"drop"):"take":c&&r&&t.gripAt>=0&&(a-t.gripAt>=.3||e.has("holdgrip"))?"drop":""},took(i){t.gripAt=i,t.q=-1,t.charge=0},throw(i,{holding:s=!1,t:r=0}={}){if(!s)return t.q=-1,t.charge=0,0;if(i.press.has("throw")&&t.q<0&&(t.q=r),t.q<0)return t.charge=0,0;if(i.throwHeld&&!e.has("nocharge"))return t.charge=Math.max(0,Math.min(1,(r-t.q-Di.tap)/(Di.full-Di.tap))),0;const a=e.has("nocharge")?1:r1(r-t.q);return t.q=-1,t.charge=0,a},cutting:(i,s)=>s==="cut"&&!!i.fire,use:i=>!!i.eHeld}}const Qa={body:.42,eye:.3,speed:1.15},to={hab_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[3,16],y:[2.5,4],z:[3,16]}},shaft_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[2,4],y:[6,12],z:[2,4]}},hold_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[6,12],y:[5,8],z:[4,10]}}},c1=Object.keys(to),ca=["W","E","S","N"],As={W:"+x",E:"-x",S:"+z",N:"-z"},Yo=n=>n==="W"||n==="E"?"z":"x",Qt=(n,e,t,i,s,r,a,l,c)=>({id:n,kind:e,x0:Math.min(t,i),x1:Math.max(t,i),y0:Math.min(s,r),y1:Math.max(s,r),z0:Math.min(a,l),z1:Math.max(a,l),...c});function u1(n,e,t=[]){const i=to[n],[s,r,a]=e,l=i.wallT,c=[Qt("floor","floor",-l,s+l,-i.floorT,0,-l,a+l),Qt("ceil","ceil",-l,s+l,r,r+i.ceilT,-l,a+l)];for(const o of ca){const d=Yo(o),h=d==="z"?a:s,f=t.filter(S=>S.side===o).sort((S,P)=>S.a0-P.a0),p=(S,P,v,w,E)=>{v-P<1e-4||E-w<1e-4||(o==="W"&&c.push(Qt(S,"wall",-l,0,w,E,P,v,{side:o})),o==="E"&&c.push(Qt(S,"wall",s,s+l,w,E,P,v,{side:o})),o==="S"&&c.push(Qt(S,"wall",P,v,w,E,-l,0,{side:o})),o==="N"&&c.push(Qt(S,"wall",P,v,w,E,a,a+l,{side:o})))},u=d==="x"?-l:0,_=d==="x"?h+l:h;let g=u,m=0;for(const S of f)p(`wall${o}${m++}`,g,S.a0,0,r),p(`wall${o}${m++}`,S.a0,S.a1,0,S.y0),p(`wall${o}${m++}`,S.a0,S.a1,S.y1,r),g=S.a1;p(`wall${o}${m++}`,g,_,0,r)}return c}function d1(n,e,t){const i=to[n],[s,,r]=e,a=i.wallT,l=i.stub.depth,c=t.y1+.3,o=t.y0||0,d=[],h=_=>`stub_${t.id}_${_}`,f=t.side==="W"||t.side==="S"?-a:t.side==="E"?s+a:r+a,p=t.side==="W"||t.side==="S"?-1:1,u=(_,g,m,S,P,v,w)=>{const[E,y]=[f+p*S,f+p*P];t.side==="W"||t.side==="E"?d.push(Qt(h(_),"stub",E,y,v,w,g,m)):d.push(Qt(h(_),"stub",g,m,v,w,E,y))};return u("floor",t.a0-.2,t.a1+.2,0,l+.2,o-.2,o),u("ceil",t.a0-.2,t.a1+.2,0,l+.2,c,c+.2),u("l",t.a0-.2,t.a0,0,l,o,c),u("r",t.a1,t.a1+.2,0,l,o,c),u("end",t.a0-.2,t.a1+.2,l,l+.2,o,c),d}const el={cutRate:1,blastK:3.2},zn=(n,e)=>({type:"integer",minimum:n,maximum:e}),di=(n,e)=>({type:"number",minimum:n,maximum:e}),Nu={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},tl={type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},Hn=(n,e)=>e===90||e===270?[n[1],n[0]]:n;function Pr(n,e,t,i,s,r,a){const[l,,c]=n.size;return e==="W"?{x0:0,x1:a,z0:t,z1:i,y0:s,y1:r}:e==="E"?{x0:l-a,x1:l,z0:t,z1:i,y0:s,y1:r}:e==="S"?{x0:t,x1:i,z0:0,z1:a,y0:s,y1:r}:{x0:t,x1:i,z0:c-a,z1:c,y0:s,y1:r}}function Lr(n,e,t,i){const[s,,r]=n.size;return e==="W"?[i,t]:e==="E"?[s-i,t]:e==="S"?[t,i]:[t,r-i]}const nn=(n,e)=>(n+e)/2,Mc={crate:{mount:"floor",cells:n=>n.size==="large"?[2,2]:[1,1],key:!1,params:{color:{type:"string",enum:["orange","teal","white"]},size:{type:"string",enum:["small","large"]}},compile(n,e){const t=n.size==="large",i=t?2:1,s=(n.at[0]+i/2)*e.G,r=(n.at[1]+i/2)*e.G,a=t?.42:.22;return{parts:[{id:n.id,prefab:n.id,kind:t?"crateL":"crate",shape:"box",h:[a,a,a],p:[s,a,r],yaw:0,mass:t?30:8,free:!0,mat:n.color||"orange"}]}}},shelf:{mount:"floor",cells:n=>Hn([n.width||3,1],n.rot||0),key:!1,params:{width:zn(2,4),levels:zn(2,4),load:zn(0,6),color:{type:"string",enum:["steel","steelDark","orange"]}},compile(n,e){const[t,i]=Hn([n.width||3,1],n.rot||0),s=e.G,r=n.levels||3,a=.55,l=.12+r*a,c=n.at[0]*s+.03,o=(n.at[0]+t)*s-.03,d=n.at[1]*s+.03,h=(n.at[1]+i)*s-.03,f=.04,p=[],u=[],_=[];for(const[v,w]of[[c,d],[o-f,d],[c,h-f],[o-f,h-f]])p.push(Qt(`${n.id}.post${p.length}`,"shelf",v,v+f,0,l,w,w+f,{prefab:n.id,mat:n.color||"steel"}));const g=[];for(let v=0;v<r;v++){const w=.1+v*a,E=`${n.id}.plank${v}`;g.push(w+.03),u.push({id:E,prefab:n.id,kind:"plank",shape:"box",h:[(o-c)/2,.015,(h-d)/2],p:[(c+o)/2,w+.015,(d+h)/2],yaw:0,mass:4*Math.max(t,i)/2,free:!1,mat:"steelDark"}),[[c,d],[o,d],[c,h],[o,h]].forEach(([y,A],D)=>_.push({id:`${E}.w${D}`,prefab:n.id,a:E,b:"world",at:[y,w+.015,A],strength:.8,kind:"weld"}))}const m=t>=i?"x":"z",S=Math.max(t,i),P=.16;for(let v=0;v<Math.min(n.load||0,S*r);v++){const w=Math.floor(v/S),E=v%S,y=(E+.5)*s+(m==="x"?n.at[0]*s:n.at[1]*s),A=m==="x"?(d+h)/2:(c+o)/2;u.push({id:`${n.id}.box${v}`,prefab:n.id,kind:"crate",shape:"box",h:[P,P,P],p:m==="x"?[y,g[w]+P,A]:[A,g[w]+P,y],yaw:0,mass:5,free:!0,mat:["orange","teal","white"][v%3]})}return{statics:p,parts:u,joints:_}}},sheet:{mount:"wall",cells:n=>n.size||[2,2],key:!1,params:{size:{type:"array",prefixItems:[zn(1,4),zn(1,3)],minItems:2,maxItems:2},mat:{type:"string",enum:["steel","steelDark","white","teal"]},strength:di(.5,3)},compile(n,e){const[t,i]=n.size||[2,2],s=e.G,r=n.at[0]*s+.02,a=(n.at[0]+t)*s-.02,l=n.at[1]*s+.02,c=(n.at[1]+i)*s-.02,o=.012,d=.02+o,[h,,f]=e.size,p=nn(r,a),u=nn(l,c),_=Yo(n.wall),g=n.strength??.8,m={W:[d,p],E:[h-d,p],S:[p,d],N:[p,f-d]}[n.wall],S=(w,E)=>({W:[d,E,w],E:[h-d,E,w],S:[w,E,d],N:[w,E,f-d]})[n.wall],P=[{id:n.id,prefab:n.id,kind:"sheet",shape:"box",h:_==="z"?[o,(c-l)/2,(a-r)/2]:[(a-r)/2,(c-l)/2,o],p:[m[0],u,m[1]],yaw:0,mass:Math.max(2,(a-r)*(c-l)*9),free:!1,mat:n.mat||"steel"}],v=[[r+.05,l+.05],[a-.05,l+.05],[r+.05,c-.05],[a-.05,c-.05]].map(([w,E],y)=>({id:`${n.id}.r${y}`,prefab:n.id,a:n.id,b:"world",at:S(w,E),strength:g,kind:"rivet"}));return{parts:P,joints:v}}},offcuts:{mount:"floor",cells:n=>Hn([2,1],n.rot||0),key:!0,params:{rods:zn(0,12),sheets:zn(0,4)},compile(n,e){const[t,i]=Hn([2,1],n.rot||0),s=e.G,r=t>i,a=(n.at[0]+t/2)*s,l=(n.at[1]+i/2)*s,c=[],o=3;for(let h=0;h<(n.rods??6);h++){const f=Math.floor(h/o),p=(h%o-(o-1)/2)*.12,u=.031+f*.062;c.push({id:`${n.id}.rod${h}`,prefab:n.id,kind:"rod",shape:"box",h:r?[.32,.03,.03]:[.03,.03,.32],p:r?[a,u,l+p]:[a+p,u,l],yaw:0,mass:2,free:!0,mat:"steelDark"})}const d=Math.ceil((n.rods??6)/o)*.062+.002;for(let h=0;h<(n.sheets||0);h++){const p=d+.012+h*.025;c.push({id:`${n.id}.sheet${h}`,prefab:n.id,kind:"sheet",shape:"box",h:r?[.36,.012,.2]:[.2,.012,.36],p:[a,p,l],yaw:0,mass:3,free:!0,mat:h%2?"white":"steel"})}return{parts:c,keys:[{id:n.id,at:[a,.1,l]}]}}},pallet:{mount:"floor",cells:()=>[2,2],key:!1,params:{load:zn(0,4)},compile(n,e){const t=e.G,i=(n.at[0]+1)*t,s=(n.at[1]+1)*t,r=.07,a=[{id:n.id,prefab:n.id,kind:"pallet",shape:"box",h:[.47,r,.47],p:[i,r,s],yaw:0,mass:18,free:!0,mat:"wood"}];return[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,n.load||0).forEach(([l,c],o)=>a.push({id:`${n.id}.box${o}`,prefab:n.id,kind:"crate",shape:"box",h:[.2,.2,.2],p:[i+l*.23,2*r+.2,s+c*.23],yaw:0,mass:6,free:!0,mat:["teal","white","orange","teal"][o]})),{parts:a}}},pipe:{mount:"wall",cells:n=>[n.len||4,1],key:!1,params:{len:zn(2,32),r:{type:"number",enum:[.04,.06,.1]},mat:{type:"string",enum:["steel","copper","steelDark"]}},compile(n,e){const t=e.G,i=n.r||.06,s=n.at[0]*t,r=(n.at[0]+(n.len||4))*t,a=(n.at[1]+.5)*t,l=i+.05,c=Pr(e,n.wall,s,r,a-i,a+i,l+i);return{statics:[Qt(n.id,"pipe",c.x0,c.x1,c.y0,c.y1,c.z0,c.z1,{prefab:n.id,r:i,off:l,mat:n.mat||"steel",side:n.wall,a0:s,a1:r,y:a})]}}},vent:{mount:"wall",cells:()=>[1,1],key:!0,params:{},compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,[r,,a]=e.size,l=Lr(e,n.wall,i,.8),c={W:[0,s,i],E:[r,s,i],S:[i,s,0],N:[i,s,a]}[n.wall];return{panels:[{id:n.id,room:"",face:As[n.wall],x:c[0],y:c[1],z:c[2],depth:e.kit.niche.wall,panel:"vent"}],keys:[{id:n.id,at:[l[0],s,l[1]],face:As[n.wall]}]}}},gas_tank:{mount:"floor",cells:()=>[1,1],key:!0,params:{content:{type:"string",enum:["O2","N2","H2"]},charge:di(.5,2),fuse:di(.5,3)},required:["content"],compile(n,e){const t=(n.at[0]+.5)*e.G,i=(n.at[1]+.5)*e.G;return{parts:[{id:n.id,prefab:n.id,kind:"tank",shape:"cyl",h:[.12,.32,.12],p:[t,.32,i],yaw:0,mass:12,free:!0,mat:n.content,tank:{charge:n.charge??1,fuse:n.fuse??1.2,radius:4.5}}],keys:[{id:n.id,at:[t,.5,i]}]}}},table_cuttable:{mount:"floor",cells:n=>n.size||[3,2],key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:4},minItems:2,maxItems:2},strength:di(.5,3),top:{type:"string",enum:["white","steel"]}},compile(n,e){const[t,i]=Hn(n.size||[3,2],n.rot||0),s=e.G,r=n.at[0]*s+.05,a=(n.at[0]+t)*s-.05,l=n.at[1]*s+.05,c=(n.at[1]+i)*s-.05,o=.76,d=.05,h=nn(r,a),f=nn(l,c),p=o-d,u=n.strength??1.2,_=[{id:n.id+".top",prefab:n.id,kind:"top",shape:"box",h:[(a-r)/2,d/2,(c-l)/2],p:[h,o-d/2,f],yaw:0,mass:14,free:!1,mat:n.top||"white"}],g=[];return[[r+.08,l+.08],[a-.08,l+.08],[r+.08,c-.08],[a-.08,c-.08]].forEach(([m,S],P)=>{const v=`${n.id}.leg${P}`;_.push({id:v,prefab:n.id,kind:"leg",shape:"box",h:[.03,p/2,.03],p:[m,p/2,S],yaw:0,mass:2,free:!1,mat:"steelDark"}),g.push({id:`${n.id}.cut${P}`,prefab:n.id,a:n.id+".top",b:v,at:[m,p,S],strength:u,kind:"weld"})}),{parts:_,joints:g,keys:[{id:n.id,at:[h,o,f]}]}}},cabinet:{mount:"floor",cells:()=>[2,1],key:!0,params:{color:{type:"string",enum:["white","teal","steel"]},strength:di(.5,3)},compile(n,e){const t=n.rot||0,[i,s]=Hn([2,1],t),r=e.G,a=1.9,l=n.strength??1.5,c=n.at[0]*r+.02,o=(n.at[0]+i)*r-.02,d=n.at[1]*r+.02,h=(n.at[1]+s)*r-.02,f={0:"+z",90:"+x",180:"-z",270:"-x"}[t],p=f[1]==="z"?"x":"z",u=f[0]==="+"?1:-1,_=.03,g=.003,m=.025,S=.05,P=.03,v=p==="x"?c:d,w=p==="x"?o:h,E=nn(v,w),y=f==="+z"?h:f==="-z"?d:f==="+x"?o:c,A=f==="+z"?d:f==="-z"?h:f==="+x"?c:o,D=y-u*(_+g),I=[],O=n.color==="teal"?"teal":n.color==="steel"?"steel":"white",z=(be,xe,Ue,de,Fe,He,We,Xe)=>I.push(p==="x"?Qt(be,"cabinet",xe,Ue,de,Fe,He,We,{prefab:n.id,mat:Xe}):Qt(be,"cabinet",He,We,de,Fe,xe,Ue,{prefab:n.id,mat:Xe})),Y=[],F=[],K=.002,te=(be,xe,Ue,de,Fe,He,We,Xe,Ze,ft)=>{const[Ye,pt]=[Math.min(We,Xe),Math.max(We,Xe)],st=(Dt,kt,wt)=>p==="x"?[Dt,kt,wt]:[wt,kt,Dt],ot=st((de-Ue)/2-K,(He-Fe)/2-K,(pt-Ye)/2-K),mt=st(nn(Ue,de),nn(Fe,He),nn(Ye,pt));Y.push({id:be,prefab:n.id,kind:xe,shape:"box",h:ot,p:mt,yaw:0,mass:Math.max(1.5,+(8*ot[0]*ot[1]*ot[2]*600).toFixed(1)),free:!1,mat:Ze}),ft.forEach(([Dt,kt,wt],jt)=>F.push({id:`${be}.d${jt}`,prefab:n.id,a:be,b:"world",at:st(Dt,kt,wt),strength:l*.5,kind:"dowel"}))},ee=A+u*m,Ie=(be,xe)=>be.flatMap(Ue=>xe.map(de=>[Ue,de])),ae=.05;te(`${n.id}.back`,"side",v,w,0,a,A,ee,"steelDark",Ie([v+ae,w-ae],[ae,a-ae]).map(([be,xe])=>[be,xe,ee])),te(`${n.id}.l`,"side",v,v+m,0,a,ee,D,O,Ie([ae,a-ae],[ee+u*ae,D-u*ae]).map(([be,xe])=>[v,be,xe])),te(`${n.id}.r`,"side",w-m,w,0,a,ee,D,O,Ie([ae,a-ae],[ee+u*ae,D-u*ae]).map(([be,xe])=>[w,be,xe])),te(`${n.id}.bottom`,"side",v+m,w-m,0,.08,ee,D,O,Ie([v+m+ae,w-m-ae],[ee+u*ae,D-u*ae]).map(([be,xe])=>[be,.08,xe])),te(`${n.id}.top`,"side",v+m,w-m,a-m,a,ee,D,O,Ie([v+m+ae,w-m-ae],[ee+u*ae,D-u*ae]).map(([be,xe])=>[be,a,xe]));for(const[be,xe]of[.65,1.25].entries())te(`${n.id}.shelf${be}`,"plank",v+m,w-m,xe,xe+.024,ee+u*P,D-u*P,"wood",Ie([v+m+.04,w-m-.04],[ee+u*(P+.03),D-u*(P+.03)]).map(([Ue,de])=>[Ue,xe+.024,de]));z(`${n.id}.bl`,v+m,v+S,.08,a-m,ee,ee+u*P,"steel"),z(`${n.id}.br`,w-S,w-m,.08,a-m,ee,ee+u*P,"steel"),z(`${n.id}.bt`,v+S,w-S,a-S,a-m,ee,ee+u*P,"steel"),z(`${n.id}.fl`,v+m,v+S,.08,a-m,D-u*P,D,"steel"),z(`${n.id}.fr`,w-S,w-m,.08,a-m,D-u*P,D,"steel"),z(`${n.id}.ft`,v+S,w-S,a-S,a-m,D-u*P,D,"steel"),[[v,E,0],[E,w,1]].forEach(([be,xe,Ue])=>{const de=(xe-be)/2-.004,Fe=nn(be,xe),He=Ue===0?be+.004:xe-.004,We=a/2-.03,Xe=D+u*(g+_/2),Ze=D+u*(g+_),ft=p==="x"?[Fe,a/2,Xe]:[Xe,a/2,Fe],Ye=p==="x"?[He,a/2,Ze]:[Ze,a/2,He],pt=`${n.id}.leaf${Ue}`;Y.push({id:pt,prefab:n.id,kind:"leaf",shape:"box",h:p==="x"?[de,We,_/2]:[_/2,We,de],p:ft,yaw:0,mass:3,free:!1,mat:n.color||"white",hinge:{at:Ye,side:Ue,along:p,sg:u,ys:[-We+.22,0,We-.22]}});for(const[st,ot]of[-We+.22,0,We-.22].entries())F.push({id:`${n.id}.hinge${Ue}.${st}`,prefab:n.id,a:pt,b:"world",at:[Ye[0],Ye[1]+ot,Ye[2]],strength:l*.5,kind:"hinge"})});const Me=f[1]==="z"?[nn(c,o),D+u*.8]:[D+u*.8,nn(d,h)];return{statics:I,parts:Y,joints:F,keys:[{id:n.id,at:[Me[0],1,Me[1]],face:f}],opens:[{id:n.id,leaves:Y.filter(be=>be.hinge).map(be=>be.id),face:f}]}}},trap_hatch:{mount:"floor",cells:()=>[2,2],key:!0,params:{number:zn(100,999)},required:["number"],compile(n,e){const t=e.G,i=n.at[0]*t,s=n.at[1]*t,r=i+2*t,a=s+2*t;return{hatches:[{id:n.id,number:n.number,x0:i+.05,x1:r-.05,z0:s+.05,z1:a-.05}],keys:[{id:n.id,at:[nn(i,r),.05,nn(s,a)]}]}}},breaker:{mount:"wall",cells:()=>[1,2],key:!0,net:"source",params:{on:{type:"boolean"}},compile(n,e){const t=e.G,i=n.at[0]*t+.05,s=(n.at[0]+1)*t-.05,r=n.at[1]*t,a=r+2*t-.1,l=Pr(e,n.wall,i,s,r,a,.14),c=Lr(e,n.wall,nn(i,s),.9);return{statics:[Qt(n.id,"breaker",l.x0,l.x1,l.y0,l.y1,l.z0,l.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"breaker",on:n.on!==!1}},keys:[{id:n.id,at:[c[0],nn(r,a),c[1]],face:As[n.wall]}]}}},screen:{mount:"wall",cells:n=>n.size||[2,1],key:!0,net:"consumer",text:["text"],params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:4},minItems:2,maxItems:2},text:Nu},required:["text"],compile(n,e){const[t,i]=n.size||[2,1],s=e.G,r=n.at[0]*s+.03,a=(n.at[0]+t)*s-.03,l=n.at[1]*s+.03,c=(n.at[1]+i)*s-.03,o=Pr(e,n.wall,r,a,l,c,.05),d=Lr(e,n.wall,nn(r,a),1.1);return{statics:[Qt(n.id,"screen",o.x0,o.x1,o.y0,o.y1,o.z0,o.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"screen"}},texts:[{id:n.id,key:n.text,kind:"screen",w:a-r,h:c-l}],keys:[{id:n.id,at:[d[0],nn(l,c),d[1]],face:As[n.wall]}]}}},note:{mount:"wall",cells:()=>[1,1],key:!0,text:["text"],params:{text:Nu},required:["text"],compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,r=Pr(e,n.wall,i-.105,i+.105,s-.15,s+.15,.01),a=Lr(e,n.wall,i,.8);return{statics:[Qt(n.id,"note",r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,{prefab:n.id,thin:!0})],texts:[{id:n.id,key:n.text,kind:"note"}],keys:[{id:n.id,at:[a[0],s,a[1]],face:As[n.wall]}]}}},window:{mount:"wall",cells:n=>n.size||[3,2],key:!0,hole:!0,params:{size:{type:"array",prefixItems:[zn(2,6),zn(2,4)],minItems:2,maxItems:2},strength:di(.5,4)},compile(n,e){const[t,i]=n.size||[3,2],s=e.G,r=n.at[0]*s,a=(n.at[0]+t)*s,l=n.at[1]*s,c=(n.at[1]+i)*s,o=e.kit.wallT,d=Pr(e,n.wall,r,a,l,c,0),h=Lr(e,n.wall,nn(r,a),1),f={W:[-o/2,null],E:[e.size[0]+o/2,null],S:[null,-o/2],N:[null,e.size[2]+o/2]}[n.wall],p=f[0]!==null?Qt(n.id,"glass",f[0]-.02,f[0]+.02,l,c,r,a,{prefab:n.id}):Qt(n.id,"glass",r,a,l,c,f[1]-.02,f[1]+.02,{prefab:n.id});return{holes:[{side:n.wall,a0:r,a1:a,y0:l,y1:c,id:n.id}],statics:[p],windows:[{id:n.id,side:n.wall,a0:r,a1:a,y0:l,y1:c,strength:n.strength??2,at:[nn(d.x0,d.x1),nn(l,c),nn(d.z0,d.z1)]}],keys:[{id:n.id,at:[h[0],nn(l,c),h[1]],face:As[n.wall]}]}}},lamp:{mount:"ceil",cells:n=>Hn([1,2],n.rot||0),net:"consumer",params:{color:{type:"string",enum:["cool","warm"]},power:di(.5,3)},compile(n,e){const[t,i]=Hn([1,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=e.size[1];return{nodes:{[n.id]:{kind:"lamp"}},lights:[{id:n.id,kind:"spot",pos:[r,l-.12,a],to:[r,0,a],color:n.color==="warm"?16765600:14083839,power:14*(n.power??1.2)*Math.max(1,(l/3)**1.5),dist:Math.max(9,l+4),angle:l>5?.6:1.05,penumbra:.7}],fixtures:[{id:n.id,x:r,z:a,w:t*s-.16,l:i*s-.16,y:l}]}}},lift:{mount:"floor",cells:n=>Hn(n.size||[3,3],n.rot||0),net:"consumer",key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:6},minItems:2,maxItems:2},top:di(1,6),speed:di(.2,1),button:tl},required:["top","button"],compile(n,e){const[t,i]=Hn(n.size||[3,3],n.rot||0),s=e.G,r=n.at[0]*s+.04,a=(n.at[0]+t)*s-.04,l=n.at[1]*s+.04,c=(n.at[1]+i)*s-.04,o=nn(r,a),d=nn(l,c),h=.06,f=(n.button[0]+.5)*s,p=(n.button[1]+.5)*s;return{nodes:{[n.id]:{kind:"lift"}},parts:[{id:n.id,prefab:n.id,kind:"lift",shape:"box",h:[(a-r)/2,h/2,(c-l)/2],p:[o,h/2,d],yaw:0,mass:300,free:!1,mat:"yellow",lift:{y0:h/2,y1:n.top+h/2,speed:n.speed??.45}}],statics:[Qt(n.id+".btn","button",f-.07,f+.07,0,1.15,p-.07,p+.07,{prefab:n.id,lift:n.id})],keys:[{id:n.id,at:[o,.4,d]},{id:n.id+".btn",at:[f,1.05,p]}]}}},duct:{mount:"wall",cells:n=>[Math.ceil((1+Math.ceil(n.top/.25)*.42+1)/.5),Math.ceil((n.top+.75)/.5)],key:!0,params:{top:di(1,5)},required:["top"],compile(n,e){const t=e.G,[i,,s]=e.size,r=e.kit.wallT,a=.8,l=.7,c=.25,o=.42,d=.9,h=Math.ceil(n.top/c),f=n.top/h,p=n.at[0]*t,u=p+.05,_=u+d+.1,g=_+h*o,m=g+d+.1,S=Yo(n.wall),P={W:0,E:i,S:0,N:s}[n.wall],v=n.wall==="W"||n.wall==="S"?-1:1,w=Y=>P+v*Y,E=(Y,F,K,te,ee,Ie,ae,Me,be)=>{const xe=[w(ae),w(Me)].sort((Ue,de)=>Ue-de);return S==="z"?Qt(`${n.id}.${Y}`,F,xe[0],xe[1],ee,Ie,K,te,{prefab:n.id,...be}):Qt(`${n.id}.${Y}`,F,K,te,ee,Ie,xe[0],xe[1],{prefab:n.id,...be})},y=[],A=[],D=[],I=[[u-.05,_,0],...[...Array(h).keys()].map(Y=>[_+Y*o,_+(Y+1)*o,(Y+1)*f]),[g,m+.05,n.top]];I.forEach(([Y,F,K],te)=>{y.push(E("f"+te,"ductwall",Y,F,K-.06,K,r,r+a,{draw:"steelDark"})),y.push(E("c"+te,"ductwall",Y,F,K+l,K+l+.06,r,r+a,{draw:"steelDark"}))}),y.push(E("e0","ductwall",u-.11,u-.05,0,l+.06,r,r+a,{draw:"steelDark"}),E("e1","ductwall",m+.05,m+.11,n.top,n.top+l+.06,r,r+a,{draw:"steelDark"})),y.push(E("far0","outerwall",u+d,m+.11,0,n.top+l+.06,r+a,r+a+.06,{draw:"steel"}),E("far1","outerwall",u-.11,u+d,l,n.top+l+.06,r+a,r+a+.06,{draw:"steel"})),I.forEach(([Y,F,K],te)=>{K>.06&&y.push(E("u"+te,"outerwall",Y,F,0,K-.06,r,r+a+.06))});const O=(Y,F,K,te,ee,Ie,ae,Me,be,xe,Ue)=>{const de=(K+te)/2,Fe=(ee+Ie)/2,He=w(ae),We=S==="z"?[Me/2,(Ie-ee)/2,(te-K)/2]:[(te-K)/2,(Ie-ee)/2,Me/2];A.push({id:`${n.id}.${Y}`,prefab:n.id,kind:F,shape:"box",h:We,p:S==="z"?[He,Fe,de]:[de,Fe,He],yaw:0,mass:Ue,free:!1,mat:be}),xe&&[[K+.06,ee+.06],[te-.06,ee+.06],[K+.06,Ie-.06],[te-.06,Ie-.06]].forEach(([Xe,Ze],ft)=>D.push({id:`${n.id}.${Y}.r${ft}`,prefab:n.id,a:`${n.id}.${Y}`,b:"world",at:S==="z"?[He,Ze,Xe]:[Xe,Ze,He],strength:.8,kind:xe}))};O("cover","sheet",u,u+d,.02,l,.012,.024,"steel","rivet",6),O("pad","pad",u+.02,u+d-.02,.04,l-.02,r/2,.08,"pad","clip",1.2),O("inner","sheet",u,u+d,.02,l,r-.012,.024,"steelDark","rivet",6),O("outer","outersheet",u-.05,u+d,0,l,r+a+.03,.04,"steel","rivet",12),O("grille","grille",g+.05,g+d,n.top+.02,n.top+l,.012,.024,"steelDark","rivet",4);for(let Y=u+.5;Y<m;Y+=1){const F=I.reduce((K,te)=>Y>=te[0]&&Y<te[1]?te[2]:K,0);y.push(E("m"+Math.round(Y*10),"ductlamp",Y-.05,Y+.05,F+l-.03,F+l,r+a-.08,r+a-.02,{draw:"emerg"}))}const z=[E("void","void",u-.05,m+.05,0,n.top+l,0,r+a)].map(({id:Y,x0:F,x1:K,y0:te,y1:ee,z0:Ie,z1:ae})=>({id:Y,x0:F,x1:K,y0:te,y1:ee,z0:Ie,z1:ae}));return{statics:y,parts:A,joints:D,voids:z,holes:[{side:n.wall,a0:u,a1:u+d,y0:0,y1:l,id:n.id+".in"},{side:n.wall,a0:g+.05,a1:g+d,y0:n.top,y1:n.top+l,id:n.id+".out"}],keys:[{id:n.id,at:S==="z"?[w(-.3),.4,u+d/2]:[u+d/2,.4,w(-.3)]}]}}},gallery:{mount:"wall",cells:()=>[0,0],key:!0,params:{len:zn(2,32),depth:zn(2,6),gaps:{type:"array",maxItems:4,items:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2}},stub:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},down:di(.5,2),intact:{type:"boolean"}},required:["len","depth"],compile(n,e){const t=e.G,[i,,s]=e.size,r=Yo(n.wall),a=n.at[0]*t,l=(n.at[0]+n.len)*t,c=n.at[1]*t,o=n.depth*t,d=.15,h={W:1,E:-1,S:1,N:-1}[n.wall],f={W:0,E:i,S:0,N:s}[n.wall],p=f+h*o,u=Math.min(f,p),_=Math.max(f,p),g=(w,E,y,A,D,I,O,z,Y)=>r==="z"?Qt(`${n.id}.${w}`,E,O,z,D,I,y,A,{prefab:n.id,...Y}):Qt(`${n.id}.${w}`,E,y,A,D,I,O,z,{prefab:n.id,...Y}),m=[g("deck","gallery",a,l,c-d,c,u,_,{draw:"floor"})];for(let w=a+.4;w<l;w+=2)m.push(g("post"+Math.round(w*10),"gallery",w-.06,w+.06,0,c-d,p-h*.12-.06,p-h*.12+.06,{draw:"steelDark"}));const S=(n.gaps||[]).map(([w,E])=>[w*t,E*t]).sort((w,E)=>w[0]-E[0]);let P=a;const v=(w,E)=>{E-w>.05&&m.push(g("rail"+Math.round(w*10),"rail",w,E,c,c+1,p-.03,p+.03,{draw:"steel"}))};for(const[w,E]of S)v(P,w),P=E;if(v(P,l),n.stub&&n.intact){const w=n.stub[0]*t,E=n.stub[1]*t,y=Math.ceil(c/.25);for(let A=1;A<y;A++){const D=c-A*c/y,I=p+h*.3*(A-1),O=p+h*.3*A;m.push(g("step"+A,"stairstub",w,E,0,D,Math.min(I,O),Math.max(I,O),{draw:"steelDark"}))}}if(n.stub){const w=n.stub[0]*t,E=n.stub[1]*t,y=n.down??1;for(let A=0;A<3;A++){const D=c-(A+1)*y/3,I=p+h*(.3*A),O=p+h*(.3*(A+1));m.push(g("stub"+A,"stairstub",w,E,D-.05,D,Math.min(I,O),Math.max(I,O),{draw:"steelDark"}))}}return{statics:m,keys:[{id:n.id,at:r==="z"?[(u+_)/2,c+.5,(a+l)/2]:[(a+l)/2,c+.5,(u+_)/2],high:c}]}}},coldbox:{mount:"floor",cells:n=>Hn(n.size||[2,4],n.rot||0),key:!1,params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:8},minItems:2,maxItems:2}},compile(n,e){const[t,i]=Hn(n.size||[2,4],n.rot||0),s=e.G;return{statics:[Qt(n.id,"coldbox",n.at[0]*s,(n.at[0]+t)*s,0,e.size[1],n.at[1]*s,(n.at[1]+i)*s,{prefab:n.id,draw:"white"})]}}},stair_debris:{mount:"floor",cells:n=>Hn([4,2],n.rot||0),key:!1,params:{count:zn(1,3)},compile(n,e){const[t,i]=Hn([4,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=t>=i,c=[];for(let o=0;o<(n.count??2);o++)c.push({id:`${n.id}.f${o}`,prefab:n.id,kind:"flight",shape:"box",h:l?[.85,.04,.3]:[.3,.04,.85],p:[r,.04+o*.081,a+(o-.5)*.08],yaw:0,mass:14,free:!0,mat:"steelDark"});return{parts:c}}},cable:{mount:"path",key:!1,net:"conductor",params:{path:{type:"array",items:tl,minItems:2,maxItems:32},under:{type:"string",enum:["floor"]},broken:tl},required:["path"],compile(n,e){const t=e.G,i=n.path.map(([r,a])=>[(r+.5)*t,-.16,(a+.5)*t]),s=n.broken?[(n.broken[0]+.5)*t,-.16,(n.broken[1]+.5)*t]:null;return{nodes:{[n.id]:{kind:"cable"}},cables:[{id:n.id,pts:i,broken:s}]}}}},f1=Object.keys(Mc),h1={floor_plate:["+y"],wall_plate:["+x","-x","+z","-z"],ceil_plate:["-y"]},p1=["slide","none","sealed","hermetic"],rn={w:.5,niche:.4,bolt:.035,boltCut:1,weld:2,seat:.25,seatOut:.7},m1=[{id:"pn_airlock_1",room:"airlock",face:"+y",x:-.05,y:0,z:3.35,depth:.35},{id:"pn_airlock_2",room:"airlock",face:"+y",x:-1.05,y:0,z:1.1,depth:.35},{id:"pn_airlock_3",room:"airlock",face:"+y",x:-1.05,y:0,z:5.6,depth:.35},{id:"pn_airlock_4",room:"airlock",face:"-y",x:.95,y:2.5,z:1.35,depth:.35},{id:"pn_airlock_5",room:"airlock",face:"-y",x:.95,y:2.5,z:5.35,depth:.35},{id:"pn_airlock_6",room:"airlock",face:"-y",x:-1.05,y:2.5,z:2.35,depth:.35},{id:"pn_corridor_1",room:"corridor",face:"+y",x:-.05,y:0,z:-20.05,depth:.35},{id:"pn_corridor_2",room:"corridor",face:"+y",x:-1.55,y:0,z:-.55,depth:.35},{id:"pn_corridor_3",room:"corridor",face:"+y",x:-1.55,y:0,z:-39.55,depth:.35},{id:"pn_corridor_4",room:"corridor",face:"-x",x:2,y:1.55,z:-10.05,depth:.32},{id:"pn_corridor_5",room:"corridor",face:"+x",x:-2,y:1.55,z:-29.8,depth:.32},{id:"pn_corridor_6",room:"corridor",face:"-x",x:2,y:1.55,z:-34.55,depth:.32},{id:"pn_corridor_7",room:"corridor",face:"+x",x:-2,y:1.55,z:-6.05,depth:.32},{id:"pn_corridor_8",room:"corridor",face:"-y",x:-1.55,y:3,z:-14.55,depth:.35},{id:"pn_hab_1",room:"hab",face:"+y",x:6.85,y:0,z:-10.4,depth:.35},{id:"pn_hab_2",room:"hab",face:"+y",x:3.1,y:0,z:-5.15,depth:.35},{id:"pn_hab_3",room:"hab",face:"+y",x:10.85,y:0,z:-5.65,depth:.35},{id:"pn_hab_4",room:"hab",face:"-x",x:11.4,y:1.55,z:-15.15,depth:.32},{id:"pn_hab_5",room:"hab",face:"+z",x:3.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_6",room:"hab",face:"-x",x:11.4,y:1.55,z:-10.4,depth:.32},{id:"pn_hab_7",room:"hab",face:"+z",x:7.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_8",room:"hab",face:"-y",x:2.85,y:2.8,z:-9.4,depth:.35},{id:"pn_comm_1",room:"comm",face:"+y",x:14,y:0,z:-8.15,depth:.35},{id:"pn_comm_2",room:"comm",face:"+y",x:15.75,y:0,z:-10.15,depth:.35},{id:"pn_comm_3",room:"comm",face:"+y",x:12.75,y:0,z:-6.15,depth:.35},{id:"pn_comm_4",room:"comm",face:"-x",x:16.4,y:1.55,z:-6.15,depth:.32},{id:"pn_comm_5",room:"comm",face:"+x",x:11.8,y:1.55,z:-10.15,depth:.32},{id:"pn_comm_6",room:"comm",face:"+x",x:11.8,y:1.55,z:-6.65,depth:.32},{id:"pn_comm_7",room:"comm",face:"-y",x:14,y:2.8,z:-10.15,depth:.35},{id:"pn_bay_1",room:"bay",face:"+y",x:7.85,y:0,z:-24.3,depth:.35},{id:"pn_bay_2",room:"bay",face:"+y",x:15.85,y:0,z:-17.55,depth:.35},{id:"pn_bay_3",room:"bay",face:"+y",x:15.85,y:0,z:-30.55,depth:.35},{id:"pn_bay_4",room:"bay",face:"-z",x:2.85,y:1.55,z:-17,depth:.32},{id:"pn_bay_5",room:"bay",face:"+z",x:2.85,y:1.55,z:-31,depth:.32},{id:"pn_bay_6",room:"bay",face:"+z",x:9.35,y:1.55,z:-31,depth:.32},{id:"pn_bay_7",room:"bay",face:"-z",x:9.35,y:1.55,z:-17,depth:.32},{id:"pn_store_1",room:"store",face:"+y",x:22.75,y:0,z:-24.05,depth:.35},{id:"pn_store_2",room:"store",face:"+y",x:28.25,y:0,z:-29.55,depth:.35},{id:"pn_store_3",room:"store",face:"+y",x:27.25,y:0,z:-18.55,depth:.35},{id:"pn_store_4",room:"store",face:"-x",x:28.8,y:1.55,z:-21.8,depth:.32},{id:"pn_store_5",room:"store",face:"-x",x:28.8,y:1.55,z:-26.55,depth:.32},{id:"pn_store_6",room:"store",face:"-x",x:28.8,y:1.55,z:-19.55,depth:.32},{id:"pn_store_7",room:"store",face:"-x",x:28.8,y:1.55,z:-17.55,depth:.32},{id:"pn_mind_1",room:"mind",face:"+y",x:23.15,y:0,z:-13.65,depth:.35},{id:"pn_mind_2",room:"mind",face:"+y",x:20.65,y:0,z:-15.65,depth:.35},{id:"pn_mind_3",room:"mind",face:"+y",x:25.15,y:0,z:-11.15,depth:.35},{id:"pn_mind_4",room:"mind",face:"-x",x:26.2,y:1.55,z:-16.15,depth:.32},{id:"pn_mind_5",room:"mind",face:"+x",x:20.2,y:1.55,z:-12.15,depth:.32},{id:"pn_mind_6",room:"mind",face:"-x",x:26.2,y:1.55,z:-12.65,depth:.32},{id:"pn_mind_7",room:"mind",face:"+x",x:20.2,y:1.55,z:-13.9,depth:.32},{id:"pn_mind_8",room:"mind",face:"-y",x:22.9,y:3.2,z:-11.4,depth:.35},{id:"pn_gallery_1",room:"gallery",face:"+y",x:31.9,y:0,z:-23.9,depth:.35},{id:"pn_gallery_2",room:"gallery",face:"+y",x:29.65,y:0,z:-27.15,depth:.35},{id:"pn_gallery_3",room:"gallery",face:"+y",x:34.15,y:0,z:-27.15,depth:.35},{id:"pn_gallery_4",room:"gallery",face:"-z",x:29.65,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_5",room:"gallery",face:"-z",x:34.15,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_6",room:"gallery",face:"+z",x:31.9,y:1.55,z:-27.6,depth:.32},{id:"pn_gallery_7",room:"gallery",face:"+x",x:29.2,y:1.55,z:-21.9,depth:.32},{id:"pn_gallery_8",room:"gallery",face:"-y",x:34.15,y:3.4,z:-24.65,depth:.35}],wc={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]};function gf(n,e,t,i){const s=wc[n.face],r=[n.x,n.y,n.z],a={};return["x","y","z"].forEach((l,c)=>{if(s[c]){const o=r[c]+s[c]*e,d=r[c]+s[c]*t;a[l+"0"]=Math.min(o,d),a[l+"1"]=Math.max(o,d)}else a[l+"0"]=r[c]-i,a[l+"1"]=r[c]+i}),a}const ga=n=>gf(n,-n.depth,0,rn.niche/2),Uu=n=>gf(n,0,.022,rn.w/2);function Yl(n,e){const t=wc[n.face],i=rn.w/2-.05,s=[[-1,-1],[1,-1],[1,1],[-1,1]][e],r=t[0]?[0,0,1]:t[2]?[1,0,0]:[1,0,0],a=t[1]?[0,0,1]:[0,1,0];return[n.x+r[0]*s[0]*i+a[0]*s[1]*i+t[0]*.02,n.y+r[1]*s[0]*i+a[1]*s[1]*i+t[1]*.02,n.z+r[2]*s[0]*i+a[2]*s[1]*i+t[2]*.02]}const _n={r:.3,stand:1.3,eye:1.2,step:.28};function g1(n,e){const t=n.grid,[i,s,r]=n.shell.size,[a,l,c]=e.cell,o=d=>(d+.5)*t;switch(e.face){case"+y":return[o(a),0,o(c)];case"-y":return[o(a),s,o(c)];case"+x":return[0,o(l),o(c)];case"-x":return[i,o(l),o(c)];case"+z":return[o(a),o(l),0];default:return[o(a),o(l),r]}}function x1(n){const e=n.grid,t=n.shell.size,i=n.shell.kit,s=to[i],[r,a,l]=t,c={G:e,size:t,kit:s},o={id:n.id,G:e,size:t,kit:i,voids:[],statics:[],parts:[],joints:[],panels:[],portals:[],nodes:{},edges:[],lights:[],fixtures:[],windows:[],hatches:[],cables:[],texts:[],keys:[],opens:[],views:[],holes:[],doors:[],prefabOf:{}};for(const u of n.portals||[]){const _=u.at*e,g=(u.at+u.w)*e,m=(u.y||0)*e,S=m+u.h*e,P=u.wall==="W"||u.wall==="E"?"z":"x",v=(_+g)/2,w={W:[.7,v],E:[r-.7,v],S:[v,.7],N:[v,l-.7]}[u.wall],E={W:-Math.PI/2,E:Math.PI/2,S:Math.PI,N:0}[u.wall],y={id:u.id,side:u.wall,a0:_,a1:g,y0:m,y1:S,to:u.to,door:u.door,inside:w,yaw:E,along:P};if(o.portals.push(y),o.holes.push({side:u.wall,a0:_,a1:g,y0:m,y1:S,id:u.id}),o.statics.push(...d1(i,t,y)),u.door!=="none"){const A=s.wallT,D={W:-A/2,E:r+A/2,S:-A/2,N:l+A/2}[u.wall],I=P==="z"?Qt(u.id+".door","door",D-.04,D+.04,m,S,_,g,{prefab:u.id,door:u.id}):Qt(u.id+".door","door",_,g,m,S,D-.04,D+.04,{prefab:u.id,door:u.id});if(o.statics.push(I),o.doors.push({id:u.id,kind:u.door,box:I,along:P,wheel:!!u.wheel}),u.wheel){const O=g+.28,z=m+1.1,Y={W:.12,E:r-.12,S:.12,N:l-.12}[u.wall],F=.17,K=.05;o.statics.push(P==="z"?Qt(u.id+".wheel","wheel",Y-K,Y+K,z-F,z+F,O-F,O+F,{prefab:u.id,door:u.id}):Qt(u.id+".wheel","wheel",O-F,O+F,z-F,z+F,Y-K,Y+K,{prefab:u.id,door:u.id})),o.keys.push({id:u.id+".wheel",at:P==="z"?[Y,z,O]:[O,z,Y]})}o.nodes[u.id]={kind:"door"}}o.keys.push({id:u.id,at:[w[0],m+1,w[1]],portal:!0,...m?{high:m}:{}}),o.prefabOf[u.id]={id:u.id,type:"portal"}}for(const u of n.prefabs||[]){const _=Mc[u.type];if(!_)continue;o.prefabOf[u.id]=u;const g=_.compile(u,c)||{};for(const m of["statics","parts","joints","lights","fixtures","windows","hatches","cables","texts","keys","opens","holes","voids"])g[m]&&o[m].push(...g[m]);if(g.panels)for(const m of g.panels)o.panels.push({...m,room:n.id});g.nodes&&Object.assign(o.nodes,g.nodes)}o.statics.unshift(...u1(i,t,o.holes));for(const u of n.slots||[]){const[_,g,m]=g1(n,u),S=u.face==="+y"?s.niche.floor:u.face==="-y"?s.niche.ceil:s.niche.wall;o.panels.push({id:u.id,room:n.id,face:u.face,x:_,y:g,z:m,depth:S,panel:u.panel})}for(const[u,_]of n.net&&n.net.power||[])o.edges.push([u,_]);const d=r/2,h=l/2;for(const u of o.portals)o.views.push(u.y0?{id:"portal_"+u.id,eye:[d+(u.side==="W"?.6:u.side==="E"?-.6:0),_n.eye,h+(u.side==="S"?.6:u.side==="N"?-.6:0)],look:[u.side==="W"?0:u.side==="E"?r:(u.a0+u.a1)/2,u.y0+.2,u.side==="S"?0:u.side==="N"?l:(u.a0+u.a1)/2]}:{id:"portal_"+u.id,eye:[u.inside[0],_n.eye,u.inside[1]],look:[d,.9,h]});o.views.push({id:"corner_sw",eye:[.6,1.6,.6],look:[r-.6,.6,l-.6]}),o.views.push({id:"corner_ne",eye:[r-.6,1.6,l-.6],look:[.6,.6,.6]}),o.views.push({id:"corner_nw",eye:[.6,1.6,l-.6],look:[r-.6,.6,.6]}),o.views.push({id:"corner_se",eye:[r-.6,1.6,.6],look:[.6,.6,l-.6]}),o.views=o.views.slice(0,6);const f=o.portals[0],p=n.spawn;return o.climb=n.climb||null,o.outer=n.shell.outer||[],o.fall=n.fall||null,o.spawn=p?{x:(p.at[0]+.5)*e,z:(p.at[1]+.5)*e,yaw:(p.yaw||0)*Math.PI/180}:f?{x:f.inside[0],z:f.inside[1],yaw:f.yaw}:{x:d,z:h,yaw:0},o.niches=o.panels.map(u=>({...ga(u),id:u.id})),o}const v1=n=>{if(n<2)return!1;for(let e=2;e*e<=n;e++)if(n%e===0)return!1;return!0};function Io(n){for(let e=2;e<=n;e++){if(!v1(e)||n%e)continue;let t=n,i=0;for(;t%e===0;)t/=e,i++;return t===1?{p:e,k:i}:null}return null}const Fu=n=>String(n).split("").reduce((e,t)=>e+ +t,0),ua={prime_power:{params:{minExp:{type:"integer",minimum:1,maximum:5}},test:(n,e={})=>{const t=Io(n);return!!t&&t.k>=(e.minExp??2)},why:(n,e={})=>{const t=Io(n);return t&&t.k>=(e.minExp??2)?`${n} = ${t.p}^${t.k}`:`${n}: не степень простого`},hint:{ru:[["степен"],["прост"]],en:[["power"],["prime"]]}},prime_or_power:{off:!0,params:{},test:n=>!!Io(n),why:n=>{const e=Io(n);return e?e.k===1?`${n}: простое`:`${n} = ${e.p}^${e.k}`:`${n}: не простое и не степень простого`},hint:{ru:[["прост"]],en:[["prime"]]}},digit_sum:{params:{sum:{type:"integer",minimum:1,maximum:27}},test:(n,e={})=>Fu(n)===(e.sum??10),why:(n,e={})=>`${n}: сумма цифр ${Fu(n)}, нужна ${e.sum??10}`,hint:{ru:[["сумм"],["цифр"]],en:[["sum"],["digit"]]}}},Ou=Object.keys(ua).filter(n=>!ua[n].off);function _1(n,e){const t=ua[n.rule];if(!t)return null;const i=[],s={};for(const r of e)s[r.id]=t.why(r.number,n.param||{}),t.test(r.number,n.param||{})&&i.push(r.id);return{danger:i,why:s}}const Bu="drift.room/0",rr={type:"string",pattern:"^[a-z][a-z0-9_]{0,31}$"},Hu={type:"string",pattern:"^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*){0,3}$",maxLength:64},nl={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},qr=n=>({type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:n,maxItems:n}),y1={floor:{at:qr(2),rot:{type:"integer",enum:[0,90,180,270]}},wall:{wall:{type:"string",enum:ca},at:qr(2)},ceil:{at:qr(2),rot:{type:"integer",enum:[0,90,180,270]}},path:{}},b1={floor:["at"],wall:["wall","at"],ceil:["at"],path:[]};function M1(n){const e=Mc[n];return{type:"object",additionalProperties:!1,properties:{type:{const:n},id:rr,...y1[e.mount],...e.params,note:{type:"string",maxLength:200}},required:["type","id",...b1[e.mount],...e.required||[]]}}const Gu={oneOf:[{type:"string",minLength:1,maxLength:600},{type:"object",additionalProperties:!1,properties:{title:{type:"string",minLength:1,maxLength:40},rows:{type:"array",items:{type:"string",maxLength:48},maxItems:8}},required:["title","rows"]}]};function w1(){return{$schema:"https://json-schema.org/draft/2020-12/schema",$id:Bu,title:"ДРЕЙФ: файл комнаты",type:"object",additionalProperties:!1,required:["schema","id","grid","shell","portals","prefabs","texts","budget"],properties:{schema:{const:Bu},id:Hu,grid:{type:"number",enum:[.5]},shell:{type:"object",additionalProperties:!1,required:["size","kit"],properties:{size:{type:"array",prefixItems:[{type:"number",minimum:2,maximum:16},{type:"number",minimum:2.5,maximum:12},{type:"number",minimum:2,maximum:16}],minItems:3,maxItems:3},kit:{type:"string",enum:c1},outer:{type:"array",items:{type:"string",enum:ca},maxItems:4}}},portals:{type:"array",minItems:1,maxItems:4,items:{type:"object",additionalProperties:!1,required:["id","wall","at","w","h","to","door"],properties:{id:rr,wall:{type:"string",enum:ca},at:{type:"integer",minimum:0,maximum:64},w:{type:"integer",minimum:2,maximum:4},h:{type:"integer",minimum:4,maximum:5},y:{type:"integer",minimum:0,maximum:18},to:Hu,door:{type:"string",enum:p1},wheel:{type:"boolean"}}}},slots:{type:"array",maxItems:16,items:{type:"object",additionalProperties:!1,required:["id","cell","face","panel","screws"],properties:{id:rr,cell:qr(3),face:{type:"string",enum:["+y","-y","+x","-x","+z","-z"]},panel:{type:"string",enum:Object.keys(h1)},screws:{type:"integer",enum:[4]}}}},prefabs:{type:"array",maxItems:48,items:{oneOf:f1.map(M1)}},spawn:{type:"object",additionalProperties:!1,required:["at"],properties:{at:qr(2),yaw:{type:"integer",enum:[0,90,180,270]}}},climb:{type:"object",additionalProperties:!1,required:["exit"],properties:{exit:rr,paths:{type:"array",minItems:1,maxItems:3,uniqueItems:!0,items:{type:"string",enum:["weld","duct","power"]}}}},fall:{type:"object",additionalProperties:!1,properties:{safe:{type:"number",minimum:1,maximum:6},perM:{type:"number",minimum:0,maximum:100}}},net:{type:"object",additionalProperties:!1,properties:{power:{type:"array",maxItems:32,items:{type:"array",items:rr,minItems:2,maxItems:2}}}},trap:{type:"object",additionalProperties:!1,required:["rule","hatches","hints"],properties:{rule:{type:"string",enum:Ou},param:{type:"object",additionalProperties:!1,properties:Object.assign({},...Ou.map(n=>ua[n].params))},hatches:{type:"array",items:rr,minItems:2,maxItems:4},hints:{type:"array",items:nl,minItems:1,maxItems:4}}},texts:{type:"object",additionalProperties:!1,required:["ru","en"],properties:{ru:{type:"object",propertyNames:nl,additionalProperties:Gu},en:{type:"object",propertyNames:nl,additionalProperties:Gu}}},budget:{type:"object",additionalProperties:!1,required:["drawCalls","dynamicBodies","tris"],properties:{drawCalls:{type:"integer",minimum:10,maximum:200},dynamicBodies:{type:"integer",minimum:1,maximum:200},tris:{type:"integer",minimum:1e3,maximum:3e5},pieces:{type:"integer",minimum:4,maximum:80},seam:{type:"integer",minimum:80,maximum:2e3}}},note:{type:"string",maxLength:400}}}}const S1=n=>n===null?"null":Array.isArray(n)?"array":Number.isInteger(n)?"integer":typeof n;function Vu(n,e){return n==="integer"?Number.isInteger(e):n==="number"?typeof e=="number"&&Number.isFinite(e):n==="array"?Array.isArray(e):n==="object"?e!==null&&typeof e=="object"&&!Array.isArray(e):typeof e===n}function Rs(n,e,t="$",i=[]){if(n===!0||n===void 0)return i;if(n===!1)return i.push({path:t,msg:"лишний элемент"}),i;if(n.oneOf){if(n.oneOf.every(a=>a.properties&&a.properties.type&&"const"in a.properties.type)&&e&&typeof e=="object"){const a=n.oneOf.find(l=>l.properties.type.const===e.type);return a?Rs(a,e,t,i):(i.push({path:t+".type",msg:`неизвестный тип ${JSON.stringify(e.type)}; есть: ${n.oneOf.map(l=>l.properties.type.const).join(", ")}`}),i)}const r=n.oneOf.map(a=>Rs(a,e,t,[]));return r.some(a=>!a.length)||i.push(...r.reduce((a,l)=>l.length<a.length?l:a)),i}if("const"in n&&e!==n.const)return i.push({path:t,msg:`нужно ${JSON.stringify(n.const)}, стоит ${JSON.stringify(e)}`}),i;if(n.type&&!Vu(n.type,e))return i.push({path:t,msg:`тип ${S1(e)}, нужен ${n.type}`}),i;if(n.enum&&!n.enum.includes(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не из списка ${JSON.stringify(n.enum)}`}),typeof e=="number"&&(n.minimum!==void 0&&e<n.minimum&&i.push({path:t,msg:`${e} меньше ${n.minimum}`}),n.maximum!==void 0&&e>n.maximum&&i.push({path:t,msg:`${e} больше ${n.maximum}`})),typeof e=="string"&&(n.minLength!==void 0&&e.length<n.minLength&&i.push({path:t,msg:`строка короче ${n.minLength}`}),n.maxLength!==void 0&&e.length>n.maxLength&&i.push({path:t,msg:`строка длиннее ${n.maxLength} (${e.length})`}),n.pattern&&!new RegExp(n.pattern).test(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не по образцу ${n.pattern}`})),Array.isArray(e)&&(n.minItems!==void 0&&e.length<n.minItems&&i.push({path:t,msg:`элементов ${e.length}, нужно не меньше ${n.minItems}`}),n.maxItems!==void 0&&e.length>n.maxItems&&i.push({path:t,msg:`элементов ${e.length}, можно не больше ${n.maxItems}`}),e.forEach((s,r)=>Rs(n.prefixItems&&r<n.prefixItems.length?n.prefixItems[r]:n.items,s,`${t}[${r}]`,i))),Vu("object",e)&&(n.properties||n.required||n.additionalProperties!==void 0||n.propertyNames)){for(const s of n.required||[])s in e||i.push({path:t,msg:`нет поля ${s}`});for(const[s,r]of Object.entries(e))n.propertyNames&&Rs(n.propertyNames,s,`${t}{${s}}`,i),n.properties&&s in n.properties?Rs(n.properties[s],r,`${t}.${s}`,i):n.additionalProperties===!1?i.push({path:`${t}.${s}`,msg:"поля нет в схеме"}):n.additionalProperties&&typeof n.additionalProperties=="object"&&Rs(n.additionalProperties,r,`${t}.${s}`,i)}return i}const E1=n=>Rs(w1(),n),vt=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ht=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],An=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],on=n=>Math.hypot(n[0],n[1],n[2]),Un=n=>{const e=on(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},Kl=1e-6,Fn={n:0,max:1/0,until:1/0,peak:0};class T1 extends Error{constructor(e){super("рез сложнее потолка: "+e+" шагов"),this.heavy=!0}}const A1=typeof performance<"u"?()=>performance.now():()=>Date.now();function no(n=1){if(Fn.n+=n,Fn.n>Fn.max||(Fn.n&127)<n&&A1()>Fn.until)throw new T1(Fn.n)}function Wu(n){const e=[];for(const[t,i,s,r,a,l]of[[0,1,2,-1,1,1],[0,-1,2,1,1,1],[1,1,0,1,2,-1],[1,-1,0,1,2,1],[2,1,0,1,1,1],[2,-1,0,-1,1,1]]){const c=[0,0,0];c[t]=i;const o=[[0,0],[1,0],[1,1],[0,1]].map(([d,h])=>{const f=[0,0,0];return f[t]=i*n[t],f[s]=r*(d*2-1)*n[s],f[a]=l*(h*2-1)*n[a],[...f,d,h]});vt(An(Ht(o[1],o[0]),Ht(o[2],o[0])),c)<0&&o.reverse(),e.push({n:c,w:n[t],cut:!1,v:o})}return{faces:e}}function R1(n,e,t,i){const s=[],r=n.v.map(a=>{const l=(vt(e,a)-t)*i;return Math.abs(l)<Kl?0:l});for(let a=0;a<n.v.length;a++){const l=(a+1)%n.v.length,c=n.v[a],o=n.v[l];if(r[a]<=0&&s.push(c),r[a]<0&&r[l]>0||r[a]>0&&r[l]<0){const d=r[a]/(r[a]-r[l]);s.push(c.map((h,f)=>h+(o[f]-h)*d))}}return s.length>=3?{...n,v:s}:null}const ni=n=>n.cells||[n],Ki=n=>n.length===1?n[0]:{faces:n.flatMap(e=>e.faces),cells:n};function C1(n,e,t,i,s=!0){const r=[];for(const f of n)for(const p of f.v)Math.abs(vt(e,p)-t)<5e-6&&!r.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])<1e-5)&&r.push([p[0],p[1],p[2]]);if(r.length<3)return null;const a=r.reduce((f,p)=>[f[0]+p[0]/r.length,f[1]+p[1]/r.length,f[2]+p[2]/r.length],[0,0,0]),l=Un(Math.abs(e[1])<.9?An(e,[0,1,0]):An(e,[1,0,0])),c=An(e,l),d=r.map(f=>{const p=Ht(f,a);return{p:f,a:Math.atan2(vt(p,c),vt(p,l)),u:vt(p,l),v:vt(p,c)}}).sort((f,p)=>f.a-p.a).map(f=>[...f.p,f.u*2,f.v*2]),h=e.map(f=>f*i);return vt(An(Ht(d[1],d[0]),Ht(d[2],d[0])),h)<0&&d.reverse(),{n:h,w:t*i,cut:s,v:d}}function Is(n,e,t,i,s=!0){no(n.faces.length);let r=1e9,a=-1e9;for(const l of n.faces)for(const c of l.v){const o=(vt(e,c)-t)*i;r=Math.min(r,o),a=Math.max(a,o)}return a<=Kl*10?n:r>=-Kl*10?null:Jl(n,e,t,i,s)}function Jl(n,e,t,i,s=!0){no(n.faces.length);const r=n.faces.map(l=>R1(l,e,t,i)).filter(Boolean),a=C1(r,e,t,i,s);return!a||r.length<3?null:{faces:[...r.filter(l=>P1(l)>1e-9),a]}}const P1=n=>{let e=[0,0,0];for(let t=1;t+1<n.v.length;t++){const i=An(Ht(n.v[t],n.v[0]),Ht(n.v[t+1],n.v[0]));e=[e[0]+i[0],e[1]+i[1],e[2]+i[2]]}return on(e)/2};function L1(n,e,t,i=0){const s=Un(e);if(n.cells){const l=[],c=[];for(const o of n.cells){const d=Is(o,s,t-i/2,1),h=Is(o,s,t+i/2,-1);d&&l.push(d),h&&c.push(h)}return l.length&&c.length?[Ki(l),Ki(c)]:null}const r=Jl(n,s,t-i/2,1),a=Jl(n,s,t+i/2,-1);return r&&a?[r,a]:null}function Pi(n){let e=0;const t=[0,0,0];for(const i of n.faces)for(let s=1;s+1<i.v.length;s++){const r=i.v[0],a=i.v[s],l=i.v[s+1],c=vt(r,An(a,l))/6;e+=c;for(let o=0;o<3;o++)t[o]+=c*(r[o]+a[o]+l[o])/4}return{volume:e,center:e>1e-12?t.map(i=>i/e):[0,0,0]}}const Zl=(n,e)=>n.cells?Ki(n.cells.map(t=>Zl(t,e))):{faces:n.faces.map(t=>({...t,w:t.w-vt(t.n,e),v:t.v.map(i=>[i[0]-e[0],i[1]-e[1],i[2]-e[2],i[3],i[4]])}))};function Ko(n){const e=[];for(const t of n.faces)for(const i of t.v)e.some(s=>Math.abs(s[0]-i[0])+Math.abs(s[1]-i[1])+Math.abs(s[2]-i[2])<1e-5)||e.push([i[0],i[1],i[2]]);return e}const I1=n=>Ko(n).reduce((e,t)=>[Math.max(e[0],Math.abs(t[0])),Math.max(e[1],Math.abs(t[1])),Math.max(e[2],Math.abs(t[2]))],[0,0,0]);function Xu(n,e){let t=1e9,i=-1e9;for(const s of n.faces)for(const r of s.v){const a=vt(e,r);t=Math.min(t,a),i=Math.max(i,a)}return[t,i]}function Fr(n,e,t,i=1e9){if(t.cells){let l=null;for(const c of t.cells){const o=Fr(n,e,c,l?l.t:i);o&&(l=o)}return l}let s=1e-4,r=i,a=null;for(const l of t.faces){const c=vt(l.n,e),o=l.w-vt(l.n,n);if(Math.abs(c)<1e-9){if(o<0)return null;continue}const d=o/c;if(c<0?d>s&&(s=d,a=l):r=Math.min(r,d),s>r)return null}return a?{t:s,n:a.n,cut:a.cut}:null}const xf=(n,e)=>e.cells?Math.min(...e.cells.map(t=>xf(n,t))):Math.max(0,e.faces.reduce((t,i)=>Math.max(t,vt(i.n,n)-i.w),-1e9));function jl(n,e){if(n.cells){let r=null,a=1e18;for(const l of n.cells){const c=jl(l,e),o=(c[0]-e[0])**2+(c[1]-e[1])**2+(c[2]-e[2])**2;o<a&&(a=o,r=c)}return r}if(no(n.faces.length),n.faces.every(r=>vt(r.n,e)-r.w<=0))return e;let t=null,i=1e18;const s=r=>{const a=(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2;a<i&&(i=a,t=r)};for(const r of n.faces){const a=vt(r.n,e)-r.w;if(a<=0)continue;const l=[e[0]-r.n[0]*a,e[1]-r.n[1]*a,e[2]-r.n[2]*a];let c=!0;for(let o=0;o<r.v.length;o++){const d=r.v[o],h=r.v[(o+1)%r.v.length],f=[h[0]-d[0],h[1]-d[1],h[2]-d[2]],p=[l[0]-d[0],l[1]-d[1],l[2]-d[2]];if(vt(An(f,p),r.n)>=0)continue;c=!1;const u=Math.max(0,Math.min(1,vt(f,p)/(vt(f,f)||1)));s([d[0]+f[0]*u,d[1]+f[1]*u,d[2]+f[2]*u])}c&&s(l)}return t||e}function vf(n,e,t=16){const i=a=>[n*Math.cos(a/t*Math.PI*2),n*Math.sin(a/t*Math.PI*2)],s=[...Array(t).keys()].map(i),r=[];for(let a=0;a<t;a++){const[l,c]=[s[a],s[(a+1)%t]],o=Un([l[0]+c[0],0,l[1]+c[1]]),d=[[l[0],-e,l[1],0,0],[l[0],e,l[1],0,1],[c[0],e,c[1],1,1],[c[0],-e,c[1],1,0]];r.push({n:o,w:o[0]*l[0]+o[2]*l[1],cut:!1,v:d})}for(const a of[1,-1]){const l=s.map(([c,o])=>[c,a*e,o,0,0]);a>0&&l.reverse(),r.push({n:[0,a,0],w:e,cut:!1,v:l})}return{faces:r}}function Do(n,e,t,i,s=null){const r=[];for(const c of n.faces)if(!s||s(c))for(let o=0;o<c.v.length;o++){const d=c.v[o],h=c.v[(o+1)%c.v.length],f=vt(e,d)-t,p=vt(e,h)-t;if(f<=0&&p>=0||f>=0&&p<=0){const u=Math.abs(f-p)<1e-9?0:f/(f-p);r.push([0,1,2].map(_=>d[_]+(h[_]-d[_])*u))}}if(!r.length)return null;let a=1e9,l=-1e9;for(const c of r){const o=vt(i,c);a=Math.min(a,o),l=Math.max(l,o)}return[a,l]}const D1=(n,e,t)=>ni(n).map(i=>z1(i,e,t)).filter(i=>i.length);function z1(n,e,t){no(n.faces.length);const i=[];for(const l of n.faces)for(let c=0;c<l.v.length;c++){const o=l.v[c],d=l.v[(c+1)%l.v.length],h=vt(e,o)-t,f=vt(e,d)-t;if(h<=0==f<=0)continue;const p=h/(h-f),u=[0,1,2].map(_=>o[_]+(d[_]-o[_])*p);i.some(_=>on(Ht(_,u))<1e-4)||i.push(u)}if(i.length<3)return[];const s=[0,1,2].map(l=>i.reduce((c,o)=>c+o[l],0)/i.length),r=Un(Math.abs(e[1])<.9?An(e,[0,1,0]):An(e,[1,0,0])),a=An(e,r);return i.map(l=>{const c=Ht(l,s);return[Math.atan2(vt(c,a),vt(c,r)),l]}).sort((l,c)=>l[0]-c[0]).map(l=>l[1])}const xi=(n,e)=>[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]];function $t(n,e){const[t,i,s,r]=n,a=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-t*e[2]),c=2*(t*e[1]-i*e[0]);return[e[0]+r*a+(i*c-s*l),e[1]+r*l+(s*a-t*c),e[2]+r*c+(t*l-i*a)]}function k1(n,e,t){const i=$t(e,[1,0,0]),s=$t(e,[0,1,0]),r=$t(e,[0,0,1]),a=l=>Math.abs(i[l])*t[0]+Math.abs(s[l])*t[1]+Math.abs(r[l])*t[2];return{x0:n[0]-a(0),x1:n[0]+a(0),y0:n[1]-a(1),y1:n[1]+a(1),z0:n[2]-a(2),z1:n[2]+a(2)}}const N1=.01;async function U1({gravity:n=9.8}={}){const e=await zr(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url),t=e.default||e;await t.init();const i=new t.World({x:0,y:-n,z:0});i.integrationParameters.numSolverIterations=6;const s=new Map,r=new Map,a=new Map,l=new t.EventQueue(!0),c={x:0,y:0,z:0,w:1},o=u=>({x:u[0],y:u[1],z:u[2]}),d=u=>({x:u[0],y:u[1],z:u[2],w:u[3]});let h=0,f=null;{const u=performance.now();i.step(),h=performance.now()-u}const p={kind:"rapier",warmMs:h,addStatic(u){const _=i.createCollider(t.ColliderDesc.cuboid((u.x1-u.x0)/2,(u.y1-u.y0)/2,(u.z1-u.z0)/2).setTranslation((u.x0+u.x1)/2,(u.y0+u.y1)/2,(u.z0+u.z1)/2).setFriction(.8));_.box=u,s.set(u.id,_)},setStatic(u,_){const g=s.get(u);g&&g.setEnabled(!!_)},removeStatic(u){const _=s.get(u);_&&(i.removeCollider(_,!0),s.delete(u))},addPart(u,{fixed:_=!1,kinematic:g=!1}={}){const m=(g?t.RigidBodyDesc.kinematicPositionBased():t.RigidBodyDesc.dynamic()).setTranslation(...u.p).setCanSleep(!0).setCcdEnabled(u.mass<4||!!u.poly||Math.min(...u.h)<.03);u.q&&m.setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}),m.setLinearDamping(.05).setAngularDamping(.25);const S=i.createRigidBody(m),P=8*u.h[0]*u.h[1]*u.h[2],v=u.poly?Ko(u.poly):null;if(u.poly&&u.poly.cells){const A=Pi(u.poly).volume,D=[];for(const I of u.poly.cells){const O=t.ColliderDesc.convexHull(new Float32Array(Ko(I).flat()));O&&D.push(i.createCollider(O.setMass(u.mass*Pi(I).volume/A).setFriction(.7).setRestitution(.1),S))}return g||S.sleep(),r.set(u.id,{body:S,col:D[0],cols:D,h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly}),u.id}const w=v&&t.ColliderDesc.convexHull(new Float32Array(v.flat())),E=w||(u.shape==="cyl"?t.ColliderDesc.cylinder(u.h[1],u.h[0]):t.ColliderDesc.cuboid(...u.h));w?E.setMass(u.mass):E.setDensity(u.mass/P),E.setFriction(.7).setRestitution(.1),u.kind==="plate"&&E.setContactSkin&&E.setContactSkin(N1);const y=i.createCollider(E,S);return g||S.sleep(),r.set(u.id,{body:S,col:y,cols:[y],h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly||null}),u.id},joint(u,_,g,m,S=!0){const P=r.get(_),v=g==="world"?null:r.get(g);if(!P)return;if(!v){a.set(u,{world:!0,a:_}),P.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0);return}const w=P.body.translation(),E=v.body.translation(),y=P.body.rotation(),A=v.body.rotation(),D=$t([-y.x,-y.y,-y.z,y.w],[m[0]-w.x,m[1]-w.y,m[2]-w.z]),I=$t([-A.x,-A.y,-A.z,A.w],[m[0]-E.x,m[1]-E.y,m[2]-E.z]),O=xi([-A.x,-A.y,-A.z,A.w],[y.x,y.y,y.z,y.w]),z=t.JointData.fixed({x:D[0],y:D[1],z:D[2]},{x:0,y:0,z:0,w:1},{x:I[0],y:I[1],z:I[2]},{x:O[0],y:O[1],z:O[2],w:O[3]}),Y=i.createImpulseJoint(z,P.body,v.body,!0);S||Y.setContactsEnabled(!1),a.set(u,{j:Y,a:_,b:g})},unjoint(u){const _=a.get(u);if(_){if(a.delete(u),_.world){const g=r.get(_.a);g&&![...a.values()].some(m=>m.world&&m.a===_.a)&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp());return}i.removeImpulseJoint(_.j,!0);for(const g of[_.a,_.b]){const m=r.get(g);m&&m.body.wakeUp()}}},release(u){const _=r.get(u);_&&(_.fixed=!1,_.body.bodyType()!==t.RigidBodyType.Dynamic&&!_.held&&_.body.setBodyType(t.RigidBodyType.Dynamic,!0),_.body.wakeUp())},setKinematic(u,_,g=!1){const m=r.get(u);if(m){m.held=!!_,m.body.setBodyType(_?t.RigidBodyType.KinematicPositionBased:t.RigidBodyType.Dynamic,!0);for(const S of m.cols)S.setSensor(!!_&&g);_||m.body.wakeUp()}},moveKinematic(u,_,g){const m=r.get(u);m&&(m.body.setNextKinematicTranslation({x:_[0],y:_[1],z:_[2]}),g&&m.body.setNextKinematicRotation({x:g[0],y:g[1],z:g[2],w:g[3]}))},setPose(u,_,g,m=!0){const S=r.get(u);S&&(S.body.setTranslation({x:_[0],y:_[1],z:_[2]},!1),g&&S.body.setRotation({x:g[0],y:g[1],z:g[2],w:g[3]},!1),S.body.setLinvel({x:0,y:0,z:0},!1),S.body.setAngvel({x:0,y:0,z:0},!1),m&&S.body.bodyType()===t.RigidBodyType.Dynamic&&S.body.sleep())},impulse(u,_){const g=r.get(u);!g||g.body.bodyType()!==t.RigidBodyType.Dynamic||g.body.applyImpulse({x:_[0],y:_[1],z:_[2]},!0)},impulseAt(u,_,g){const m=r.get(u);!m||m.body.bodyType()!==t.RigidBodyType.Dynamic||m.body.applyImpulseAtPoint({x:_[0],y:_[1],z:_[2]},{x:g[0],y:g[1],z:g[2]},!0)},velocity(u,_){const g=r.get(u);g&&(g.body.setLinvel({x:_[0],y:_[1],z:_[2]},!0),g.body.wakeUp())},remove(u){const _=r.get(u);if(_){for(const[g,m]of a)(m.a===u||m.b===u)&&p.unjoint(g);i.removeRigidBody(_.body),r.delete(u)}},has:u=>r.has(u),wakeAll(){for(const u of r.values())u.body.bodyType()===t.RigidBodyType.Dynamic&&u.body.wakeUp()},setPlayer(u){const m=Math.max(.02,(u.h-.22)/2-.27),S={x:u.x,y:u.y+.22+m+.27,z:u.z};if(!f){f={body:i.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(S.x,S.y,S.z))},f.col=i.createCollider(t.ColliderDesc.capsule(m,.27).setFriction(.2).setCollisionGroups(196607),f.body),f.hh=m;return}Math.abs(f.hh-m)>.001&&(f.col.setHalfHeight(m),f.hh=m);const P=f.body.translation();Math.hypot(P.x-S.x,P.y-S.y,P.z-S.z)>.4?f.body.setTranslation(S,!0):f.body.setNextKinematicTranslation(S)},step(u){i.timestep=Math.min(1/30,u);const _=performance.now();return i.step(l),h=performance.now()-_,h},pose(u){const _=r.get(u);if(!_)return null;const g=_.body.translation(),m=_.body.rotation();return{p:[g.x,g.y,g.z],q:[m.x,m.y,m.z,m.w],sleep:_.body.isSleeping(),v:(()=>{const S=_.body.linvel();return[S.x,S.y,S.z]})()}},aabb(u){const _=r.get(u),g=_&&p.pose(u);if(!g)return null;if(!_.pts)return k1(g.p,g.q,_.h);const m={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const S of _.pts){const P=$t(g.q,S),v=g.p[0]+P[0],w=g.p[1]+P[1],E=g.p[2]+P[2];v<m.x0&&(m.x0=v),v>m.x1&&(m.x1=v),w<m.y0&&(m.y0=w),w>m.y1&&(m.y1=w),E<m.z0&&(m.z0=E),E>m.z1&&(m.z1=E)}return m},poly:u=>(r.get(u)||{}).poly||null,restsOnStatic(u){const _=r.get(u);if(!_)return!1;let g=!1,m=!1;const S=_.body.translation().y;for(const P of _.cols)i.contactPairsWith(P,v=>{const w=v.parent();!w||!w.isDynamic()?(!f||w!==f.body)&&(g=g||!w):w.translation().y<S-.01&&(m=!0)});return g&&!m},anchor(u,_){const g=r.get(u);if(!g||g.held)return;const m=g.body.bodyType(),S=m===t.RigidBodyType.Dynamic;_&&S?g.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0):!_&&!S&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp())},carry(u,_){const g=r.get(u);if(g)for(const m of g.cols)m.setCollisionGroups(_?131069:4294967295)},pointsAt(u,_,g){const m=r.get(u);return m?(m.pts||m.box||(m.box=[-1,1].flatMap(P=>[-1,1].flatMap(v=>[-1,1].map(w=>[P*m.h[0],v*m.h[1],w*m.h[2]]))))).map(P=>{const v=$t(g,P);return[_[0]+v[0],_[1]+v[1],_[2]+v[2]]}):[]},overlaps(u,_,g,m){const S=r.get(u),P=[];if(!S)return P;const v=p.pointsAt(u,_,g),w=[0,1,2].map(y=>Math.min(...v.map(A=>A[y]))),E=[0,1,2].map(y=>Math.max(...v.map(A=>A[y])));for(const[y,A]of s){const D=A.box;if(!(!D||E[0]<D.x0||w[0]>D.x1||E[1]<D.y0||w[1]>D.y1||E[2]<D.z0||w[2]>D.z1||!A.isEnabled()||!m(y)))for(const I of S.cols){const O=I.shape.contactShape(o(_),d(g),A.shape,A.translation(),c,0);O&&O.distance<0&&P.push({id:y,depth:-O.distance,n:[-O.normal1.x,-O.normal1.y,-O.normal1.z]})}}return P},bodyOverlaps(u,_,g,m){const S=r.get(u),P=[];if(!S)return P;const v=p.pointsAt(u,_,g),w=[0,1,2].map(y=>Math.min(...v.map(A=>A[y]))),E=[0,1,2].map(y=>Math.max(...v.map(A=>A[y])));for(const[y,A]of r){if(y===u||!m(y))continue;const D=p.aabb(y);if(!(!D||E[0]<D.x0||w[0]>D.x1||E[1]<D.y0||w[1]>D.y1||E[2]<D.z0||w[2]>D.z1))for(const I of A.cols){const O=S.cols.map(z=>[z,z.translationWrtParent?z.translationWrtParent():null]);for(const[z,Y]of O){const F=Y?$t(g,[Y.x,Y.y,Y.z]).map((te,ee)=>te+_[ee]):_,K=z.shape.contactShape(o(F),d(g),I.shape,I.translation(),I.rotation(),0);K&&K.distance<0&&P.push({id:y,depth:-K.distance,n:[-K.normal1.x,-K.normal1.y,-K.normal1.z]})}}}return P},thaw(u){const _=s.get(u);if(_){for(const g of _.all||[_])i.removeCollider(g,!0);s.delete(u)}},freeze(u){const _=r.get(u);if(!_)return;const g=p.pose(u);i.removeRigidBody(_.body),r.delete(u),p.addFrozen({id:u,poly:_.poly,pts:_.pts,p:g.p,q:g.q})},addFrozen(u){const _=(u.poly?ni(u.poly).map(Ko):[u.pts]).map(g=>t.ColliderDesc.convexHull(new Float32Array(g.flat()))).filter(Boolean).map(g=>i.createCollider(g.setTranslation(...u.p).setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}).setFriction(.8)));_.length&&(_[0].all=_,s.set(u.id,_[0]))},half:u=>(r.get(u)||{}).h,mass:u=>(r.get(u)||{}).mass,bodies:()=>[...r.keys()],stats(){let u=0,_=0,g=0;for(const m of r.values())m.body.bodyType()===t.RigidBodyType.Dynamic&&g++,m.body.isSleeping()?_++:u++;return{awake:u,asleep:_,total:r.size,dynamic:g,stepMs:h}},dispose(){i.free()}};return p}function F1({bounds:n,bind:e=!0}){e&&pf({PH:{g:14,gBody:9.8,squeeze:3},playerR:.3,boundsAt:()=>n,placeAt:()=>!0,roomHeight:()=>n.h,spawn:{x:0,z:0,yaw:0,pitch:0},speed:3.2});const t={boxes:[]},i=new Set,s=new Map,r=new Map;let a=0,l=null;const c=()=>({boxes:t.boxes.filter(d=>!i.has(d.id)),circles:[]}),o={kind:"box",warmMs:0,addStatic(d){t.boxes.push(d)},setStatic(d,h){h?i.delete(d):i.add(d)},addPart(d,{fixed:h=!1,kinematic:f=!1}={}){return s.set(d.id,{id:d.id,x:d.p[0],y:d.p[1],z:d.p[2],hx:d.h[0],hy:d.h[1],hz:d.h[2],vx:0,vy:0,vz:0,rest:!0,fixed:h||f,held:!1,mass:d.mass,h:d.h,q:d.q||[0,0,0,1]}),d.id},joint(d,h,f){r.set(d,{a:h,b:f});const p=s.get(h);p&&(p.fixed=!0);const u=f!=="world"&&s.get(f);u&&(u.fixed=!0)},unjoint(d){r.delete(d)},release(d){const h=s.get(d);h&&!h.held&&(h.fixed=!1,h.rest=!1)},setKinematic(d,h){const f=s.get(d);f&&(f.held=!!h,f.fixed=!!h,h||(f.rest=!1))},moveKinematic(d,h,f){const p=s.get(d);p&&(p.x=h[0],p.y=h[1],p.z=h[2],f&&(p.q=f))},setPose(d,h,f){const p=s.get(d);p&&(p.x=h[0],p.y=h[1],p.z=h[2],f&&(p.q=f),p.vx=p.vy=p.vz=0,p.rest=!0)},impulse(d,h){const f=s.get(d);if(!f||f.fixed)return;const p=f.mass||1;f.vx+=h[0]/p,f.vy+=h[1]/p,f.vz+=h[2]/p,f.rest=!1},impulseAt(d,h){o.impulse(d,h)},velocity(d,h){const f=s.get(d);f&&(f.vx=h[0],f.vy=h[1],f.vz=h[2],f.rest=!1)},remove(d){s.delete(d);for(const[h,f]of r)(f.a===d||f.b===d)&&r.delete(h)},has:d=>s.has(d),poly:()=>null,restsOnStatic:()=>!1,freeze(){},addFrozen(){},thaw(){},carry(){},anchor(){},pointsAt(d,h){const f=s.get(d);return f?[-1,1].flatMap(p=>[-1,1].flatMap(u=>[-1,1].map(_=>[h[0]+p*f.hx,h[1]+u*f.hy,h[2]+_*f.hz]))):[]},bodyOverlaps(){return[]},overlaps(d,h,f,p){const u=s.get(d),_=[];if(!u)return _;for(const g of t.boxes){if(i.has(g.id)||!p(g.id))continue;const m=[[h[0]+u.hx-g.x0,[-1,0,0]],[g.x1-h[0]+u.hx,[1,0,0]],[h[1]+u.hy-g.y0,[0,-1,0]],[g.y1-h[1]+u.hy,[0,1,0]],[h[2]+u.hz-g.z0,[0,0,-1]],[g.z1-h[2]+u.hz,[0,0,1]]].sort((S,P)=>S[0]-P[0])[0];m[0]>0&&_.push({id:g.id,depth:m[0],n:m[1]})}return _},wakeAll(){for(const d of s.values())d.fixed||(d.rest=!1)},setPlayer(d){l={x0:d.x-.27,x1:d.x+.27,z0:d.z-.27,z1:d.z+.27,y0:d.y+.22,y1:d.y+d.h}},step(d){const h=performance.now(),f=c(),p=[...s.values()],u=p.map(Du),_=l?[l]:[];for(let g=0;g<p.length;g++){const m=p[g];m.fixed||m.rest||(Vv(m,f,Math.min(1/30,d),u.filter((S,P)=>P!==g).concat(_)),u[g]=Du(m))}return a=performance.now()-h,a},pose(d){const h=s.get(d);return h?{p:[h.x,h.y,h.z],q:h.q,sleep:h.rest||h.fixed,v:[h.vx,h.vy,h.vz]}:null},aabb(d){const h=s.get(d);return h?{x0:h.x-h.hx,x1:h.x+h.hx,y0:h.y-h.hy,y1:h.y+h.hy,z0:h.z-h.hz,z1:h.z+h.hz}:null},half:d=>(s.get(d)||{}).h,mass:d=>(s.get(d)||{}).mass,bodies:()=>[...s.keys()],stats(){let d=0,h=0,f=0;for(const p of s.values())p.fixed||f++,p.rest||p.fixed?h++:d++;return{awake:d,asleep:h,total:s.size,dynamic:f,stepMs:a}},dispose(){}};return o}async function O1(n,e={}){return n==="box"?F1(e):U1(e)}function B1({panels:n=m1,cyc:e=()=>0}={}){const t=new Map(n.map(l=>[l.id,l])),i=new Map,s=()=>({fx:["bolt","bolt","bolt","bolt"],cut:[0,0,0,0],plate:"on",weld:0,seamCyc:-1,dirty:!1}),r=l=>t.has(l)?(i.has(l)||i.set(l,s()),i.get(l)):null,a=l=>l.cut.every(c=>c>=1);return{has:l=>t.has(l),cut(l,c,o){const d=r(l);return!d||d.plate!=="on"||c<0||c>3||d.cut[c]>=1?null:(d.cut[c]=Math.min(1,d.cut[c]+o/rn.boltCut),d.cut[c])},loose:l=>{const c=r(l);return!!c&&c.plate==="on"&&a(c)},take(l){const c=r(l);return!c||c.plate!=="on"||!a(c)?!1:(c.plate="off",c.weld=0,c.dirty=!0,!0)},seatable(l,c){const o=r(l),d=t.get(l);if(!o||o.plate!=="off"||!c)return!1;const h=wc[d.face],f=[c[0]-d.x,c[1]-d.y,c[2]-d.z],p=f[0]*h[0]+f[1]*h[1]+f[2]*h[2];return Math.hypot(f[0]-p*h[0],f[1]-p*h[1],f[2]-p*h[2])<rn.seat&&p>-.05&&p<rn.seatOut},blocked(l,c=[]){const o=t.get(l);if(!o)return"";const d=ga(o),h=(c||[]).find(f=>f.x1>d.x0&&f.x0<d.x1&&f.y1>d.y0&&f.y0<d.y1&&f.z1>d.z0&&f.z0<d.z1);return h?h.id||"plot":""},seat(l,c,o=[]){const d=r(l);return!d||!this.seatable(l,c)||this.blocked(l,o)?!1:(d.plate="seat",d.weld=0,!0)},unseat(l){const c=r(l);return!c||c.plate!=="seat"?!1:(c.plate="off",c.weld=0,!0)},weld(l,c){const o=r(l);return!o||o.plate!=="seat"?null:(o.weld=Math.min(1,o.weld+c/rn.weld),o.weld>=1&&(o.plate="on",o.fx=["weld","weld","weld","weld"],o.cut=[0,0,0,0],o.seamCyc=e(),o.dirty=!0),o.weld)},view(l){const c=r(l);if(!c)return null;const o=c.fx[0]==="weld"?c.seamCyc===e()?1:2:0;return{bolts:c.cut.map(d=>d>=1?1:0),fx:c.fx.slice(),plate:c.plate==="off"?"off":"on",seated:c.plate==="seat",weld:+c.weld.toFixed(2),seam:o}},open:l=>{const c=r(l);return!!c&&c.plate==="off"},load(l){for(const[c,o,d]of l||[]){const h=r(c);!h||h.dirty||(o==="off"?(h.plate="off",h.cut=[1,1,1,1]):(h.plate="on",h.cut=[0,0,0,0],d>=0&&(h.fx=["weld","weld","weld","weld"],h.seamCyc=d)))}},shared(){const l=[];for(const[c,o]of i)o.dirty&&(l.push([c,o.plate==="off"?"off":"on"]),o.dirty=!1);return l},state:()=>[...i].map(([l,c])=>({id:l,...c}))}}const qu=.08,us=.75,_f=n=>[-n[0],-n[1],-n[2],n[3]];function H1(n,e,t,i,s,r){const a=_f(i),l=$t(a,[n-t[0],-t[1],e-t[2]]),c=$t(a,[0,1,0]);let o=-1e9,d=1e9;const h=(f,p)=>{const u=f[0]*c[0]+f[1]*c[1]+f[2]*c[2],_=f[0]*l[0]+f[1]*l[1]+f[2]*l[2]-p;if(Math.abs(u)<1e-9)return _<=1e-9;const g=-_/u;return u>0?d=Math.min(d,g):o=Math.max(o,g),o<=d};if(r){for(const f of r)if(!h(f.n,f.w))return null}else for(let f=0;f<3;f++){const p=[0,0,0];if(p[f]=1,!h(p,s[f])||(p[f]=-1,!h(p,s[f])))return null}return d-o>1e-4?[o,d]:null}const G1=n=>{for(const e of[[1,0,0],[0,1,0],[0,0,1]]){const t=$t(n,e);if(Math.max(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]))<.9995)return!1}return!0};function Ql(n,e,t,i,s,r,a=null){if(a&&a.cells){const g=[];for(const m of a.cells)g.push(...Ql(n,e,t,i,s,r,m.faces));return g}if(i.x0>s+us||i.x1<s-us||i.z0>r+us||i.z1<r-us)return[];if(!a&&G1(e.q))return[{...i,id:n}];const l=[],c=Math.max(i.x0,s-us),o=Math.min(i.x1,s+us),d=Math.max(i.z0,r-us),h=Math.min(i.z1,r+us),f=Math.max(1,Math.ceil((o-c)/qu)),p=Math.max(1,Math.ceil((h-d)/qu)),u=(o-c)/f,_=(h-d)/p;for(let g=0;g<f;g++)for(let m=0;m<p;m++){const S=H1(c+(g+.5)*u,d+(m+.5)*_,e.p,e.q,t,a);if(!S)continue;const P=l[l.length-1];if(P&&P.i===g&&P.k===m-1&&Math.abs(P.y0-S[0])<.004&&Math.abs(P.y1-S[1])<.004){P.z1=d+(m+1)*_,P.k=m;continue}l.push({x0:c+g*u,x1:c+(g+1)*u,z0:d+m*_,z1:d+(m+1)*_,y0:S[0],y1:S[1],id:n,i:g,k:m})}return l}function ec(n,e,t,i=null){const s=$t(_f(e.q),[n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2]]);if(i&&i.cells)return Math.min(...i.cells.map(r=>ec(n,e,t,r.faces)));if(i){let r=-1e9;for(const a of i)r=Math.max(r,a.n[0]*s[0]+a.n[1]*s[1]+a.n[2]*s[2]-a.w);return Math.max(0,r)}return Math.hypot(...[0,1,2].map(r=>Math.max(0,Math.abs(s[r])-t[r])))}const V1={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1]},Ts={slop:.004,deep:.05,small:.12,give:.004},$u=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function W1({S:n,C:e,phys:t,mut:i,ev:s}){const[r,a,l]=e.size,c=.4;let o=new Map(e.statics.map(z=>[z.id,z]));const d=()=>{o=new Map(e.statics.map(z=>[z.id,z]))},h=z=>z.kind==="wall"?V1[z.side]:z.kind==="floor"?[0,1,0]:z.kind==="ceil"?[0,-1,0]:null,f=z=>z.side==="W"?0:z.side==="E"?-r:z.side==="S"?0:z.side==="N"?-l:z.kind==="floor"?0:-a,p=z=>z&&z.kind!=="note"&&!(z.kind==="glass"&&(n.windows.get(z.id)||{}).broken)&&!(z.kind==="door"&&(n.doors.get(z.door)||{}).open>.5),u=(z,Y,F,K,te,ee)=>z==="W"?[-ee,0,K,te,Y,F]:z==="E"?[r,r+ee,K,te,Y,F]:z==="S"?[Y,F,K,te,-ee,0]:[Y,F,K,te,l,l+ee],_=(z,Y)=>z[0]>=Y[0]&&z[0]<=Y[1]&&z[1]>=Y[2]&&z[1]<=Y[3]&&z[2]>=Y[4]&&z[2]<=Y[5],g=z=>z[0]>=0&&z[0]<=r&&z[1]>=0&&z[1]<=a&&z[2]>=0&&z[2]<=l;function m(z,Y=!1){if(g(z))return!0;for(const F of e.voids||[])if(z[0]>F.x0-.02&&z[0]<F.x1+.02&&z[1]>F.y0-.02&&z[1]<F.y1+.02&&z[2]>F.z0-.02&&z[2]<F.z1+.02)return!0;for(const F of e.openNiches||[])if(z[0]>F.x0-.02&&z[0]<F.x1+.02&&z[1]>F.y0-.02&&z[1]<F.y1+.02&&z[2]>F.z0-.02&&z[2]<F.z1+.02)return!0;for(const F of e.portals){const K=n.doors.get(F.id);if(!(Y&&K&&K.open<=.5&&!K.cut)&&_(z,u(F.side,F.a0,F.a1,F.y0-.05,F.y1+.3,c+1.6)))return!0}for(const F of n.windows.values())if(F.broken&&_(z,u(F.side,F.a0,F.a1,F.y0,F.y1,9)))return!0;for(const F of e.hatches)if((n.hatchOpen.get(F.id)||0)>0&&z[0]>F.x0&&z[0]<F.x1&&z[2]>F.z0&&z[2]<F.z1&&z[1]<.05)return!0;return!1}function S(z,Y=p,F=null,K=null){const te=[0,0,0];for(let ee=0;ee<8;ee++){let Ie=null,ae=Ts.slop;for(const Me of z){const be=[Me.p[0]+te[0],Me.p[1]+te[1],Me.p[2]+te[2]];for(const xe of t.overlaps(Me.id,be,Me.q,Ue=>Y(o.get(Ue)))){const Ue=o.get(xe.id),de=h(Ue);let Fe=xe.n,He=xe.depth;if(de&&(He>Ts.small||$u(Fe,de)<-.2)){Fe=de,He=0;const We=f(Ue);for(const Xe of t.pointsAt(Me.id,be,Me.q))He=Math.max(He,We-$u(de,Xe))}He>ae&&(ae=He,Ie=Fe)}if(F&&t.bodyOverlaps)for(const xe of t.bodyOverlaps(Me.id,be,Me.q,F)){const Ue=xe.depth-(K&&K.get(xe.id)||0)-Ts.give;Ue>ae&&(ae=Ue,Ie=xe.n)}}if(!Ie)break;for(let Me=0;Me<3;Me++)te[Me]+=Ie[Me]*(ae+.001)}return te}function P(z,Y,F=null){let K=0;for(const te of z){for(const ee of t.overlaps(te.id,te.p,te.q,Ie=>p(o.get(Ie))))K=Math.max(K,ee.depth);if(Y&&t.bodyOverlaps)for(const ee of t.bodyOverlaps(te.id,te.p,te.q,Y))K=Math.max(K,ee.depth-(F&&F.get(ee.id)||0)-Ts.give)}return K}function v(z,Y){const F=z[0];if(m(F.p,Y))return[0,0,0];const K={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};for(const ee of z)for(const Ie of t.pointsAt(ee.id,ee.p,ee.q))for(let ae=0;ae<3;ae++)K.lo[ae]=Math.min(K.lo[ae],Ie[ae]),K.hi[ae]=Math.max(K.hi[ae],Ie[ae]);const te=[r,a,l];return[0,1,2].map(ee=>K.hi[ee]-K.lo[ee]>=te[ee]?te[ee]/2-(K.lo[ee]+K.hi[ee])/2:K.lo[ee]<.003?.003-K.lo[ee]:K.hi[ee]>te[ee]-.003?te[ee]-.003-K.hi[ee]:0)}const w=z=>z.filter(Y=>t.has(Y)).map(Y=>{const F=t.pose(Y);return{id:Y,p:F.p,q:F.q}}),E=(z,Y)=>z.map(F=>({...F,p:F.p.map((K,te)=>K+Y[te])})),y=(z,Y)=>z.map((F,K)=>F+Y[K]);let A={id:null,cur:new Map};function D(z,Y){if(i.has("noeject"))return Y;const F=w(z),K=F[0],te=E(F,[0,1,2].map(We=>Y[We]-K.p[We]));let ee=null;if(!i.has("ghostplate")&&t.bodyOverlaps){const We=Ze=>!z.includes(Ze),Xe=new Map;for(const Ze of F)for(const ft of t.bodyOverlaps(Ze.id,Ze.p,Ze.q,We))Xe.set(ft.id,Math.max(Xe.get(ft.id)||0,ft.depth));if(A.id!==K.id)A={id:K.id,cur:new Map(Xe),stuck:new Map};else for(const[Ze,ft]of A.cur)A.cur.set(Ze,Math.min(ft,Xe.get(Ze)||0));for(const[Ze,ft]of A.stuck)ft<=1?A.stuck.delete(Ze):A.stuck.set(Ze,ft-1);for(const[Ze,ft]of Xe)ft-(A.cur.get(Ze)||0)>Ts.give&&A.stuck.set(Ze,30);A.stuck.size&&(ee=Ze=>A.stuck.has(Ze))}const Ie=A.cur;let ae=v(te,!0);ae=y(ae,S(E(te,ae),p,ee,Ie));const Me=[0,1,2].map(We=>Y[We]+ae[We]),be=P(E(te,ae),ee,Ie),xe=P(F,ee,Ie),Ue=Math.max(Ts.slop*2,xe+1e-4);if(be<=Ue)return Me;let de=0,Fe=1;const He=[0,1,2].map(We=>Me[We]-K.p[We]);for(let We=0;We<6;We++){const Xe=(de+Fe)/2;P(E(F,He.map(Ze=>Ze*Xe)),ee,Ie)<=Ue?de=Xe:Fe=Xe}return[0,1,2].map(We=>K.p[We]+He[We]*de)}function I(z,Y){if(i.has("noeject"))return 0;const F=w(z);if(!F.length)return 0;const K=v(F,!1),te=Math.hypot(...K)>0,ee=y(K,S(E(F,K))),Ie=Math.hypot(...ee);if(Ie<.002)return 0;for(const ae of F)t.setPose(ae.id,y(ae.p,ee),ae.q,!1);return(te||Ie>Ts.deep)&&s("returned",{id:F[0].id,why:Y,d:+Ie.toFixed(3)}),Ie}function O(z){const Y=t.pose(z);if(!Y)return 0;if(!m(Y.p))return 9;const F=t.aabb(z);if(F.x0>0&&F.y0>-.01&&F.z0>0&&F.x1<r&&F.y1<a&&F.z1<l)return 0;let K=0;for(const te of t.overlaps(z,Y.p,Y.q,ee=>{const Ie=o.get(ee);return!!Ie&&!!h(Ie)}))K=Math.max(K,te.depth);return K}return{hold:D,eject:I,depth:O,allowed:m,refresh:d}}const ri={cell:.5,gap:.01,t:.012,inset:.07,depth:.28,hull:.1,bolt:.075,mass:9},_r={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1],F:[0,1,0],C:[0,-1,0]},Yu={W:"+x",E:"-x",S:"+z",N:"-z",F:"+y",C:"-y"},X1=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function q1(n){const[e,t,i]=n.size,s=ri.cell,r=[],a=new Set([...n.outer||[],...n.windows.map(l=>l.side)]);for(const l of["W","E","S","N","F","C"]){const c="WESN".includes(l),o=l==="W"||l==="E"?i:e,d=c?t:i,h=Math.floor(o/s+1e-6),f=Math.floor(d/s+1e-6),p=new Uint8Array(h*f),u=(g,m,S,P)=>{for(let v=Math.max(0,Math.floor(g/s+.001));v<Math.min(h,Math.ceil(m/s-.001));v++)for(let w=Math.max(0,Math.floor(S/s+.001));w<Math.min(f,Math.ceil(P/s-.001));w++)p[v*f+w]=1},_=g=>l==="W"||l==="E"?[g.z0,g.z1,g.y0,g.y1]:c?[g.x0,g.x1,g.y0,g.y1]:[g.x0,g.x1,g.z0,g.z1];if(c)for(const g of n.holes)g.side===l&&u(g.a0-.13,g.a1+.13,Math.max(0,g.y0-.13),g.y1+.13);for(const g of n.statics){if(["floor","ceil","wall","stub","door","glass","note"].includes(g.kind))continue;({W:g.x0<.12,E:g.x1>e-.12,S:g.z0<.12,N:g.z1>i-.12,F:g.y0<.12,C:g.y1>t-.12})[l]&&u(..._(g))}for(const g of n.parts)if(["monitor","side"].includes(g.kind)){const m={x0:g.p[0]-g.h[0],x1:g.p[0]+g.h[0],y0:g.p[1]-g.h[1],y1:g.p[1]+g.h[1],z0:g.p[2]-g.h[2],z1:g.p[2]+g.h[2]};({W:m.x0<.12,E:m.x1>e-.12,S:m.z0<.12,N:m.z1>i-.12,F:m.y0<.12,C:m.y1>t-.12})[l]&&u(..._(m))}for(const g of n.panels)if(g.face===Yu[l]){const m=l==="W"||l==="E"?[g.z,g.y]:c?[g.x,g.y]:[g.x,g.z];u(m[0]-.24,m[0]+.24,m[1]-.24,m[1]+.24)}if(l==="F")for(const g of n.hatches)u(g.x0-.05,g.x1+.05,g.z0-.05,g.z1+.05);if(l==="C")for(const g of n.fixtures)u(g.x-g.w/2-.05,g.x+g.w/2+.05,g.z-g.l/2-.05,g.z+g.l/2+.05);for(const[g,m]of[[2,2],[2,1],[1,2],[1,1]])for(let S=0;S+g<=h;S++)for(let P=0;P+m<=f;P++){let v=!0;for(let z=0;z<g&&v;z++)for(let Y=0;Y<m;Y++)if(p[(S+z)*f+P+Y]){v=!1;break}if(!v||g===2&&S%2||m===2&&P%2)continue;for(let z=0;z<g;z++)for(let Y=0;Y<m;Y++)p[(S+z)*f+P+Y]=1;const w=S*s,E=(S+g)*s,y=P*s,A=(P+m)*s,D=(w+E)/2,I=(y+A)/2,O={id:`t${l.toLowerCase()}${S}_${P}`,tile:!0,room:n.id,side:l,face:Yu[l],u0:w,u1:E,v0:y,v1:A,depth:l==="C"?.2:ri.depth,outer:c&&a.has(l)};if([O.x,O.y,O.z]={W:[0,I,D],E:[e,I,D],S:[D,I,0],N:[D,I,i],F:[D,0,I],C:[D,t,I]}[l],r.push(O),O.outer){const z=_r[l],Y={...O,id:O.id+".hull",hull:!0,tileOf:O.id,depth:ri.hull,u0:w+.04,u1:E-.04,v0:y+.04,v1:A-.04};Y.x-=z[0]*O.depth,Y.z-=z[2]*O.depth,r.push(Y)}}}return r}const ar=n=>_r[n.side];function Ls(n,e,t,i=0){const s=_r[n.side],r=[n.x,n.y,n.z],a={},[l,c]=n.side==="W"||n.side==="E"?["z","y"]:"SN".includes(n.side)?["x","y"]:["x","z"];return["x","y","z"].forEach((o,d)=>{if(s[d]){const h=r[d]+s[d]*e,f=r[d]+s[d]*t;a[o+"0"]=Math.min(h,f),a[o+"1"]=Math.max(h,f)}}),a[l+"0"]=n.u0+i,a[l+"1"]=n.u1-i,a[c+"0"]=n.v0+i,a[c+"1"]=n.v1-i,a}const da=n=>n.hull?Ls(n,-.14,.001):Ls(n,-n.depth,0,.03);function Jo(n,e){const t=_r[n.side],i=[[0,0],[1,0],[1,1],[0,1]][e],s=ri.inset,r=i[0]?n.u1-s:n.u0+s,a=i[1]?n.v1-s:n.v0+s,l=n.hull?.012:.02;return{W:[n.x,a,r],E:[n.x,a,r],S:[r,a,n.z],N:[r,a,n.z],F:[r,n.y,a],C:[r,n.y,a]}[n.side].map((o,d)=>o+t[d]*l)}const Zo=n=>{const e=_r[n.side],t=(n.u1-n.u0)/2-ri.gap,i=(n.v1-n.v0)/2-ri.gap;return e[1]?[t,ri.t,i]:e[0]?[ri.t,i,t]:[t,i,ri.t]};function $1(n,e=!1){if(n.hull)return[];const t=X1(n.id+n.room),i=_r[n.side],s=n.u1-n.u0-.1,r=n.v1-n.v0-.1,a=(n.u0+n.u1)/2,l=(n.v0+n.v1)/2,c=[],o=!i[1],d=(g,m,S)=>({W:[n.x,m,g],E:[n.x,m,g],S:[g,m,n.z],N:[g,m,n.z],F:[g,n.y,m],C:[g,n.y,m]})[n.side].map((P,v)=>P-i[v]*S),h=(g,m,S)=>i[1]?[g,S,m]:i[0]?[S,m,g]:[g,m,S],f=(g,m,S,P,v,w,E,y,A,D,I)=>{const O=d(S,P,v),z=h(w,E,y),Y=w>=E;c.push({part:{id:`${n.id}.${g}`,prefab:n.id,fill:!0,kind:m,shape:I?"hull":"box",poly:I,h:z,p:O,yaw:0,mass:A,free:!1,mat:D},clips:[-1,1].map(F=>d(S+(Y?F*w*.8:0),P+(Y?0:F*E*.8),v-y*.9))})},p=n.depth;f("pad","pad",a,l,p-.035,s/2,r/2,.025,1.2,"pad");const u=(g,m,S,P,v,w,E,y)=>{const A=vf(w,v/2,8),D=E?i[1]?2:1:n.side==="W"||n.side==="E"?2:0,I=z=>D===1?z:D===0?[z[1],z[0],z[2],...z.slice(3)]:[z[0],z[2],z[1],...z.slice(3)],O={faces:A.faces.map(z=>({n:I(z.n),w:z.w,cut:!1,v:D===1?z.v:z.v.map(I).reverse()}))};f(g,"tube",m,S,P,E?w:v/2,E?v/2:w,w,2+v,y,O)};if(e)return c;const _=Math.min(.075,p-.1);return o?(u("tube0",a-s*.3,l,_,r,.04,!0,"copper"),t>.45&&u("tube1",a-s*.3+.13,l,_,r,.028,!0,"steel"),t<.35?f("jbox","jbox",a+s*.18,l+r*.1,_,Math.min(.13,s/4),Math.min(.16,r/4),.05,2.5,"yellow"):f("tray","tray",a+s*.2,l,_,.09,r/2,.025,2,"steelDark")):(f("tray","tray",a,l-r*.22,_,s/2,.08,.02,2,"steelDark"),u("tube0",a,l+r*.2,_,s,.04,!1,t>.5?"copper":"steel"),t<.3&&f("jbox","jbox",a+s*.22,l,Math.min(_+.02,p-.09),.1,.1,.04,2.5,"yellow")),c}const Cs={mass:6,strength:.5,hit:3.4,seat:.4,shards:9,t:.004};function Y1({S:n,C:e,room:t,phys:i,ev:s,mut:r,cutter:a}){if(n.screens=new Map,i.kind==="rapier")for(const p of e.screenBoxes||[])n.screens.set(p.id,{id:p.id,side:p.side,p:[(p.x0+p.x1)/2,(p.y0+p.y1)/2,(p.z0+p.z1)/2],broken:!1,v:[0,0,0],n:0});const l=p=>a.jointsOf(p).some(u=>u.kind==="mount"),c=p=>{const u=n.screens.get(p);return!u||l(p)&&!u.broken};function o(p){const u=i.half(p.id),_=[0,1,2].sort((I,O)=>u[I]-u[O]),g=_[0],m=_[2]===1?_[1]:_[2],S=m===1?_[1]:1,P=u[m]*.94,v=u[S]*.9,w=[P*.12,-v*.08],E=[],y={W:1,E:-1,S:1,N:-1}[p.side]||1,A=[],D=Cs.shards;for(let I=0;I<D;I++){const O=(I+.35*Math.sin(I*7.3))/D*Math.PI*2,z=Math.min(P/Math.max(1e-6,Math.abs(Math.cos(O))),v/Math.max(1e-6,Math.abs(Math.sin(O))));A.push([Math.cos(O)*z,Math.sin(O)*z])}for(let I=0;I<D;I++){const O=A[I],z=A[(I+1)%D],Y=[w,O,z],F=(Me,be)=>{const xe=[0,0,0];return xe[m]=Me[0],xe[S]=Me[1],xe[g]=y*(u[g]+.004)+be,xe},K=[],te=Me=>{const be=Me[1].map((He,We)=>He-Me[0][We]),xe=Me[2].map((He,We)=>He-Me[0][We]),Ue=[be[1]*xe[2]-be[2]*xe[1],be[2]*xe[0]-be[0]*xe[2],be[0]*xe[1]-be[1]*xe[0]],de=Math.hypot(...Ue)||1,Fe=Ue.map(He=>He/de);K.push({n:Fe,w:Fe[0]*Me[0][0]+Fe[1]*Me[0][1]+Fe[2]*Me[0][2],cut:!1,v:Me.map(He=>[...He,0,0])})},ee=Y.map(Me=>F(Me,-.004)),Ie=Y.map(Me=>F(Me,Cs.t)),ae=[...ee,...Ie].reduce((Me,be)=>Me.map((xe,Ue)=>xe+be[Ue]/6),[0,0,0]);for(const Me of[[...ee],[...Ie],...[0,1,2].map(be=>[ee[be],ee[(be+1)%3],Ie[(be+1)%3],Ie[be]])]){const be=Me.slice(),xe=be[1].map((He,We)=>He-be[0][We]),Ue=be[2].map((He,We)=>He-be[0][We]),de=[xe[1]*Ue[2]-xe[2]*Ue[1],xe[2]*Ue[0]-xe[0]*Ue[2],xe[0]*Ue[1]-xe[1]*Ue[0]],Fe=be[0].map((He,We)=>He-ae[We]);de[0]*Fe[0]+de[1]*Fe[1]+de[2]*Fe[2]<0&&be.reverse(),te(be)}E.push({faces:K})}return E}function d(p,u=[0,0,0]){const _=n.screens.get(p);if(!_||_.broken||r.has("noshatter"))return!1;_.broken=!0;const g=i.pose(p),m=a.addShards(p,o(_),g,u,`${p}.glass`);return s("shatter",{id:p,shards:m}),!0}function h(){for(const[p,u]of n.screens){if(!i.has(p))continue;const _=i.pose(p),g=Math.hypot(_.v[0]-u.v[0],_.v[1]-u.v[1],_.v[2]-u.v[2]),m=u.v;if(u.v=_.v.slice(),u.calm>0){u.calm--;continue}n.held!==p&&!l(p)&&g>Cs.hit&&d(p,m)}}function f(p){const u=n.screens.get(p);if(!u||l(p))return!1;const _=i.pose(p);if(Math.hypot(..._.p.map((S,P)=>S-u.p[P]))>Cs.seat)return!1;i.setPose(p,u.p,[0,0,0,1],!1);const g={id:`mount:${p}.${++u.n}`,prefab:p,a:p,b:"world",at:u.p.slice(),la:[0,0,0],strength:Cs.strength,kind:"mount"};n.joints.set(g.id,g),i.joint(g.id,g.a,"world",g.at);const m={...g,id:`mount:${p}.h${u.n}`,kind:"hook"};return n.joints.set(m.id,m),i.joint(m.id,m.a,"world",m.at),s("monitor_seat",{id:p,works:!u.broken}),!0}return{mounted:l,on:c,shatter:d,step:h,seat:f,calm:p=>{const u=n.screens.get(p);u&&(u.calm=3)},snapshot:()=>[...n.screens].map(([p,u])=>[p,u.broken,u.n]),restore:p=>{for(const[u,_,g]of p||[]){const m=n.screens.get(u);m&&(m.broken=_,m.n=g)}}}}const Ii=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),Ni=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function Ds(n,e){if(n.length<3)return n.slice();const t=n[0],i=n[n.length-1],s=Ni(t,i);let r=0,a=0;for(let l=1;l<n.length-1;l++){const c=s<1e-6?Ni(n[l],t):Math.abs(Ii(t,i,n[l]))/s;c>r&&(r=c,a=l)}return r<=e?[t,i]:[...Ds(n.slice(0,a+1),e).slice(0,-1),...Ds(n.slice(a),e)]}function K1(n,e,t){let i=0,s=0;for(let r=1;r<n.length;r++){const a=Ni(n[r],n[0]);a>s&&(s=a,i=r)}for(let r=e;;r*=1.35){const a=[...Ds(n.slice(0,i+1),r).slice(0,-1),...Ds([...n.slice(i),n[0]],r).slice(0,-1)];if(a.length<=t||r>1)return a}}const yf=(n,e,t,i)=>{const s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],a=s[0]*r[1]-s[1]*r[0];if(Math.abs(a)<1e-12)return null;const l=[t[0]-n[0],t[1]-n[1]],c=(l[0]*r[1]-l[1]*r[0])/a,o=(l[0]*s[1]-l[1]*s[0])/a;return c>1e-9&&c<1-1e-9&&o>1e-9&&o<1-1e-9?{t:c,u:o,p:[n[0]+s[0]*c,n[1]+s[1]*c]}:null},_i=n=>{let e=0;for(let t=0;t<n.length;t++){const i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-i[1]*s[0]}return e/2},bf=n=>{for(let e=0;e<n.length;e++)for(let t=e+2;t<n.length;t++)if(!(e===0&&t===n.length-1)&&yf(n[e],n[(e+1)%n.length],n[t],n[(t+1)%n.length]))return!1;return!0},pi={tol:.014,straight:.025,close:.08,minArea:.0036,minLen:.28,max:10,flat:.1};function J1(n){const e=n.length,t=n.slice(1).reduce((r,a,l)=>r+Ni(a,n[l]),0);for(let r=0;r<e-1;r++)for(let a=r+2;a<e-1;a++){const l=yf(n[r],n[r+1],n[a],n[a+1]);if(!l)continue;const c=[l.p,...n.slice(r+1,a+1)];if(Math.abs(_i(c))>pi.minArea)return Ku(c)}if(t>pi.minLen&&Ni(n[0],n[e-1])<Math.max(.05,Math.min(pi.close,t*.12))&&Math.abs(_i(n))>pi.minArea)return Ku(n);let i=pi.tol,s=Ds(n,i);if(Ds(n,Math.max(pi.straight,t*.035)).length===2)return{kind:"line",pts:[n[0],n[e-1]]};for(;s.length>pi.max;)i*=1.35,s=Ds(n,i);return{kind:"open",pts:s}}function Ku(n){let e=K1(n,pi.tol,pi.max);if(e=e.filter((r,a)=>Ni(r,e[(a+1)%e.length])>.02),e.length<3||Math.abs(_i(e))<pi.minArea||!bf(e))return{kind:"bad",pts:e,why:"контур"};const t=Math.sqrt(Math.abs(_i(n)/_i(e))),i=e.reduce((r,a)=>[r[0]+a[0]/e.length,r[1]+a[1]/e.length],[0,0]),s=e.map(r=>[i[0]+(r[0]-i[0])*t,i[1]+(r[1]-i[1])*t]);return{kind:"loop",pts:_i(s)<0?s.reverse():s}}function Z1(n){const t=(f,p)=>{const u=Ni(f,p)||1;return[(p[0]-f[0])/u,(p[1]-f[1])/u]},i=n.length,s=t(n[1],n[0]),r=t(n[i-2],n[i-1]),a=[[n[0][0]+s[0]*12,n[0][1]+s[1]*12],...n,[n[i-1][0]+r[0]*12,n[i-1][1]+r[1]*12]],l=a.slice(1).map(()=>!0);let c=Math.atan2(r[1],r[0]),o=Math.atan2(s[1],s[0]);for(;o<=c+1e-6;)o+=Math.PI*2;const d=n.reduce((f,p)=>[f[0]+p[0]/i,f[1]+p[1]/i],[0,0]),h=Math.max(1,Math.ceil((o-c)/.8));for(let f=1;f<h;f++){const p=c+(o-c)*f/h;a.push([d[0]+Math.cos(p)*12*1.4,d[1]+Math.sin(p)*12*1.4]),l.push(!1)}return l.push(!1),bf(a)&&_i(a)>0?{pts:a,real:l}:null}function j1(n,e){const t=n.length,i=[...Array(t).keys()],s=[],r=(c,o)=>o===(c+1)%t?e[c]:!1;let a=0;for(;i.length>3&&a++<400;){let c=-1,o=-1;for(let d=0;d<i.length;d++){const h=n[i[(d+i.length-1)%i.length]],f=n[i[d]],p=n[i[(d+1)%i.length]],u=Ii(h,f,p);if(u<=1e-12||i.some(m=>{const S=n[m];return S!==h&&S!==f&&S!==p&&Ii(h,f,S)>=-1e-12&&Ii(f,p,S)>=-1e-12&&Ii(p,h,S)>=-1e-12}))continue;const _=Ni(h,f)+Ni(f,p)+Ni(p,h),g=u/(_*_);g>o&&(o=g,c=d)}if(c<0)return null;s.push([i[(c+i.length-1)%i.length],i[c],i[(c+1)%i.length]]),i.splice(c,1)}s.push(i.slice());let l=s;for(let c=!0;c;){c=!1;for(let o=0;o<l.length&&!c;o++)for(let d=o+1;d<l.length&&!c;d++)for(let h=0;h<l[o].length&&!c;h++){const f=l[o][h],p=l[o][(h+1)%l[o].length],u=l[d].findIndex((S,P)=>S===p&&l[d][(P+1)%l[d].length]===f);if(u<0)continue;const _=[...l[o].slice(h+1),...l[o].slice(0,h+1)],g=[...l[d].slice(u+1),...l[d].slice(0,u+1)],m=[..._.slice(0,-1),...g.slice(0,-1)];m.every((S,P)=>Ii(n[S],n[m[(P+1)%m.length]],n[m[(P+2)%m.length]])>-1e-9)&&(l=l.filter((S,P)=>P!==o&&P!==d),l.push(m),c=!0)}}return l.map(c=>({pts:c.map(o=>n[o]),real:c.map((o,d)=>r(o,c[(d+1)%c.length]))}))}function jo(n,e){const t=Un(Math.abs(n[1])<.9?An([0,1,0],n):[1,0,0]),i=An(n,t);return{n,o:e,e:t,g:i,to2:s=>{const r=Ht(s,e);return[vt(r,t),vt(r,i)]},to3:s=>[0,1,2].map(r=>e[r]+t[r]*s[0]+i[r]*s[1])}}function Q1(n,e,t,i){const s=(c,o)=>{const d=Un(Ht(e.to3(o),e.to3(c))),h=An(d,e.n);return{n:h,w:vt(h,e.to3(c))}},r=[];let a=n.slice();for(const c of t){const o=c.pts.map((h,f)=>({...s(h,c.pts[(f+1)%c.pts.length]),real:c.real[f]}));for(const h of n){let f=h;for(const p of o)if(f=Is(f,p.n,p.w-(p.real?i/2:0),1,p.real),!f)break;f&&r.push(f)}const d=[];for(const h of a){let f=h;for(const p of o){const u=p.w+(p.real?i/2:0),_=Is(f,p.n,u,-1,p.real);if(_&&d.push(_),f=Is(f,p.n,u,1,p.real),!f)break}}a=d}const l=c=>c.filter(o=>Pi(o).volume>2e-7);return{inside:l(r),outside:l(a)}}function e_(n,e){no(n.faces.length);for(const t of n.faces)for(const i of e.faces){if(vt(t.n,i.n)>-.9999||Math.abs(t.w+i.w)>2e-4)continue;const s=jo(t.n,t.v[0]);let r=t.v.map(l=>s.to2(l)),a=i.v.map(l=>s.to2(l));_i(r)<0&&r.reverse(),_i(a)<0&&a.reverse();for(let l=0;l<a.length&&r.length;l++){const c=a[l],o=a[(l+1)%a.length],d=[];for(let h=0;h<r.length;h++){const f=r[h],p=r[(h+1)%r.length],u=Ii(c,o,f),_=Ii(c,o,p);if(u>=0&&d.push(f),u>0&&_<0||u<0&&_>0){const g=u/(u-_);d.push([f[0]+(p[0]-f[0])*g,f[1]+(p[1]-f[1])*g])}}r=d}if(r.length>=3&&Math.abs(_i(r))>2e-6)return!0}return!1}function zo(n){const e=n.map((i,s)=>s),t=[];for(;e.length;){const i=[e.shift()];for(let s=0;s<i.length;s++)for(let r=e.length-1;r>=0;r--)e_(n[i[s]],n[e[r]])&&i.push(...e.splice(r,1));t.push(i.map(s=>n[s]))}return t}function Ju(n,e,t,i){const s=[];for(const r of n){const a=r.faces.find(d=>vt(d.n,e.n)>.999&&Math.abs(d.w-vt(e.n,e.o))<.01);if(!a)continue;let l=a.v.map(d=>e.to2(d));_i(l)<0&&(l=l.reverse());let c=0,o=1;for(let d=0;d<l.length;d++){const h=l[d],f=l[(d+1)%l.length],p=Ii(h,f,t),u=Ii(h,f,i);if(p<0&&u<0){c=2;break}p<0?c=Math.max(c,p/(p-u)):u<0&&(o=Math.min(o,p/(p-u)))}if(o-c>1e-4){const d=h=>e.to3([t[0]+(i[0]-t[0])*h,t[1]+(i[1]-t[1])*h]);s.push([d(c),d(o)])}}return s}const zt={work:6e4,ms:60,cellsMax:48,cellCost:.3,cap:40,minSpan:.04,minVol:2e-5,kerf:.008,sweep:1.6,beam:.03,near:.1,need:.4,face:.4,deep:2.5,grace:.4,weld:.9,weldGap:.03,pushMax:.15,weldReach:.3,wallReach:.14,snap:.4,calm:20},tc=new Set(["top","leg","plank","sheet","crate","crateL","plate","leaf","side","pallet","rod","door","pad","tube","tray","grille","outersheet","flight"]),t_={hinge:.075,rivet:.06,weld:.09,dowel:.065,seam:.045,rail:.1,clip:.06,mount:.07},Ri=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Ai=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],zi=n=>[-n[0],-n[1],-n[2],n[3]],Sn=(n,e)=>$t(zi(n.q),Ht(e,n.p)),cn=(n,e)=>Ri($t(n.q,e),n.p),hi=n=>+n.toFixed(5),nc=n=>n.cells?{c:n.cells.map(nc)}:n.faces.map(e=>[e.n.map(hi),hi(e.w),e.cut?1:0,e.v.map(t=>t.map(hi))]),ic=n=>n.c?Ki(n.c.map(ic)):{faces:n.map(([e,t,i,s])=>({n:e,w:t,cut:!!i,v:s}))};function n_({S:n,C:e,phys:t,ev:i,mut:s,cap:r=zt.cap,onSplit:a=()=>{},onMerge:l=()=>{},onBorn:c=()=>{},onWeld:o=()=>{}}){Object.assign(n,{pieces:new Map,merged:[],split:[],splitN:0,weldN:0,stroke:null,weld:null,beads:new Map});const d=t.kind==="rapier",h=new Map,f=R=>{const T=n.pieces.get(R);if(T)return T.poly;if(!h.has(R)){const H=t.half(R),$=e.parts.find(j=>j.id===R);h.set(R,$&&$.poly?$.poly:$&&$.shape==="cyl"?vf(H[0],H[1]):Wu(H))}return h.get(R)},p=R=>n.pieces.get(R)||null,u=R=>d&&t.has(R)&&R!==n.held&&tc.has(n.partKind.get(R)),_=R=>R.la&&t.has(R.a)?cn(t.pose(R.a),R.la):R.at,g=R=>[...n.joints.values()].filter(T=>T.a===R||T.b===R),m=R=>R.id.startsWith("weld:")?"seam":R.kind;function S(R){const T=n.beads.get(R.id);if(T&&t.has(T.a)){const H=t.pose(T.a);return T.pts.map($=>cn(H,$))}return[_(R)]}const P=(R,T)=>{let H=null,$=1;for(const j of g(R)){if(j.kind==="hook")continue;const me=s.has("anyjoint")&&j.kind==="hinge"?9:t_[m(j)]||zt.near;for(const ve of S(j)){const ue=on(Ht(ve,T))/me;ue<$&&($=ue,H=j)}}return H},v=(R,T)=>((!n.refused||n.t-n.refused.t>.8||n.refused.why!==T)&&i("cut_refused",{id:R,why:T}),n.refused={t:n.t,why:T,id:R},null),w=typeof performance<"u"?()=>performance.now():()=>Date.now();let E=!1,y=0;function A(R,T,H,$){if(E)return H();E=!0;const j=w(),me=s.has("nocutcap");Fn.n=0,Fn.max=me?1/0:zt.work,Fn.until=me?1/0:j+zt.ms;try{if(s.has("cutfault")&&T!=="plan"&&T!=="weld"&&++y%7===0)throw new Error("проба: сбой в резе");return H()}catch(ve){if(ve&&ve.heavy)return T!=="plan"&&T!=="weld"&&v(R,"сложно"),$("сложно");if(s.has("nocutcatch"))throw ve;return i("cut_error",{id:R,what:T,msg:String(ve&&ve.message||ve).slice(0,160)}),typeof console<"u"&&console.warn("[freecut]",T,R,ve),T!=="plan"&&T!=="weld"&&v(R,"сбой"),$("сбой")}finally{E=!1;const ve=w()-j;Fn.peak=Math.max(Fn.peak,Fn.n),n.work={what:T,id:R,n:Fn.n,ms:ve},Fn.max=1/0,Fn.until=1/0}}const D=(R,T,H={})=>{n.last={what:R,id:T,t:n.t,...H,n:n.work?n.work.n:0,ms:n.work?+n.work.ms.toFixed(1):0}};function I(R){for(const T of g(R))t.unjoint(T.id),n.joints.delete(T.id),n.beads.delete(T.id);if(n.pieces.delete(R))for(const T of n.pieces.values())T.mate&&T.mate.id===R&&(T.mate=null);n.partKind.delete(R),n.partSm.delete(R),h.delete(R),n.stroke&&n.stroke.id===R&&(n.stroke=null)}function O(R){let T=0,H=null;for(const $ of R.faces)T+=$.len,(!H||$.len>H.len)&&(H=$);return H&&H.len>=T*.7?H:null}function z(R){let T=Ht(R.p1,R.p0);on(T)<.02&&(T=R.right);const H=O(R),$=H?Ai(H.n,-1):R.d,j=An(T,$),me=Ai(Ri(R.p0,R.p1),.5),ve=on(j)>1e-4?Un(j):Un(An(R.right,$)),ue=Un(Ht(T,Ai($,vt(T,$))));return{n:ve,w:vt(ve,me),e:ue,d:$}}function Y(R){const{n:T,w:H,e:$,d:j}=z(R),me=f(R.id),ve=Do(me,T,H,$);if(!ve||ve[1]-ve[0]<1e-4)return{ok:!1,cover:0};const ue=Math.min(vt($,R.p0),vt($,R.p1))-zt.beam,Pe=Math.max(vt($,R.p0),vt($,R.p1))+zt.beam,Ae=ve[1]-ve[0],Be=_t=>Math.max(0,Math.min(1,(Math.min(Pe,_t[1])-Math.max(ue,_t[0]))/(_t[1]-_t[0])));let $e=Be(ve);if($e>=zt.face)for(const _t of R.ns){const Gt=Do(me,T,H,$,Ot=>vt(_t,Ot.n)>.999);Gt&&Gt[1]-Gt[0]>.02&&($e=Math.max($e,Be(Gt)))}const he=Do(me,T,H,j),tt=!!he&&he[1]-he[0]>zt.deep*Ae,gt=F(R,me,$,ue,Pe);return gt&&!s.has("wholesec")?($e=Math.max($e,Be(gt.span)),{ok:$e>=zt.need&&!tt,cover:tt?0:$e,lim:gt.many?{e:$,a:gt.span[0]-.004,b:gt.span[1]+.004}:null}):{ok:$e>=zt.need&&!tt,cover:tt?0:$e}}function F(R,T,H,$,j){const me=O(R);if(!me||!me.pts.length)return null;const ve=jo(me.n,me.pts[0]),ue=ve.to2(R.p0),Pe=ve.to2(R.p1),Ae=Math.hypot(Pe[0]-ue[0],Pe[1]-ue[1]);if(Ae<.02)return null;const Be=[(Pe[0]-ue[0])/Ae,(Pe[1]-ue[1])/Ae],$e=6,he=[ue[0]-Be[0]*$e,ue[1]-Be[1]*$e],tt=[Pe[0]+Be[0]*$e,Pe[1]+Be[1]*$e],gt=Ju(ni(T),ve,he,tt).map(([Jt,nt])=>{const Zt=vt(H,Jt),ht=vt(H,nt);return Zt<ht?[Zt,ht]:[ht,Zt]}).sort((Jt,nt)=>Jt[0]-nt[0]),_t=[];for(const Jt of gt){const nt=_t[_t.length-1];nt&&Jt[0]<=nt[1]+.003?nt[1]=Math.max(nt[1],Jt[1]):_t.push(Jt.slice())}if(!_t.length)return null;const Gt=Jt=>Math.min(j,Jt[1])-Math.max($,Jt[0]),Ot=_t.reduce((Jt,nt)=>Gt(nt)>Gt(Jt)?nt:Jt);return Gt(Ot)>0?{span:Ot,many:_t.length>1}:null}const K=R=>A(R.id,"plan",()=>te(R),T=>({kind:"line",ok:!1,cover:0,why:T,draw:[]}));function te(R){const T=f(R.id),H=ni(T),$=()=>{const ht=z(R),yt=Y(R),Xt=yt.lim?Ki(ni(T).filter(Vt=>xe(Vt,ht.n,ht.w,yt.lim))):T;return{kind:"line",ok:yt.ok&&R.t>.15,cover:yt.cover,n:ht.n,w:ht.w,lim:yt.lim,why:"",draw:D1(Xt,ht.n,ht.w).flatMap(Vt=>Vt.map((ln,Qn)=>[ln,Vt[(Qn+1)%Vt.length]]))}},j=O(R);if(!j||j.pts.length<3||s.has("oneplane"))return $();const me=jo(j.n,j.pts[0]),ve=j.pts.map(me.to2),ue=J1(ve);if(ue.kind==="line")return $();const Pe=Xu(T,me.n),Ae=Pe[1]-Pe[0],Be=ht=>ht.flatMap(([yt,Xt])=>Ju(H,me,yt,Xt));if(ue.kind==="bad")return{kind:"bad",ok:!1,cover:.3,why:"контур",F:me,draw:Be(ve.slice(1).map((ht,yt)=>[ve[yt],ht]))};if(ue.kind==="loop"){const ht=ue.pts,yt=ht.map((Vt,ln)=>[Vt,ht[(ln+1)%ht.length]]),Xt=Ae<=pi.flat||s.has("deephole");return{kind:"loop",ok:Xt&&R.t>.15,cover:1,why:Xt?"":"объёмная",F:me,pts:ht,real:ht.map(()=>!0),draw:Be(yt)}}const $e=Z1(ue.pts),he=ue.pts,tt=he.length,gt=(ht,yt)=>[yt[0]+(yt[0]-ht[0])/(Math.hypot(yt[0]-ht[0],yt[1]-ht[1])||1)*6,yt[1]+(yt[1]-ht[1])/(Math.hypot(yt[0]-ht[0],yt[1]-ht[1])||1)*6],_t=Be(he.slice(1).map((ht,yt)=>[he[yt],ht])),Gt=Be([[he[0],gt(he[1],he[0])],[he[tt-1],gt(he[tt-2],he[tt-1])]]),Ot=ht=>ht.reduce((yt,[Xt,Vt])=>yt+on(Ht(Xt,Vt)),0),Jt=Ot(_t),nt=Ot(Gt),Zt=Jt/(Jt+nt||1);return{kind:"open",ok:!!$e&&Zt>=zt.need&&R.t>.15,cover:$e?Zt:.2,why:$e?"":"контур",F:me,pts:$e&&$e.pts,real:$e&&$e.real,draw:[..._t,...Gt]}}function ee(R,T,H,$){const j=t.pose(R.id),me=Sn(j,R.at),ve=Sn(j,T);let ue=n.stroke;if(ue&&ue.id!==R.id&&n.firing&&t.has(ue.id)){if(ue.ok||ue.faces.reduce((tt,gt)=>tt+gt.len,0)>.1)return ue.seen=n.t,ue.prog;n.stroke=ue=null}ue&&(ue.id!==R.id||!n.firing&&n.t-ue.seen>zt.grace)&&(Ie(),ue=null),ue||(ue=n.stroke={id:R.id,p0:me,p1:me,d:$t(zi(j.q),H),right:$t(zi(j.q),Un(An(H,Math.abs(H[1])>.98?[1,0,0]:[0,1,0]))),t:0,cover:0,prog:0,path:[me],ns:[],faces:[],ok:!1});let Pe=null;if(R.n){const tt=$t(zi(j.q),R.n),gt=vt(tt,me);Pe=ue.faces.find(_t=>vt(_t.n,tt)>.999&&Math.abs(_t.w-gt)<.01),Pe||(Pe={n:tt,w:gt,len:0,pts:[]},ue.faces.push(Pe)),ue.ns.some(_t=>vt(_t,tt)>.999)||ue.ns.push(tt)}ue.t+=$,ue.seen=n.t;const Ae=Ht(me,ue.p1),Be=on(Ae),$e=ue.p1;if(Be>1e-5&&(ue.p1=Ri(ue.p1,Ai(Ae,Math.min(1,zt.sweep*$/Be)))),Pe){Pe.len+=on(Ht(ue.p1,$e))+1e-6;const tt=Ri(ue.p1,Ai(Pe.n,Pe.w-vt(Pe.n,ue.p1))),gt=Pe.pts[Pe.pts.length-1];(!gt||on(Ht(tt,gt))>.012)&&(Pe.pts.push(tt),Pe.pts.length>400&&Pe.pts.shift())}on(Ht(ue.p1,ue.path[ue.path.length-1]))>.012&&ue.path.length<400&&(ue.path.push(ue.p1),ue.plan=null),ue.d=Un(Ht(Ai(Ri(ue.p0,ue.p1),.5),ve));const he=ue.plan&&ue.path.length>2&&ue.t>.4?ue.plan:ue.plan=K(ue);return ue.ok=he.ok,ue.cover=he.cover,ue.why=he.why,ue.kind=he.kind,ue.prog=Math.min(1,he.cover/zt.need,ue.t/.15),ue.path.length<=2&&(ue.plan=null),s.has("autocut")&&ue.ok&&ue.cover>.9&&Ie(),ue.prog}function Ie(){const R=n.stroke;if(n.stroke=null,!R||!t.has(R.id))return;const T=K(R),H=T.pts?T.pts.length:2,$=ni(f(R.id)).length,j={line:"рез прямой",open:"рез ломаной",loop:"вырез",bad:"рез"}[T.kind]||"рез";if(!T.ok){T.why&&v(R.id,T.why),i("cut_short",{id:R.id,cover:+T.cover.toFixed(2),how:T.kind,why:T.why||""}),D(j,R.id,{pts:H,cells:$,out:"мало"+(T.why?" ("+T.why+")":"")});return}const me=T.kind==="line"?be(R.id,T.n,T.w,T.lim):Fe(R.id,T.F,T.pts,T.real,T.kind);D(j,R.id,{pts:H,cells:$,out:me?me.length+" куск.":"отказ «"+(n.refused&&n.refused.t===n.t&&n.refused.why||"?")+"»"})}function ae(){const R=n.stroke;if(!R||!t.has(R.id)||s.has("nopreview"))return null;const T=K(R);return{id:R.id,ok:T.ok,kind:T.kind,n:T.n,w:T.w,plan:T.draw,F:T.F,pts:T.pts}}function Me(){n.stroke&&(!t.has(n.stroke.id)||!n.firing&&n.t-n.stroke.seen>.05)&&Ie(),n.weld&&n.t-n.weld.seen>zt.grace&&(n.weld=null)}const be=(R,T,H,$=null)=>A(R,"split",()=>de(R,T,H,$),()=>null),xe=(R,T,H,$)=>{const j=Do(R,Un(T),H,$.e);return!!j&&j[1]>$.a&&j[0]<$.b};function Ue(R,T,H,$){const j=Un(T),me=zt.kerf/2,ve=[],ue=[],Pe=[];for(const he of f(R).cells){if(!xe(he,j,H,$)){Pe.push([he,vt(j,Pi(he).center)-H<=0?0:1]);continue}const tt=Is(he,j,H-me,1),gt=Is(he,j,H+me,-1);tt&&ve.push([tt,0]),gt&&ue.push([gt,1])}if(!ve.length||!ue.length)return v(R,"мелко");const Ae=[...ve,...ue,...Pe],Be=new Map(Ae),$e=zo(Ae.map(he=>he[0])).map(he=>({poly:Ki(he),side:he.filter(tt=>Be.get(tt)).length*2>he.length?1:0}));return!s.has("nomin")&&$e.some(he=>Pi(he.poly).volume<zt.minVol)?v(R,"мелко"):ft(R,$e,$e.length>1?he=>vt(j,he)-H<=0?0:1:null)}function de(R,T,H,$){if(!u(R))return null;if($&&f(R).cells)return Ue(R,T,H,$);const j=L1(f(R),T,H,zt.kerf);if(!j)return v(R,"мелко");if(!s.has("nomin"))for(const ue of j){const Pe=Xu(ue,Un(T));if(Pi(ue).volume<zt.minVol||Pe[1]-Pe[0]<zt.minSpan)return v(R,"мелко")}const me=Un(T),ve=j.flatMap((ue,Pe)=>(ue.cells?zo(ue.cells).map(Ki):[ue]).map(Ae=>({poly:Ae,side:Pe})));return ft(R,ve,ue=>vt(me,ue)-H<=0?0:1)}const Fe=(R,T,H,$,j)=>A(R,"contour",()=>He(R,T,H,$,j),()=>null);function He(R,T,H,$,j){if(!u(R))return null;const me=j1(H,$);if(!me)return v(R,"контур");const ve=ni(f(R)),ue=Q1(ve,T,me,zt.kerf);if(!ue.inside.length||!ue.outside.length)return v(R,"мелко");const Pe=[...zo(ue.outside).map(he=>({poly:Ki(he),side:0})),...zo(ue.inside).map(he=>({poly:Ki(he),side:1}))],Ae=Pe.filter(he=>Pi(he.poly).volume<zt.minVol),Be=Pe.filter(he=>!Ae.includes(he));if(Be.length<2||!Be.some(he=>he.side)||!Be.some(he=>!he.side))return v(R,"мелко");const $e=ft(R,Be,null,j);if($e&&j==="loop")for(let he=0;he<$e.length;he++)Be[he].side&&!g($e[he]).length&&t.velocity($e[he],Ai($t(t.pose($e[he]).q,T.n),.9));return $e}const We=()=>[...n.pieces.values()].reduce((R,T)=>R+ni(T.poly).length,0),Xe=R=>1+(ni(R).length-1)*(s.has("cellcost")?1:zt.cellCost),Ze=()=>[...n.pieces.values()].reduce((R,T)=>R+Xe(T.poly),0);function ft(R,T,H,$="line"){const j=n.pieces.get(R),me=j?Xe(j.poly):0,ve=T.reduce((nt,Zt)=>nt+Xe(Zt.poly),0)-me;if(!s.has("nocutcap")&&T.some(nt=>ni(nt.poly).length>zt.cellsMax))return v(R,"сложно");if(!s.has("nocap")){for(;Ze()+ve>r+1e-9&&ot(R););if(Ze()+ve>r+1e-9)return v(R,"много кусков")}if(n.carry&&n.carry.has(R))return v(R,"в руках");const ue=T.map(nt=>Pi(nt.poly)),Pe=ue.reduce((nt,Zt)=>nt+Zt.volume,0),Ae=t.pose(R),Be=t.mass(R)||1,$e=n.partSm.get(R)??.3,he=n.partKind.get(R),tt=j||{root:R,mat:(e.parts.find(nt=>nt.id===R)||{}).mat||"steel",prefab:(e.parts.find(nt=>nt.id===R)||{}).prefab||""},gt=g(R).map(nt=>({j:nt,l:Sn(Ae,_(nt)),at:_(nt)}));for(const{j:nt}of gt)t.unjoint(nt.id);t.remove(R),j?n.pieces.delete(R):n.split.push(R),n.partKind.delete(R),n.partSm.delete(R),h.delete(R);for(const nt of n.pieces.values())nt.mate&&nt.mate.id===R&&(nt.mate=null);const _t=T.map((nt,Zt)=>{const ht=ue[Zt].center,yt=`${tt.root}#${++n.splitN}`,Xt=Zl(nt.poly,ht),Vt=cn(Ae,ht),ln=ue[Zt].volume/Pe,Qn={id:yt,root:tt.root,prefab:tt.prefab,mat:tt.mat,kind:he,poly:Xt,born:n.t,mass:Be*ln,sm:Math.max(.05,$e*ln),mate:null};return Ye(Qn,Vt,Ae.q),n.pieces.set(yt,Qn),{id:yt,p:Vt,c:ht,side:nt.side,poly:nt.poly}}),Gt=_t.find(nt=>nt.side===0),Ot=_t.find(nt=>nt.side===1);if(Gt&&Ot)for(const[nt,Zt]of[[Gt,Ot],[Ot,Gt]])n.pieces.get(nt.id).mate={id:Zt.id,p:Ht(nt.c,Zt.c),q:[0,0,0,1]};const Jt=nt=>{const Zt=H?_t.filter(yt=>yt.side===H(nt)):_t,ht=yt=>xf(nt,yt.poly);return Zt.reduce((yt,Xt)=>ht(Xt)<ht(yt)?Xt:yt,Zt[0]||_t[0])};for(const{j:nt,l:Zt,at:ht}of gt){if(s.has("noreassign")){n.joints.delete(nt.id),n.beads.delete(nt.id);continue}const yt=Jt(Zt),Xt={...nt,a:nt.a===R?yt.id:nt.a,b:nt.b===R?yt.id:nt.b,at:ht};Xt.la=Sn(t.pose(Xt.a),ht),n.joints.set(nt.id,Xt),t.joint(nt.id,Xt.a,Xt.b,ht,m(Xt)!=="seam");const Vt=n.beads.get(nt.id);Vt&&Vt.a===R&&(Vt.pts=Vt.pts.map(ln=>Sn(t.pose(yt.id),cn(Ae,ln))),Vt.a=yt.id)}for(const nt of _t)g(nt.id).length||c(nt.id),t.velocity(nt.id,Ae.v);return a(R,Jt,Ae,_t.map(nt=>nt.id)),i("split",{id:R,into:_t.map(nt=>nt.id),how:$,pieces:n.pieces.size,cells:We(),load:+Ze().toFixed(1)}),_t.map(nt=>nt.id)}function Ye(R,T,H){t.addPart({id:R.id,shape:"hull",poly:R.poly,h:I1(R.poly),p:T,q:H,mass:R.mass},{}),t.release(R.id),n.partKind.set(R.id,R.kind),n.partSm.set(R.id,R.sm)}function pt(R,T,H,$,j){let me=0;for(const ve of T){for(;Ze()+1>r&&ot(""););if(Ze()+1>r)break;const ue=Pi(ve),Pe=ue.center,Ae=`${j}#${++n.splitN}`,Be={id:Ae,root:j,prefab:R,mat:"glass",kind:"shard",poly:Zl(ve,Pe),born:n.t,mass:.06,sm:.05,mate:null};Ye(Be,cn(H,Pe),H.q),n.pieces.set(Ae,Be);const $e=$t(H.q,Pe),he=on($e)||1;t.velocity(Ae,[0,1,2].map(tt=>$[tt]*.25+$e[tt]/he*.7+(tt===1?.5:0))),me++}return me}const st=(R,T)=>(t.has(R)||s.has("keepgone"))&&R!==n.held&&!g(R).length&&n.t-n.pieces.get(R).born>=T&&t.pose(R).sleep&&t.restsOnStatic(R);function ot(R,T=0){for(const H of[...n.pieces.values()].sort(($,j)=>$.born-j.born))if(H.id!==R&&st(H.id,T))return mt(H.id),!0;return!1}function mt(R){const T=n.pieces.get(R),H=t.pose(R);t.freeze(R),n.pieces.delete(R),n.partKind.delete(R),n.partSm.delete(R);for(const $ of n.pieces.values())$.mate&&$.mate.id===R&&($.mate=null);n.merged.push({id:R,root:T.root,mat:T.mat,poly:T.poly,p:H.p,q:H.q,prefab:T.prefab,kind:T.kind,mass:T.mass,sm:T.sm}),l(R,H),i("merged",{id:R,pieces:n.pieces.size,merged:n.merged.length})}function Dt(R){const T=n.merged.findIndex(j=>j.id===R);if(T<0||s.has("nothaw"))return!1;for(;Ze()+Xe(n.merged[T].poly)>r&&ot(R););const H=n.merged.splice(T,1)[0];t.thaw(R);const $={id:R,root:H.root,prefab:H.prefab||"",mat:H.mat,kind:H.kind||"crate",poly:H.poly,born:n.t,mass:H.mass||Math.max(.1,Pi(H.poly).volume*300),sm:H.sm??.3,mate:null};return Ye($,H.p,H.q),n.pieces.set(R,$),i("thawed",{id:R}),!0}let kt=0;function wt(){if(!(n.t<kt)){if(kt=n.t+1,!s.has("keepgone"))for(const R of[...n.pieces.keys()])t.has(R)||I(R);Ze()>r*.75&&ot("",zt.calm)}}function jt(R,T,H,$,j){if(R.cells||H.cells){let ue={gap:9,at:j};for(const Pe of ni(R))for(const Ae of ni(H)){const Be=jt(Pe,T,Ae,$,j);(Be.gap<ue.gap-1e-4||Be.gap<zt.weldGap&&on(Ht(Be.at,j))<on(Ht(ue.at,j)))&&(ue=Be)}return ue}let me=j,ve=j;for(let ue=0;ue<24;ue++){ve=cn($,jl(H,Sn($,me)));const Pe=cn(T,jl(R,Sn(T,ve))),Ae=on(Ht(Pe,me));if(me=Pe,ue&&Ae<1e-5)break}return{gap:on(Ht(me,ve)),at:Ai(Ri(me,ve),.5)}}const Ge=[0,0,0,1],Ke=new Map,at=R=>(Ke.has(R.id)||Ke.set(R.id,{poly:Wu([(R.x1-R.x0)/2,(R.y1-R.y0)/2,(R.z1-R.z0)/2]),s:{p:[(R.x0+R.x1)/2,(R.y0+R.y1)/2,(R.z0+R.z1)/2],q:Ge}}),Ke.get(R.id)),ct=R=>R.kind!=="glass"&&R.kind!=="door"&&R.kind!=="note",ne=R=>R[1]<.06&&e.hatches.some(T=>R[0]>T.x0-.05&&R[0]<T.x1+.05&&R[2]>T.z0-.05&&R[2]<T.z1+.05),Nt=(R,T)=>s.has("weldall")?"":R.kind==="glass"?"окно":R.kind==="door"?"дверь":R.kind==="floor"&&ne(T)?"люк":"",ut=(R,T,H)=>R.x0>T.x1+H||T.x0>R.x1+H||R.y0>T.y1+H||T.y0>R.y1+H||R.z0>T.z1+H||T.z0>R.z1+H;function lt(R,T){const H=[],$=f(R),j=t.pose(R),me=t.aabb(R),ve=zt.weldGap,ue=(Pe,Ae,Be,$e=null)=>{const he=jt($,j,Ae,Be,T);he.gap<=ve&&H.push({with:Pe,at:he.at,gap:he.gap,d:on(Ht(he.at,T)),box:$e,no:$e?Nt($e,he.at):""})};for(const Pe of t.bodies())Pe!==R&&!ut(me,t.aabb(Pe),ve)&&ue(Pe,f(Pe),t.pose(Pe));for(const Pe of e.statics)if(Pe.kind!=="note"&&!(Pe.kind==="glass"&&(n.windows.get(Pe.id)||{}).broken)&&!ut(me,Pe,ve)){const Ae=at(Pe);ue("world",Ae.poly,Ae.s,Pe)}for(const Pe of n.merged)ut(me,qe(Pe),ve)||ue("world",Pe.poly,Pe);return H.sort((Pe,Ae)=>Pe.d-Ae.d)}const qe=R=>{if(!R.bb){const T={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const H of R.poly.faces)for(const $ of H.v){const j=cn(R,$);T.x0=Math.min(T.x0,j[0]),T.x1=Math.max(T.x1,j[0]),T.y0=Math.min(T.y0,j[1]),T.y1=Math.max(T.y1,j[1]),T.z0=Math.min(T.z0,j[2]),T.z1=Math.max(T.z1,j[2])}R.bb=T}return R.bb},Mt=R=>d&&t.has(R)&&n.partKind.get(R)!=="shard"&&(!s.has("weldkind")||tc.has(n.partKind.get(R))),V=(R,T)=>[R,T].sort().join("|"),Z=(R,T,H)=>[...n.joints.values()].find($=>V($.a,$.b)===V(R,T)&&(T!=="world"||Math.min(...S($).concat([_($)]).map(j=>on(Ht(j,H))))<.15))||null,L=R=>A(R&&R.id||n.held||"","weld",()=>C(R),T=>({why:T}));function C(R){if(s.has("weldnone"))return{why:"не варится"};if(n.held&&!n.drag&&d&&t.has(n.held)){const Pe=t.pose(n.held).p,Ae=n.ray,Be=Ae?Math.max(0,vt(Ht(Pe,Ae.o),Ae.d)):0,$e=Ae?Ri(Ae.o,Ai(Ae.d,Be)):Pe,he=Ot=>Ae?on(Ht(Ot.at,Ri(Ae.o,Ai(Ae.d,Math.max(0,vt(Ht(Ot.at,Ae.o),Ae.d)))))):Ot.d,tt=lt(n.held,$e).filter(Ot=>!n.carry.has(Ot.with)).sort((Ot,Jt)=>he(Ot)-he(Jt)),gt=tt.filter(Ot=>!Ot.no);if(!tt.length)return{why:"прижми"};if(!gt.length)return{why:tt[0].no};const _t=gt[0],Gt=J(n.held,!1);return Gt.ok?{id:n.held,with:_t.with,at:_t.at,box:_t.box,why:""}:{why:"упирается",into:Gt.into}}if(!R)return{why:""};if((R.kind==="bolt"||R.kind==="plate")&&R.box&&!R.seated&&(R={...R,kind:"static"}),R.kind==="bolt"||R.kind==="cable"||R.kind==="plate"&&!R.seated)return{why:"не тот режим"};if(R.kind==="hatch")return{why:"люк"};if(!d||R.kind==="note"||R.kind==="plate")return{why:"не варится"};let T=R.kind==="part"?R.id:null,H=null;if(R.kind==="static"){if(R.box&&!ct(R.box))return{why:R.box.kind==="glass"?"окно":R.box.kind==="door"?"дверь":"не варится"};for(const Pe of t.bodies()){const Ae=t.aabb(Pe);if(ut(Ae,{x0:R.at[0],x1:R.at[0],y0:R.at[1],y1:R.at[1],z0:R.at[2],z1:R.at[2]},zt.wallReach))continue;const Be=lt(Pe,R.at).filter($e=>$e.with==="world"&&$e.d<zt.wallReach);Be.length&&(!H||Be[0].d<H[0].d)&&(H=Be,T=Pe)}if(!T)return{why:"нет касания"}}else H=lt(T,R.at);if(!Mt(T))return{why:"не варится"};if(s.has("weldthin")&&(H=H.filter(Pe=>Pe.d<.04)),!H.length)return{why:"нет касания"};const $=H.filter(Pe=>Pe.d<=(Pe.with==="world"?zt.wallReach:zt.weldReach)),j=$.filter(Pe=>!Pe.no);if(!j.length&&($.length||H.length&&H.every(Pe=>Pe.no)))return{why:($[0]||H[0]).no};if(H=H.filter(Pe=>!Pe.no),!j.length)return{why:H.length&&H.some(Pe=>Pe.with!=="world")||H.length&&H[0].d<.6?"далеко от стыка":"нет касания"};const me=j.filter(Pe=>!Z(T,Pe.with,Pe.at)),ve=me.find(Pe=>Pe.with!=="world"&&Mt(Pe.with))||me[0];if(!ve){const Pe=Z(T,j[0].with,j[0].at);return{id:T,with:j[0].with,done:!0,why:m(Pe)==="seam"?"сварено":"держится"}}const ue=J(T,!1);return ue.ok?{id:T,with:ve.with,at:ve.at,box:ve.box,why:""}:{why:"упирается",into:ue.into}}function J(R,T){if(s.has("weldthrough")||!t.bodyOverlaps||!t.has(R))return{ok:!0};const H=t.pose(R),$=n.carry&&n.carry.has(R)?[...n.carry]:[R],j=$e=>!$.includes($e),me=$e=>t.bodyOverlaps(R,$e,H.q,j).filter(he=>he.depth>zt.weldGap).sort((he,tt)=>tt.depth-he.depth);let ve=H.p.slice(),ue=me(ve);if(!ue.length)return{ok:!0};const Pe=ue[0].id;for(let $e=0;$e<8&&ue.length;$e++)ve=ve.map((he,tt)=>he+ue[0].n[tt]*(ue[0].depth-zt.weldGap*.5)),ue=me(ve);const Ae=Ht(ve,H.p),Be=t.overlaps?t.overlaps(R,ve,H.q,()=>!0).filter($e=>$e.depth>zt.weldGap):[];if(ue.length||Be.length||on(Ae)>zt.pushMax)return{ok:!1,into:Pe};if(T)for(const $e of $){const he=t.pose($e);he&&t.setPose($e,Ri(he.p,Ae),he.q,!1)}return{ok:!0,shift:Ae}}function Se(R,T){const H=L(R);if(H.why)return H;const $=V(H.id,H.with);let j=n.weld;(!j||j.key!==$||n.t-j.seen>zt.grace)&&(j=n.weld={key:$,a:H.id,b:H.with,prog:0,path:[]}),j.seen=n.t,j.prog+=T/zt.weld,j.at=H.at;const me=t.pose(j.a),ve=Sn(me,R&&R.kind==="part"&&R.id===j.a?R.at:H.at);if((!j.path.length||on(Ht(ve,j.path[j.path.length-1]))>.012)&&j.path.length<32&&j.path.push(ve),j.prog<1)return{prog:j.prog,with:H.with};n.weld=null;const ue=J(j.a,!0);if(!ue.ok)return{why:"упирается",into:ue.into};ue.shift&&(j.at=Ri(j.at,ue.shift)),o(j.a,j.b);const Pe=`weld:${++n.weldN}`,Ae=t.pose(j.a),Be={id:Pe,prefab:"",a:j.a,b:j.b,at:j.at,la:Sn(Ae,j.at),strength:.9,kind:"seam"};return n.joints.set(Pe,Be),n.beads.set(Pe,{a:j.a,pts:j.path}),s.has("weldfake")||t.joint(Pe,Be.a,Be.b,Be.at,!1),i("weld",{id:Pe,a:Be.a,b:Be.b}),D("сварка",Be.a,{pts:j.path.length,out:"шов с "+(Be.b==="world"?"миром":Be.b)}),{prog:1,with:H.with,id:Pe}}function fe(R){const T=new Set([R]),H=[R],$={ids:[],mass:0,world:0,bolts:0,seams:0,piece:!1,js:new Set};for(;H.length;){const j=H.pop();$.ids.push(j),$.mass+=t.mass(j)||0,$.piece=$.piece||n.pieces.has(j);for(const me of g(j)){$.js.add(me);for(const ve of[me.a,me.b])ve!=="world"&&!T.has(ve)&&(T.add(ve),H.push(ve))}}for(const j of $.js)j.b==="world"&&$.world++,m(j)==="seam"?$.seams++:$.bolts++;return $}function Le(R){const T=n.pieces.get(R),H=T&&T.mate;if(!H||!t.has(H.id)||g(R).length)return null;const $=t.pose(H.id),j=t.pose(R),me=cn($,H.p),ve=xi($.q,H.q);return on(Ht(me,j.p))>zt.snap||Math.min(...T.poly.faces.flatMap(Pe=>Pe.v.map(Ae=>cn({p:me,q:ve},Ae)[1])))<-.03?null:{p:me,q:ve}}const Ne=()=>({split:n.split.slice(),splitN:n.splitN,weldN:n.weldN,pieces:[...n.pieces.values()].map(R=>({id:R.id,root:R.root,prefab:R.prefab,mat:R.mat,kind:R.kind,mass:hi(R.mass),sm:hi(R.sm),mate:R.mate,poly:nc(R.poly)})),merged:n.merged.map(R=>({id:R.id,root:R.root,mat:R.mat,prefab:R.prefab,kind:R.kind,mass:hi(R.mass||0),sm:hi(R.sm||.3),p:R.p.map(hi),q:R.q.map(hi),poly:nc(R.poly)})),joints:[...n.joints.values()].filter(R=>R.id.startsWith("weld:")||R.id.startsWith("mount:")||n.pieces.has(R.a)||n.pieces.has(R.b)).map(R=>({id:R.id,prefab:R.prefab,a:R.a,b:R.b,la:R.la.map(hi),strength:R.strength,kind:R.kind})),beads:[...n.beads].map(([R,T])=>[R,T.a,T.pts.map(H=>H.map(hi))])});function Ee(R){if(R){for(const T of R.joints)n.joints.has(T.id)&&(t.unjoint(T.id),n.joints.delete(T.id));for(const T of R.split){for(const H of g(T))t.unjoint(H.id),n.joints.delete(H.id);t.has(T)&&t.remove(T),n.partKind.delete(T),n.partSm.delete(T)}n.split=R.split.slice(),n.splitN=R.splitN,n.weldN=R.weldN;for(const T of R.pieces){const H={...T,poly:ic(T.poly),born:0};Ye(H,[0,5,0],[0,0,0,1]),n.pieces.set(H.id,H)}for(const T of R.merged){const H={...T,poly:ic(T.poly)};t.addFrozen(H),n.merged.push(H)}}}function De(R){if(R){for(const T of R.joints){if(!t.has(T.a)||T.b!=="world"&&!t.has(T.b))continue;const H=cn(t.pose(T.a),T.la);n.joints.set(T.id,{...T,at:H}),t.joint(T.id,T.a,T.b,H,m(T)!=="seam")}for(const[T,H,$]of R.beads)n.joints.has(T)&&n.beads.set(T,{a:H,pts:$})}}return{can:d,cap:r,load:Ze,costOf:Xe,forget:I,note:D,polyOf:f,pieceOf:p,canSplit:u,canWeld:Mt,worldAt:_,jointsOf:g,jointKind:m,spots:S,nearJoint:P,stroke:ee,finish:Ie,preview:ae,plan:K,addShards:pt,refreshStatics:()=>Ke.clear(),idle:Me,splitPart:be,cutContour:Fe,cellCount:We,holeAt:(R,T,H,$)=>Fe(R,jo(T,H),$,$.map(()=>!0),"loop"),merge:mt,mergeOldest:ot,thaw:Dt,calm:wt,weld:Se,weldInfo:L,assembly:fe,snapPose:Le,snapshot:Ne,restoreBodies:Ee,restoreJoints:De}}const i_=[.105,.15,.006],s_=.005,r_={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]};function Zu(n,e=[0,1,0]){const t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2];let i=[e[0]-n[0]*t,e[1]-n[1]*t,e[2]-n[2]*t];const s=Math.hypot(...i)||1;i=i.map(o=>o/s);const a=[[i[1]*n[2]-i[2]*n[1],i[2]*n[0]-i[0]*n[2],i[0]*n[1]-i[1]*n[0]],i,n],l=a[0][0]+a[1][1]+a[2][2];let c;if(l>0){const o=Math.sqrt(l+1)*2;c=[(a[1][2]-a[2][1])/o,(a[2][0]-a[0][2])/o,(a[0][1]-a[1][0])/o,o/4]}else if(a[0][0]>a[1][1]&&a[0][0]>a[2][2]){const o=Math.sqrt(1+a[0][0]-a[1][1]-a[2][2])*2;c=[o/4,(a[1][0]+a[0][1])/o,(a[2][0]+a[0][2])/o,(a[1][2]-a[2][1])/o]}else if(a[1][1]>a[2][2]){const o=Math.sqrt(1+a[1][1]-a[0][0]-a[2][2])*2;c=[(a[1][0]+a[0][1])/o,o/4,(a[2][1]+a[1][2])/o,(a[2][0]-a[0][2])/o]}else{const o=Math.sqrt(1+a[2][2]-a[0][0]-a[1][1])*2;c=[(a[2][0]+a[0][2])/o,(a[2][1]+a[1][2])/o,o/4,(a[0][1]-a[1][0])/o]}return c}function o_({S:n,C:e,phys:t,ev:i,mut:s}){n.notes=new Map,n.noteHeld=null;for(const d of e.statics)if(d.kind==="note"){const h=r_[As[e.prefabOf[d.prefab].wall]],f=[(d.x0+d.x1)/2,(d.y0+d.y1)/2,(d.z0+d.z1)/2];n.notes.set(d.prefab,{id:d.prefab,on:"world",p:[f[0]+h[0]*.009,f[1],f[2]+h[2]*.009],q:Zu(h)})}function r(d){const h=n.notes.get(d);if(!h||n.noteHeld===d)return null;if(h.on==="world")return{p:h.p,q:h.q};const f=t.pose(h.on);return f?{p:cn(f,h.p),q:xi(f.q,h.q)}:null}function a(d){return!n.notes.has(d)||n.noteHeld?!1:(n.noteHeld=d,i("note_take",{id:d}),!0)}function l(d,h){const f=n.noteHeld;if(!f||!d||!d.at||!d.n||s.has("noteloose"))return!1;const p=Math.abs(d.n[1])>.8?[h[0],0,h[2]]:[0,1,0],u=[0,1,2].map(S=>d.at[S]+d.n[S]*s_),_=Zu(d.n,p),g=d.kind==="part"?d.id:null,m=g&&t.pose(g);return n.notes.set(f,m?{id:f,on:g,p:Sn(m,u),q:xi(zi(m.q),_)}:{id:f,on:"world",p:u,q:_}),n.noteHeld=null,i("note_stick",{id:f,on:g||d.kind+":"+d.id}),!0}function c(d,h,f){for(const p of n.notes.values())if(p.on===d){const u=cn(f,p.p),_=xi(f.q,p.q),g=h(p.p),m=t.pose(g.id);Object.assign(p,{on:g.id,p:Sn(m,u),q:xi(zi(m.q),_)})}}function o(d,h){for(const f of n.notes.values())f.on===d&&Object.assign(f,{on:"world",p:cn(h,f.p),q:xi(h.q,f.q)})}return{pose:r,take:a,stick:l,split:c,toFixed:o,ids:()=>[...n.notes.keys()],snapshot:()=>[...n.notes.values()].map(d=>({id:d.id,on:d.on,p:d.p.slice(),q:d.q.slice()})),restore(d){for(const h of d||[])n.notes.set(h.id,{...h})}}}const ko={cut:.6,weld:1.2};function a_({S:n,C:e,ev:t,mut:i,nicheOfPanel:s}){Object.assign(n,{cableBreaks:new Map,cableLinks:[]});for(const v of e.cables)v.broken&&n.cableBreaks.set(v.id,[v.broken.slice()]);const r=()=>{n.cablesCut=new Set([...n.cableBreaks].filter(([,v])=>v.length).map(([v])=>v)),n.cableCutAt=Object.fromEntries([...n.cableBreaks].filter(([,v])=>v.length).map(([v,w])=>[v,w[w.length-1]]))};r();const a=Object.entries(e.nodes).filter(([,v])=>v.kind==="breaker").map(([v])=>v),l=new Map;for(const[v,w]of e.edges)l.set(v,[...l.get(v)||[],w]),l.set(w,[...l.get(w)||[],v]);const c=new Map,o=a.map(v=>(c.set(v,0),v));for(;o.length;){const v=o.shift();for(const w of l.get(v)||[])c.has(w)||(c.set(w,c.get(v)+1),o.push(w))}const d=v=>(l.get(v)||[]).filter(w=>(c.get(w)??99)<(c.get(v)??99)),h=v=>(l.get(v)||[]).filter(w=>(c.get(w)??-1)>(c.get(v)??99)),f=v=>n.cablesCut.has(v);function p(){const v=new Map,w=(A,D)=>{v.set(A,[...v.get(A)||[],D]),v.set(D,[...v.get(D)||[],A])};for(const[A,D]of e.edges)f(A)||f(D)||w(A,D);if(!i.has("cableweldfake"))for(const A of n.cableLinks)for(const D of d(A.from))for(const I of h(A.to))w(D,I);const E=new Set,y=[...n.breakers].filter(([,A])=>A).map(([A])=>A);for(;y.length;){const A=y.shift();if(!E.has(A)){E.add(A);for(const D of v.get(A)||[])!E.has(D)&&!n.breakers.has(D)&&y.push(D)}}return E}function u(v){const w=s(v),E=[];if(!w)return E;const y=A=>A[0]>w.x0-1e-6&&A[0]<w.x1+1e-6&&A[2]>w.z0-1e-6&&A[2]<w.z1+1e-6;for(const A of e.cables){const D=(n.cableBreaks.get(A.id)||[]).find(y);if(D){E.push({id:A.id,at:D,brk:!0,cut:!0});continue}for(let I=1;I<A.pts.length;I++){const O=A.pts[I-1],z=A.pts[I];if(Math.max(O[0],z[0])<w.x0||Math.min(O[0],z[0])>w.x1||Math.max(O[2],z[2])<w.z0||Math.min(O[2],z[2])>w.z1)continue;const Y=Math.max(w.x0+.05,Math.min(w.x1-.05,(w.x0+w.x1)/2)),F=Math.max(w.z0+.05,Math.min(w.z1-.05,(w.z0+w.z1)/2));E.push({id:A.id,at:[O[0]===z[0]?O[0]:Y,O[1],O[2]===z[2]?O[2]:F],brk:!1,cut:f(A.id)});break}}return E}function _(v,w){if((n.cableBreaks.get(v.id)||[]).some(D=>Math.hypot(D[0]-v.at[0],D[2]-v.at[2])<.1))return 1;const E="cable:"+v.id+":"+v.panel,y=(n.cutProg.get(E)||0)+w;if(n.cutProg.set(E,y),y<ko.cut)return y/ko.cut;n.cutProg.delete(E);const A=n.cableBreaks.get(v.id)||[];return A.push(v.at.slice()),n.cableBreaks.set(v.id,A),r(),t("cable_cut",{id:v.id,under:v.panel}),1}function g(v,w){if(!v||v.kind!=="cable")return null;const E=u(v.panel),y=E.find(A=>A.id===v.id);if(!y)return{why:"не здесь"};if(y.brk){const A=s(v.panel),D=z=>z[0]>A.x0-1e-6&&z[0]<A.x1+1e-6&&z[2]>A.z0-1e-6&&z[2]<A.z1+1e-6,I=(n.cableBreaks.get(v.id)||[]).some(z=>!D(z)),O=E.find(z=>z.id!==v.id&&z.brk&&d(z.id).some(w));return I&&O&&!n.cableLinks.some(z=>z.from===O.id&&z.to===v.id)?{verb:"link",from:O.id,to:v.id,with:O.id}:{verb:"join"}}return{why:y.cut?"не здесь":"цел"}}function m(v,w,E){const y=g(v,E);if(!y||y.why)return{why:y?y.why:"не здесь"};const A="cweld:"+v.id+":"+v.panel,D=(n.cutProg.get(A)||0)+w;if(n.cutProg.set(A,D),D<ko.weld)return{prog:D/ko.weld,verb:y.verb};n.cutProg.delete(A);const I=s(v.panel),O=z=>z[0]>I.x0-1e-6&&z[0]<I.x1+1e-6&&z[2]>I.z0-1e-6&&z[2]<I.z1+1e-6;if(y.verb==="join")i.has("cableweldfake")||(n.cableBreaks.set(v.id,(n.cableBreaks.get(v.id)||[]).filter(z=>!O(z))),r()),t("cable_weld",{id:v.id,how:"join",under:v.panel});else{const z=(n.cableBreaks.get(y.from)||[]).find(O),Y=(n.cableBreaks.get(y.to)||[]).find(O);n.cableLinks.push({from:y.from,to:y.to,a:z,b:Y}),t("cable_weld",{id:y.to,from:y.from,how:"link",under:v.panel})}return{prog:1,verb:y.verb}}const S=()=>({breaks:[...n.cableBreaks],links:n.cableLinks.map(v=>({...v}))});function P(v){v&&(n.cableBreaks=new Map(v.breaks.map(([w,E])=>[w,E.map(y=>y.slice())])),n.cableLinks=v.links.map(w=>({...w})),r())}return{powered:p,exposed:u,cutAt:_,weld:m,info:g,snapshot:S,restore:P,feedOf:d,loadOf:h}}const Ir={crateL:1.9,pallet:1.7,crate:.65,tank:.25,leg:.1,top:.6,leaf:.3,plate:.15,debris:.1,plank:.45,sheet:.4,side:.45,door:1.5,monitor:.35,pad:.1,tube:.2,tray:.2,jbox:.25,shard:.05},Bt={wheel:6,reach:2.3,cutRange:2.6,blast:14,cover:.15,pull:40,eject:.45,legKick:1.6,pullMin:3,hatchBurn:.7,light:.3,push:2.4,cableCut:.6,doorTime:.6,cabTime:.45,cabAngle:1.85,body:80,seam:320,arm:.5,impact:5,life:.05,strain:.75,lift:18,drag:1.5,dragForce:700,dragFar:2.4,aimCone:.026},l_={safe:2.6,perM:22,stun:.35,stunMax:2.5,regen:12,wait:5},c_=.05,ju=Math.PI/2,nr=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Qu=n=>[0,Math.sin(n/2),0,Math.cos(n/2)];function ed(n,e,t,i,s){const r=[-i[0],-i[1],-i[2],i[3]],a=$t(r,[n[0]-t[0],n[1]-t[1],n[2]-t[2]]),l=$t(r,e);let c=0,o=1e9;for(let d=0;d<3;d++){if(Math.abs(l[d])<1e-9){if(a[d]<-s[d]||a[d]>s[d])return null;continue}let h=(-s[d]-a[d])/l[d],f=(s[d]-a[d])/l[d];if(h>f&&([h,f]=[f,h]),c=Math.max(c,h),o=Math.min(o,f),c>o)return null}return c>1e-4?c:null}function td(n,e){const t=[],i=(d,h,f,p,u,_)=>{h-d>1e-4&&p-f>1e-4&&_-u>1e-4&&t.push({...n,x0:d,x1:h,y0:f,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}const il=(n,e,t,i)=>{const s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=s[0]*e[0]+s[1]*e[1]+s[2]*e[2],a=s[0]**2+s[1]**2+s[2]**2-i*i;if(a>0&&r>0)return null;const l=r*r-a;if(l<0)return null;const c=-r-Math.sqrt(l);return c>0?c:.001};function u_(n,e,t,{log:i=()=>{},mut:s=new Set,pieces:r=0,seam:a=0,fall:l=null,pieceScale:c=1}={}){const o={t:0,joints:new Map,cutProg:new Map,held:null,heldAt:0,opens:new Map,doors:new Map,windows:new Map,tanks:new Map,cablesCut:new Set,breakers:new Map,p:1,kicks:[],removed:[],burned:[],carry:new Set,drag:!1,slide:new Map,anchored:new Set,sparks:[],strain:null,hp:100,hurtT:9,stun:0,peak:null,exit:!1,leaf:new Map,hatchOpen:new Map,plates:new Map,events:[],evN:0,deaths:0,flash:0,ejected:[],partKind:new Map,partSm:new Map},d=(x,M={})=>{const k={t:+o.t.toFixed(2),kind:x,...M};return o.events.push(k),o.evN++,o.events.length>400&&o.events.shift(),i(k),k};if(t.kind==="rapier"&&!n.doorBodies){n.doorBodies=!0;for(const x of n.doors)if(x.kind==="slide"){const M=x.box,k=[(M.x1-M.x0)/2,(M.y1-M.y0)/2,(M.z1-M.z0)/2].map((X,ye)=>X-(ye===1?.006:.004)),B=[(M.x0+M.x1)/2,(M.y0+M.y1)/2,(M.z0+M.z1)/2];n.parts.push({id:M.id,prefab:x.id,kind:"door",shape:"box",h:k,p:B,yaw:0,mass:40,free:!1,mat:"steelDark"});for(const[X,ye]of[-1,1].entries())n.joints.push({id:`${x.id}.rail${X}`,prefab:x.id,a:M.id,b:"world",at:x.along==="z"?[B[0],M.y1-.06,B[2]+ye*(k[2]-.08)]:[B[0]+ye*(k[0]-.08),M.y1-.06,B[2]],strength:1.2,kind:"rail"})}n.statics=n.statics.filter(x=>!(x.kind==="door"&&n.doors.some(M=>M.id===x.door&&M.kind==="slide"))),n.screenBoxes=n.statics.filter(x=>x.kind==="screen").map(x=>({...x,side:(n.prefabOf[x.prefab]||{}).wall}));for(const x of n.screenBoxes){const M=[(x.x1-x.x0)/2,(x.y1-x.y0)/2,(x.z1-x.z0)/2],k=[(x.x0+x.x1)/2,(x.y0+x.y1)/2,(x.z0+x.z1)/2],B=x.side==="W"||x.side==="E",X=B?2:0,ye=x.side==="W"||x.side==="S"?-1:1;n.parts.push({id:x.id,prefab:x.prefab,kind:"monitor",shape:"box",h:M,p:k,yaw:0,mass:Cs.mass,free:!1,mat:"steelDark",side:x.side});for(const[q,[G,we]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const re=k.slice();re[X]+=G*(M[X]-.05),re[1]+=we*(M[1]-.05),re[B?0:2]-=ye*M[B?0:2],n.joints.push({id:`${x.id}.mt${q}`,prefab:x.prefab,a:x.id,b:"world",at:re,strength:Cs.strength,kind:"mount"})}n.joints.push({id:`${x.id}.hook`,prefab:x.prefab,a:x.id,b:"world",at:k.slice(),strength:.5,kind:"hook"})}n.statics=n.statics.filter(x=>x.kind!=="screen"),n.base=n.statics.slice()}const h=t.kind==="rapier"?q1(n):[],f=new Map(h.map(x=>[x.id,x]));n.tiles=h,n.openNiches=[];for(const x of n.statics)x.kind!=="note"&&t.addStatic(x);for(const x of n.parts)t.addPart(x,{fixed:!x.free}),o.partKind.set(x.id,x.kind),o.partSm.set(x.id,Ir[x.kind]??.3);for(const x of n.joints)t.joint(x.id,x.a,x.b,x.at),o.joints.set(x.id,{...x,la:t.has(x.a)?Sn(t.pose(x.a),x.at):null});const p=o_({S:o,C:n,phys:t,ev:d,mut:s}),u=n_({S:o,C:n,phys:t,ev:d,mut:s,cap:r||Math.round((e.budget&&e.budget.pieces||zt.cap)*c),onSplit:(x,M,k,B)=>{p.split(x,M,k),o.plates.has(x)&&o.plates.delete(x),g(x,B),S(x,B),de(x,B)},onMerge:(x,M)=>p.toFixed(x,M),onBorn:x=>_.eject([x],"рождение"),onWeld:(x,M)=>{o.held&&(o.carry.has(x)||o.carry.has(M))&&Mn()}}),_=W1({S:o,C:n,phys:t,mut:s,ev:d});for(const x of n.parts)x.hinge&&o.leaf.set(x.id,{cab:x.prefab,hinge:x.hinge,p:x.p.slice(),q:[0,0,0,1],h:x.h});function g(x,M){const k=o.leaf.get(x);if(!k)return;o.leaf.delete(x);const B=w(k.hinge,(o.opens.get(k.cab)||{}).open||0),X=zi(B);for(const ye of M){const q=t.pose(ye),G=$t(X,[0,1,2].map(we=>q.p[we]-k.hinge.at[we]));o.leaf.set(ye,{cab:k.cab,hinge:k.hinge,p:G.map((we,re)=>we+k.hinge.at[re]),q:xi(X,q.q),h:t.half(ye)})}}for(const x of n.doors){const M=n.parts.find(k=>k.prefab===x.id&&k.kind==="door");M&&o.slide.set(M.id,{door:x.id,along:x.along,len:x.along==="z"?x.box.z1-x.box.z0:x.box.x1-x.box.x0,p:M.p.slice(),q:[0,0,0,1]})}const m=(x,M)=>{const k=M*(x.len-.1);return[x.p[0]+(x.along==="x"?k:0),x.p[1],x.p[2]+(x.along==="z"?k:0)]};function S(x,M){const k=o.slide.get(x);if(!k)return;o.slide.delete(x);const B=o.doors.get(k.door),X=B.open*(k.len-.1);B.cut=!0;for(const ye of M){const q=t.pose(ye);o.slide.set(ye,{...k,p:[q.p[0]-(k.along==="x"?X:0),q.p[1],q.p[2]-(k.along==="z"?X:0)],q:q.q.slice()})}}const P=x=>o.slide.has(x)&&u.jointsOf(x).some(M=>M.kind==="rail"),v=x=>x?x.kind==="static"&&o.doors.has(x.id)?x.id:x.kind==="part"&&P(x.id)?o.slide.get(x.id).door:"":"",w=(x,M)=>Qu(M*Bt.cabAngle*(x.side===0?-1:1)*x.sg*(x.along==="x"?1:-1)),E=x=>o.leaf.has(x)&&u.jointsOf(x).some(M=>M.kind==="hinge"),y=x=>u.jointsOf(x).some(M=>M.kind!=="hinge"),A=x=>{const M=o.leaf.get(x);if(M)return E(x)?M.cab:"";const k=(n.parts.find(B=>B.id===x)||o.pieces.get(x)||{}).prefab;return o.opens.has(k)&&u.jointsOf(x).some(B=>B.kind==="dowel")?k:""};for(const x of n.opens)o.opens.set(x.id,{...x,open:0,want:0});for(const x of n.doors)o.doors.set(x.id,{...x,open:0,want:0});for(const x of n.windows)o.windows.set(x.id,{...x,hp:x.strength,broken:!1});for(const x of n.parts)x.tank&&o.tanks.set(x.id,{id:x.id,...x.tank,heat:0,gone:!1});const D=new Map;for(const x of n.parts)x.lift&&(D.set(x.id,{...x.lift,y:x.lift.y0,want:0,pt:x,stop:""}),t.setKinematic(x.id,!0));const I=x=>x?x.kind==="part"&&D.has(x.id)?x.id:x.kind==="static"&&x.box&&x.box.lift?x.box.lift:"":"";function O(x){const M=D.get(x);return M?mt(x)?(M.want=M.want?0:1,M.stop="",d("lift_go",{id:x,up:!!M.want}),!0):(d("lift_dead",{id:x}),!1):!1}const z=(x,M)=>{const k=x.pt.p,B=x.pt.h;return!!M&&M.x>k[0]-B[0]-.1&&M.x<k[0]+B[0]+.1&&M.z>k[2]-B[2]-.1&&M.z<k[2]+B[2]+.1&&Math.abs(M.y-(x.y+B[1]))<.1};function Y(x,M){for(const[k,B]of D){if(!t.has(k)||!mt(k))continue;const X=B.want?B.y1:B.y0;if(Math.abs(X-B.y)<1e-4)continue;const ye=Math.sign(X-B.y)*Math.min(Math.abs(X-B.y),B.speed*x),q=B.pt.p,G=B.pt.h,we=[q[0],B.y+ye,q[2]],re=z(B,M),Ve=M&&!re&&M.x>q[0]-G[0]-_n.r&&M.x<q[0]+G[0]+_n.r&&M.z>q[2]-G[2]-_n.r&&M.z<q[2]+G[2]+_n.r&&M.y<B.y&&M.y+(M.h||_n.stand)>B.y-G[1]+ye,Je=t.bodyOverlaps?t.bodyOverlaps(k,we,[0,0,0,1],b=>b!==k&&(ye<0||o.anchored.has(b))).filter(b=>b.depth>.01):[],Oe=t.overlaps(k,we,[0,0,0,1],b=>{const U=n.statics.find(W=>W.id===b);return!!U&&U.kind!=="note"&&!U.lift}).filter(b=>b.depth>.01);if(ye<0&&Ve||Je.length||Oe.length){const b=Ve?"игрок":Je.length?Je[0].id:Oe[0].id;B.stop!==b&&(B.stop=b,d("lift_blocked",{id:k,by:b}));continue}B.stop="",B.y+=ye,t.moveKinematic(k,we,[0,0,0,1]),re&&(M.y=B.y+G[1],M.vy=0,M.ground=!0),Math.abs(X-B.y)<1e-4&&d("lift_stop",{id:k,up:!!B.want})}}for(const[x,M]of Object.entries(n.nodes))M.kind==="breaker"&&o.breakers.set(x,M.on!==!1);const F=new Set(e.trap?_1(e.trap,n.hatches).danger:[]),K=B1({panels:[...n.panels,...h]}),te=new Map([...n.panels,...h].map(x=>[x.id,x])),ee=(x,M)=>x.tile?Jo(x,M):Yl(x,M),Ie=x=>x.tile?da(x):ga(x),ae=Y1({S:o,C:n,room:e,phys:t,ev:d,mut:s,cutter:u});o.openTiles=[],o.filled=new Set,o.hulls=new Map;function Me(){if(t.kind!=="rapier")return;const x=[...o.openTiles.map(q=>da(f.get(q))),...[...o.hulls.values()].map(q=>q.through)],M=q=>["floor","ceil","wall"].includes(q.kind)?x.reduce((G,we)=>G.flatMap(re=>td(re,we)),[q]):[q],k=n.base.flatMap(q=>{const G=M(q);return G.length===1&&G[0]===q?[q]:G.map((we,re)=>({...we,id:`${q.id}~${re}`,of:q.id}))}),B=q=>`${q.id}:${q.x0},${q.x1},${q.y0},${q.y1},${q.z0},${q.z1}`,X=new Map(n.statics.map(q=>[q.id,B(q)])),ye=new Map(k.map(q=>[q.id,B(q)]));for(const[q,G]of X)ye.get(q)!==G&&n.statics.find(we=>we.id===q).kind!=="note"&&t.removeStatic(q);for(const q of k)X.get(q.id)!==ye.get(q.id)&&q.kind!=="note"&&t.addStatic(q);n.statics=k,n.openNiches=x,H.key=null,_.refresh(),u.refreshStatics(),o.carveN=(o.carveN||0)+1}function be(x){const M=f.get(x);!M||M.hull||(o.openTiles.includes(x)||o.openTiles.push(x),o.filled.has(x)||(o.filled.add(x),Ue(M)),Me())}function xe(x){const M=o.openTiles.indexOf(x);M>=0&&(o.openTiles.splice(M,1),Me())}function Ue(x){const M=x.side==="F"&&n.cables.some(k=>k.pts.some((B,X)=>X&&!(Math.max(B[0],k.pts[X-1][0])<x.u0||Math.min(B[0],k.pts[X-1][0])>x.u1||Math.max(B[2],k.pts[X-1][2])<x.v0||Math.min(B[2],k.pts[X-1][2])>x.v1)));if(!s.has("nofill"))for(const{part:k,clips:B}of $1(x,M))n.parts.push(k),t.addPart(k,{fixed:!0}),o.partKind.set(k.id,k.kind),o.partSm.set(k.id,Ir[k.kind]??.2),B.forEach((X,ye)=>{const q={id:`${k.id}.c${ye}`,prefab:x.id,a:k.id,b:"world",at:X,strength:.35,kind:"clip"};q.la=Sn(t.pose(k.id),X),n.joints.push(q),o.joints.set(q.id,q),t.joint(q.id,q.a,"world",X)})}function de(x,M){const k=String(x).split("#")[0],B=n.parts.find(b=>b.id===k);if(!B||B.kind!=="outersheet"||o.windows.has(k))return;const X=n.prefabOf[B.prefab]||{},ye=X.wall||"N",q=ye==="W"||ye==="E"?2:0,G=q===2?0:2,we=B.p[q]-B.h[q],re=B.p[q]+B.h[q],Ve=B.p[1]-B.h[1],Je=B.p[1]+B.h[1],Oe={id:k+".breach",x0:B.p[0]-B.h[0],x1:B.p[0]+B.h[0],y0:Ve,y1:Je,z0:B.p[2]-B.h[2],z1:B.p[2]+B.h[2]};for(const b of M)t.has(b)&&(fe(b),o.ejected.push(b),d("ejected",{id:b,window:k}));o.windows.set(k,{id:k,side:ye,a0:we,a1:re,y0:Ve,y1:Je,strength:9,hp:0,broken:!0,hull:!0,at:B.p.slice(),box:Oe,face:B.p[G]}),o.flash=Math.max(o.flash,.3),d("hull_off",{id:k,face:G===0?"x":"z",outer:!0})}function Fe(x){const M=f.get(x);if(!M||o.hulls.has(x))return;K.take(x);const k=M.tileOf,B=Ls(M,-.4,.02),X={...B},ye=ar(M);o.hulls.set(x,{id:x,through:X});const q=M.side==="W"||M.side==="E"?"x":"z",G=Ls(M,-.06,-.02);o.windows.set(x,{id:x,side:M.side,a0:M.u0,a1:M.u1,y0:M.v0,y1:M.v1,strength:9,hp:0,broken:!0,hull:!0,at:[M.x,(M.v0+M.v1)/2,M.z],box:G}),Me();const we="plate:"+x,re=Zo({...M}),Ve=[M.x-ye[0]*.3,M.y,M.z-ye[2]*.3];t.addPart({id:we,kind:"plate",shape:"box",h:re,p:Ve,q:[0,0,0,1],mass:8},{}),o.partKind.set(we,"plate"),o.partSm.set(we,Ir.plate),o.plates.set(we,x),t.release(we),t.velocity(we,ye.map(Je=>-Je*6)),o.flash=Math.max(o.flash,.25),d("hull_off",{id:x,face:q,tile:k})}function He(x){const M=x.side==="W"||x.side==="E"?2:0,k=M===2?0:2,B=x.face??{W:0,E:n.size[0],S:0,N:n.size[2]}[x.side],X=x.side==="W"||x.side==="S"?1:-1,ye=6;let q=0;const G=t.bodies().filter(we=>o.anchored.has(we)&&u.jointsOf(we).some(re=>u.jointKind(re)==="seam")).map(we=>({s:t.pose(we),P:u.polyOf(we),bb:t.aabb(we)}));for(let we=0;we<ye;we++)for(let re=0;re<ye;re++){const Ve=x.a0+(x.a1-x.a0)*(we+.5)/ye,Je=x.y0+(x.y1-x.y0)*(re+.5)/ye,Oe=[0,Je,0];Oe[M]=Ve,Oe[k]=B+X*.6;const b=[0,0,0];b[k]=-X,G.some(U=>Fr(Sn(U.s,Oe),$t(zi(U.s.q),b),U.P,1.1))&&q++}return q/(ye*ye)}let We=0;function Xe(){if(!(o.t<We)){We=o.t+.25;for(const x of o.windows.values())if(x.broken){const M=s.has("noseal")?0:He(x);x.cover=M;const k=M>=.9;k!==!!x.sealed&&(x.sealed=k,d(k?"sealed":"unsealed",{id:x.id,cover:+M.toFixed(2)}))}}}const Ze=(x,M)=>{const k=t.half(x),B=k.map(q=>2*q).sort((q,G)=>G-q),X=Math.max(M.a1-M.a0,M.y1-M.y0),ye=Math.min(M.a1-M.a0,M.y1-M.y0);return B[1]<X&&B[2]<ye&&!(B[1]>ye&&B[0]>X)},ft=n.size[0]*n.size[1]*n.size[2],Ye=a_({S:o,C:n,ev:d,mut:s,nicheOfPanel:x=>{const M=te.get(x);return M&&M.face==="+y"?Ie(M):null}}),pt=()=>Ye.powered();let st=pt();const ot=new Set(n.edges.flat()),mt=x=>!ot.has(x)||st.has(x),Dt=()=>{const x=st;st=pt();for(const M of ot)x.has(M)!==st.has(M)&&!o.breakers.has(M)&&d(st.has(M)?"power_on":"power_off",{id:M})},kt=x=>[...o.joints.values()].some(M=>M.a===x||M.b===x);function wt(x,M="резак"){const k=o.joints.get(x);if(!k)return!1;o.joints.delete(x),o.beads.delete(x),t.unjoint(x),d("joint_cut",{id:x,prefab:k.prefab,why:M});const B=X=>[...o.joints.values()].filter(ye=>ye.a===X||ye.b===X).length;for(const X of[k.a,k.b]){if(X==="world"||!t.has(X))continue;const ye=o.partKind.get(X),q=ye==="top"?3:1;if(B(X)<q&&!(t.kind==="rapier"&&u.assembly(X).world)){t.release(X);const G=t.pose(X),we=t.mass(X)||1;if(G&&ye==="leg"&&k.kind==="weld"){const re=n.parts.find(W=>W.id===k.a)||{},Ve=re.p||G.p,Je=G.p[0]-Ve[0],Oe=G.p[2]-Ve[2],b=Math.hypot(Je,Oe)||1,U=t.half(X)[1];o.kicks.push({id:X,v:[Je/b*we*Bt.legKick,0,Oe/b*we*Bt.legKick],at:[G.p[0],G.p[1]-U*.9,G.p[2]]})}G&&ye==="leaf"&&o.kicks.push({id:X,v:[(Math.random()-.5)*we*.4,0,(Math.random()-.5)*we*.4],at:G.p}),d("part_free",{id:X})}}return!0}let jt="";function Ge(x=!1){if(t.kind!=="rapier")return;const M=`${o.joints.size}:${o.weldN}:${o.splitN}:${o.removed.length}:${o.held}`;if(M===jt&&!x)return;jt=M;for(const X of[...o.joints.values()])(!t.has(X.a)||X.b!=="world"&&!t.has(X.b))&&(o.joints.delete(X.id),o.beads.delete(X.id));const k=new Set,B=new Set;for(const X of o.joints.values())if(!k.has(X.a)){const ye=u.assembly(X.a);for(const q of ye.ids)k.add(q),ye.world&&!o.carry.has(q)&&B.add(q)}for(const X of B)t.anchor(X,!0);for(const X of o.anchored)!B.has(X)&&t.has(X)&&t.anchor(X,!1);o.anchored=B}function Ke(x){if(!x||!x.ground)return null;let M=null,k=.05;for(const B of o.extra||[])B.id&&t.has(B.id)&&x.x>B.x0-.23&&x.x<B.x1+.23&&x.z>B.z0-.23&&x.z<B.z1+.23&&Math.abs(B.y1-x.y)<k&&(k=Math.abs(B.y1-x.y),M=B.id);return M}function at(x){const M=t.aabb(x),k=[];if(M)for(const B of t.bodies()){if(B===x)continue;const X=t.aabb(B);X&&Math.abs(X.y1-M.y0)<.035&&M.x0<X.x1&&M.x1>X.x0&&M.z0<X.z1&&M.z1>X.z0&&k.push(B)}return k}function ct(x,M=0){const k=new Map,B=(ye,q,G)=>{k.has(ye)||k.set(ye,[]),k.get(ye).push({m:q,at:G})},X=Ke(x);if(X){let ye=Bt.body;for(const G of o.carry)o.drag||(ye+=t.mass(G)||0);let q=X;for(let G=0;G<6&&q&&!o.anchored.has(q);G++)q=at(q)[0];q&&B(q,ye*(1+M/Bt.impact),[x.x,x.y,x.z])}for(const ye of t.bodies()){if(o.anchored.has(ye)||o.carry.has(ye))continue;let q=ye;for(let G=0;G<6&&q&&!o.anchored.has(q);G++)q=at(q)[0];q&&B(q,t.mass(ye)||0,t.pose(ye).p)}return k}const ne=a||e.budget&&e.budget.seam||Bt.seam;function Nt(x,M=0){const k=ct(x,M),B=[],X=new Set;for(const ye of o.anchored){if(X.has(ye))continue;const q=u.assembly(ye);for(const re of q.ids)X.add(re);const G=[...q.js].filter(re=>u.jointKind(re)==="seam"),we=[...q.js].filter(re=>re.b==="world").length;for(const re of G){let Ve=q.ids,Je=1;if(re.b==="world")Je=1/we;else{const W=se=>{const _e=new Set([se]),ge=[se];let ze=!1;for(;ge.length;){const le=ge.pop();for(const Q of q.js)if(!(Q===re||Q.a!==le&&Q.b!==le)){if(Q.b==="world"){ze=!0;continue}for(const ke of[Q.a,Q.b])_e.has(ke)||(_e.add(ke),ge.push(ke))}}return{ids:[..._e],w:ze}},ie=W(re.a),pe=W(re.b);if(ie.w===pe.w)continue;Ve=ie.w?pe.ids:ie.ids}const Oe=u.worldAt(re);let b=0;const U=(W,ie)=>{b+=W*(1+Math.hypot(ie[0]-Oe[0],ie[2]-Oe[2])/Bt.arm)};for(const W of Ve){U(t.mass(W)||0,t.pose(W).p);for(const ie of k.get(W)||[])U(ie.m,ie.at)}B.push({j:re,at:Oe,load:b*Je,k:b*Je/ne})}}return B}let ut=0;function lt(x,M=0){if(!o.beads.size){o.strain=null;return}if(!(o.t<ut&&!M)){ut=o.t+.2,o.strain=null;for(const k of Nt(x,M))k.k>1&&!s.has("strongseam")?(qe(k.at,34),wt(k.j.id,"перегруз"),d("seam_broke",{id:k.j.id,load:Math.round(k.load),cap:ne,at:k.at.map(B=>+B.toFixed(2))}),o.flash=Math.max(o.flash,.12),Ge(!0)):k.k>Bt.strain&&(qe(k.at,3),(!o.strain||k.k>o.strain.k)&&(o.strain={k:k.k,id:k.j.id,t:o.t}))}}const qe=(x,M)=>{o.sparks.push({at:x.slice(),n:M,t:o.t,seed:o.sparkN=(o.sparkN||0)+1}),o.sparks.length>6&&o.sparks.shift()},Mt={...l_,...n.fall||{},...l||{}};function V(x,M){if(!M||M.ground===void 0)return;if(o.stun=Math.max(0,o.stun-x),o.hurtT+=x,o.hurtT>Mt.wait&&o.hp<100&&(o.hp=Math.min(100,o.hp+Mt.regen*x)),!M.ground){o.peak=o.peak===null?M.y:Math.max(o.peak,M.y);return}if(o.peak===null)return;const k=o.peak-M.y,B=Ke(M);if(o.peak=null,k<.05)return;o.anchored.size&&lt(M,Math.sqrt(28*k));const X=k-Mt.safe;if(X<=0||s.has("nofall"))return;const ye=Math.round(X*Mt.perM);o.hp=Math.max(0,o.hp-ye),o.hurtT=0,o.stun=Math.min(Mt.stunMax,X*Mt.stun+.3),o.hurt=1,d("fall",{h:+k.toFixed(2),dmg:ye,hp:Math.round(o.hp),on:B||"пол"}),o.hp<=0&&(o.deaths++,o.hp=100,o.stun=0,o.held&&Ui(),d("death",{cause:"fall",h:+k.toFixed(2)}),M.respawn&&M.respawn())}function Z(x){if(!o.held||s.has("rideheld"))return;const M=Ke(x);if(!M||o.anchored.has(M))return;const k=new Set([M]),B=[M];for(;B.length;){const X=B.pop();if(o.carry.has(X)){Mn(),d("ride_off",{id:X});return}for(const ye of at(X))!k.has(ye)&&!o.anchored.has(ye)&&(k.add(ye),B.push(ye))}}function L(){if(o.drag)return{speed:.42,jump:.35};if(!o.held)return{speed:1,jump:1};let x=0;for(const M of o.carry)x+=t.mass(M)||0;return{speed:Math.max(.35,1-.45*(o.partSm.get(o.held)??.3)),jump:Math.max(.45,1-x/45)}}function C(x){if(!o.held||o.drag)return!1;o.turn=((o.turn??-1)+1)%3;const M=t.half(o.held),k=[0,1,2].sort((U,W)=>M[W]-M[U]),B=Math.abs(Math.sin(x.yaw))>Math.abs(Math.cos(x.yaw))?[-Math.sign(Math.sin(x.yaw)),0,0]:[0,0,-Math.sign(Math.cos(x.yaw))],X=[0,1,0],ye=[B[1]*X[2]-B[2]*X[1],B[2]*X[0]-B[0]*X[2],B[0]*X[1]-B[1]*X[0]],q=o.turn===0?[B,ye,X]:o.turn===1?[ye,B,X]:[X,ye,B],G=[];k.forEach((U,W)=>{G[U]=q[W]}),G[0][0]*(G[1][1]*G[2][2]-G[1][2]*G[2][1])-G[0][1]*(G[1][0]*G[2][2]-G[1][2]*G[2][0])+G[0][2]*(G[1][0]*G[2][1]-G[1][1]*G[2][0])<0&&(G[k[2]]=G[k[2]].map(U=>-U));const re=(U,W)=>G[W][U],Ve=re(0,0)+re(1,1)+re(2,2);let Je;if(Ve>0){const U=Math.sqrt(Ve+1)*2;Je=[(re(2,1)-re(1,2))/U,(re(0,2)-re(2,0))/U,(re(1,0)-re(0,1))/U,U/4]}else if(re(0,0)>re(1,1)&&re(0,0)>re(2,2)){const U=Math.sqrt(1+re(0,0)-re(1,1)-re(2,2))*2;Je=[U/4,(re(0,1)+re(1,0))/U,(re(0,2)+re(2,0))/U,(re(2,1)-re(1,2))/U]}else if(re(1,1)>re(2,2)){const U=Math.sqrt(1+re(1,1)-re(0,0)-re(2,2))*2;Je=[(re(0,1)+re(1,0))/U,U/4,(re(1,2)+re(2,1))/U,(re(0,2)-re(2,0))/U]}else{const U=Math.sqrt(1+re(2,2)-re(0,0)-re(1,1))*2;Je=[(re(0,2)+re(2,0))/U,(re(1,2)+re(2,1))/U,U/4,(re(1,0)-re(0,1))/U]}const Oe=t.pose(o.held),b=xi(Je,zi(Oe.q));for(const U of o.carry){const W=t.pose(U),ie=$t(b,[0,1,2].map(pe=>W.p[pe]-Oe.p[pe]));t.setPose(U,U===o.held?Oe.p:[0,1,2].map(pe=>Oe.p[pe]+ie[pe]),U===o.held?Je:xi(b,W.q),!1),U===o.held&&t.moveKinematic(U,Oe.p,Je)}return d("turn",{id:o.held,mode:o.turn}),!0}const J=()=>n.statics.filter(x=>x.kind!=="glass"&&x.kind!=="note"&&!(x.kind==="door"&&(o.doors.get(x.door)||{}).open>.5));function Se(x,M){const k=[M[0]-x[0],M[1]-x[1],M[2]-x[2]],B=Math.hypot(...k);if(B<.001)return!1;const X=k.map(q=>q/B);return!!tr(x,X,J(),B-.05)}function fe(x){(o.held===x||o.carry&&o.carry.has(x))&&Mn(),t.remove(x),o.removed.push(x),s.has("keepgone")||u.forget(x)}function Le(x){const M=o.tanks.get(x);if(!M||M.gone)return;const k=t.pose(x),B=k?k.p:[0,0,0];M.gone=!0,M.at=B.slice(),(o.held===x||o.carry.has(x))&&Mn(),fe(x);const X=Bt.blast*M.charge,ye=[];for(const q of t.bodies()){const G=t.pose(q);if(!G)continue;const we=nr(G.p,B),re=Se(B,G.p)?Bt.cover:1,Ve=X/(1+we*we)*re;if(we>M.radius||Ve<.2)continue;const Je=we>.001?[(G.p[0]-B[0])/we,(G.p[1]-B[1])/we+.3,(G.p[2]-B[2])/we]:[0,1,0];kt(q)||t.release(q),t.impulse(q,Je.map(Oe=>Oe*Ve*(t.mass(q)||1))),ye.push(q)}for(const[q,G]of[...o.joints]){const we=u.worldAt(G),re=nr(we,B);X/(1+re*re)*(Se(B,we)?Bt.cover:1)>=G.strength*el.blastK&&wt(q,"взрыв")}for(const q of o.windows.values()){if(q.broken)continue;const G=nr(q.at,B);X/(1+G*G)*(Se(B,q.at)?Bt.cover:1)>=q.strength*el.blastK*.8&&Ne(q.id,"взрыв")}o.flash=1,o.blast={at:B,K:X,t:o.t},d("explode",{id:x,at:B.map(q=>+q.toFixed(2)),hit:ye.length})}function Ne(x,M){const k=o.windows.get(x);!k||k.broken||(k.broken=!0,k.hp=0,t.setStatic(x,!1),d("window_broken",{id:x,why:M}))}function Ee(x){const M=o.doors.get(x);return!M||M.open>=1?!1:(M.want=1,M.manual=!0,d("door_wheel",{id:x,powered:mt(x)}),!0)}function De(x){const M=o.doors.get(x);return M?M.kind==="sealed"?(d("door_sealed",{id:x}),!1):mt(x)?(M.want=M.want?0:1,d(M.want?"door_open":"door_close",{id:x}),!0):(d("door_dead",{id:x}),!1):!1}function R(x){const M=o.opens.get(x);return M?([...o.leaf].some(([k,B])=>B.cab===x&&E(k)&&y(k))&&d("cab_welded",{id:x}),M.want=M.want?0:1,d(M.want?"cab_open":"cab_close",{id:x}),!0):!1}function T(x){return o.breakers.has(x)?(o.breakers.set(x,!o.breakers.get(x)),d("breaker",{id:x,on:o.breakers.get(x)}),Dt(),!0):!1}let H={key:null,boxes:null};function $(){const x=n.panels.filter(X=>K.view(X.id).plate!=="on").map(X=>X.id),M=x.join(",")+"|"+(o.carveN||0);if(H.key===M)return H.boxes;const k=x.map(X=>Ie(te.get(X)));let B=n.statics;return k.length&&(B=n.statics.flatMap(X=>X.kind==="floor"||X.kind==="ceil"||X.kind==="wall"?k.reduce((ye,q)=>ye.flatMap(G=>td(G,q)),[X]):[X])),H={key:M,boxes:B},B}const j=new Map;for(const x of h)if(!x.hull)for(let M=x.u0+.25;M<x.u1;M+=.5)for(let k=x.v0+.25;k<x.v1;k+=.5)j.set(`${x.side}:${Math.floor(M/.5)}:${Math.floor(k/.5)}`,x);function me(x,M,k){const B=x.box.kind;if(!h.length||!["wall","floor","ceil"].includes(B))return x;const X=[0,1,2].map(Oe=>M[Oe]+k[Oe]*x.t),ye=B==="wall"?x.box.side:B==="floor"?"F":"C",[q,G]=ye==="W"||ye==="E"?[X[2],X[1]]:"SN".includes(ye)?[X[0],X[1]]:[X[0],X[2]],we={W:X[0],E:n.size[0]-X[0],S:X[2],N:n.size[2]-X[2],F:X[1],C:n.size[1]-X[1]}[ye];if(Math.abs(we)>.02)return{...x,box:{...x.box,kind:"truss"},id:"truss"};if("WESN".includes(ye)&&n.portals.find(b=>b.side===ye&&q>b.a0-.13&&q<b.a1+.13&&G>b.y0-.02&&G<b.y1+.13))return{...x,box:{...x.box,kind:"gate"},id:"gate"};const re=j.get(`${ye}:${Math.floor(q/.5)}:${Math.floor(G/.5)}`);if(!re)return{...x,box:{...x.box,kind:"truss"},id:"truss",shell:B};const Ve=K.view(re.id);if(Ve.seated)return{kind:"plate",id:re.id,t:x.t,n:x.n,seated:!0,box:x.box};if(Ve.plate!=="on")return s.has("rimwall")?x:{...x,box:{...x.box,kind:"truss"},id:"truss"};const Je=[0,1,2,3].find(Oe=>!Ve.bolts[Oe]&&nr(Jo(re,Oe),X)<ri.bolt);return Je!==void 0?{kind:"bolt",id:re.id,i:Je,t:x.t,n:x.n,box:x.box}:{kind:"plate",id:re.id,t:x.t,n:x.n,box:x.box}}function ve(x,M,k=Bt.cutRange){const B=[],X=tr(x,M,$().filter(q=>q.kind!=="note").filter(q=>q.kind!=="glass"||!(o.windows.get(q.id)||{}).broken).filter(q=>!(q.kind==="door"&&(o.doors.get(q.door)||{}).open>.5)),k);X&&B.push(me({kind:"static",id:X.box.prefab||X.box.of||X.box.id,box:X.box,t:X.t,n:X.n},x,M));for(const q of o.openTiles){const G=f.get(q+".hull");if(!G)continue;const we=K.view(G.id);if(we.plate!=="on")continue;const re=tr(x,M,[Ls(G,-.01,.012)],k);if(!re)continue;const Ve=[0,1,2].map(Oe=>x[Oe]+M[Oe]*re.t),Je=[0,1,2,3].find(Oe=>!we.bolts[Oe]&&nr(Jo(G,Oe),Ve)<ri.bolt);B.push(Je!==void 0?{kind:"bolt",id:G.id,i:Je,t:re.t-.001,n:ar(G)}:{kind:"plate",id:G.id,t:re.t-.001,n:ar(G)})}for(const q of t.bodies()){if(q===o.held||o.carry.has(q))continue;const G=t.pose(q),we=t.poly(q);if(!we&&ed(x,M,G.p,G.q,t.half(q))===null)continue;const re=Fr(Sn(G,x),$t([-G.q[0],-G.q[1],-G.q[2],G.q[3]],M),we||u.polyOf(q),k);re&&B.push({kind:"part",id:q,t:re.t,n:$t(G.q,re.n),cut:re.cut})}for(const q of o.merged){const G=Fr(Sn(q,x),$t([-q.q[0],-q.q[1],-q.q[2],q.q[3]],M),q.poly,k);G&&B.push({kind:"static",id:q.id,box:{kind:"scrap"},t:G.t,n:$t(q.q,G.n)})}for(const q of p.ids()){const G=p.pose(q);if(!G)continue;const we=ed(x,M,G.p,G.q,i_);we!==null&&we<k&&B.push({kind:"note",id:q,t:we-.004})}for(const q of n.panels){const G=K.view(q.id);if(G.plate==="on"&&!G.seated){for(let Ve=0;Ve<4;Ve++)if(!G.bolts[Ve]){const Je=il(x,M,Yl(q,Ve),.06);Je!==null&&Je<k&&B.push({kind:"bolt",id:q.id,i:Ve,t:Je-.02})}const we=Uu(q),re=tr(x,M,[we],k);re&&B.push({kind:"plate",id:q.id,t:re.t,n:re.n})}else if(G.seated){const we=tr(x,M,[Uu(q)],k);we&&B.push({kind:"plate",id:q.id,t:we.t,seated:!0})}else for(const we of Be(q.id)){const re=il(x,M,we.at,.1);re!==null&&re<k&&B.push({kind:"cable",id:we.id,panel:q.id,at:we.at,t:re})}}for(const q of o.openTiles)if(f.get(q).side==="F")for(const G of Be(q)){const we=il(x,M,G.at,.1);we!==null&&we<k&&B.push({kind:"cable",id:G.id,panel:q,at:G.at,t:we})}for(const q of n.hatches){const G=s.has("nohatch")?0:c_,we={x0:q.x0-G,x1:q.x1+G,y0:-.02,y1:.012,z0:q.z0-G,z1:q.z1+G},re=tr(x,M,[we],k);re&&B.push({kind:"hatch",id:q.id,t:re.t,number:q.number,n:[0,1,0]})}B.sort((q,G)=>q.t-G.t);const ye=B[0]||null;return ye&&(ye.at=ye.at||[x[0]+M[0]*ye.t,x[1]+M[1]*ye.t,x[2]+M[2]*ye.t]),ye}function ue(x,M){const k=[-x[2],0,x[0]],B=Math.hypot(...k)||1,X=Math.hypot(...k)<1e-6?[1,0,0]:k.map(q=>q/B),ye=[X[1]*x[2]-X[2]*x[1],X[2]*x[0]-X[0]*x[2],X[0]*x[1]-X[1]*x[0]];return[...Array(8).keys()].map(q=>{const G=q*ju/2,we=[0,1,2].map(Ve=>x[Ve]+M*(Math.cos(G)*X[Ve]+Math.sin(G)*ye[Ve])),re=Math.hypot(...we);return we.map(Ve=>Ve/re)})}function Pe(x,M,k=Bt.cutRange){o.ray={o:x,d:M};const B=ve(x,M,k);if(B&&B.kind!=="static"&&!((B.kind==="plate"||B.kind==="bolt")&&B.box)||s.has("seethrough"))return B;let X=null;for(const ye of ue(M,.012)){const q=ve(x,ye,k);q&&q.kind==="part"&&q.t<(B?B.t:99)-.05&&(!X||q.t<X.t)&&(X=q)}return X||B}function Ae(x,M,k=Bt.reach){const B=ve(x,M,k);if(o.held||o.noteHeld||_t(B)||s.has("noaid"))return B;const X=t.bodies().filter(q=>o.pieces.has(q)&&Vt(q)&&Math.min(...t.half(q))<.08&&nr(t.pose(q).p,x)<k+.5);let ye=null;if(X.length)for(const q of ue(M,Bt.aimCone))for(const G of X){const we=t.pose(G),re=Fr(Sn(we,x),$t(zi(we.q),q),u.polyOf(G),k);re&&(!ye||re.t<ye.t)&&!(B&&B.t<re.t-.15)&&(ye={kind:"part",id:G,t:re.t,n:$t(we.q,re.n),at:x.map((Ve,Je)=>Ve+q[Je]*re.t)})}return ye||B}const Be=x=>Ye.exposed(x),$e=x=>{const M=f.get(x);M&&M.hull&&K.loose(x)&&Fe(x)};function he(x,M,k=null,B="cut"){if(B==="weld"&&x&&x.kind==="cable"){const X=Ye.weld(x,M,mt);return X.prog>=1&&Dt(),X.why?"":"кабель"}if(B==="weld"&&!(x&&x.kind==="plate"&&x.seated))return!x&&!o.held||u.weld(x,M).why?"":"сварка";if(!x)return"";if(x=Ot(x),x.kind==="bolt"){const X=K.cut(x.id,x.i,M);return X!==null&&X>=1&&(d("bolt_cut",{id:x.id,i:x.i}),$e(x.id)),"болт"}if(x.kind==="plate"){const X=K.view(x.id);if(X.seated)return K.weld(x.id,M)>=1&&(d("panel_weld",{id:x.id}),xe(x.id)),"шов";const ye=X.bolts.findIndex(q=>!q);return ye>=0&&K.cut(x.id,ye,M)>=1&&(d("bolt_cut",{id:x.id,i:ye}),$e(x.id)),"болт"}if(x.kind==="cable")return Ye.cutAt(x,M)>=1&&Dt(),"кабель";if(x.kind==="static"){const X=o.windows.get(x.id);return X&&!X.broken?(X.hp-=M,X.hp<=0&&Ne(X.id,"резак"),"стекло"):""}if(x.kind==="part"){const X=o.tanks.get(x.id);if(X)return X.heat+=M,X.heat>=X.fuse&&Le(X.id),"баллон";if(o.t-(o.cutT??-9)>.12&&(o.cutLock=null),o.cutT=o.t,o.cutLock&&o.cutLock.has(x.id)&&!s.has("nolock"))return"крепление";const ye=o.evN,q=()=>{for(const Je of o.events.slice(-(o.evN-ye)||o.events.length))if(Je.kind==="split"||Je.kind==="joint_cut")if(o.cutLock=o.cutLock||new Set,Je.kind==="split")for(const Oe of Je.into)o.cutLock.add(Oe);else o.cutLock.add(x.id)},G=u.nearJoint(x.id,x.at),we=o.stroke&&o.stroke.id===x.id;if(k&&u.canSplit(x.id)&&(we||!G))return u.stroke(x,k.o,k.d,M),o.evN>ye&&q(),"деталь";const re=G;if(!re)return"";const Ve=(o.cutProg.get(re.id)||0)+M*el.cutRate;return o.cutProg.set(re.id,Ve),Ve>=re.strength&&(wt(re.id),u.note("крепление",x.id,{out:re.kind}),k&&q()),"крепление"}return""}function tt(x){if(!x)return"";const M=x.id;if(x.kind==="static")return o.breakers.has(M)?(T(M),"щиток"):x.box&&x.box.kind==="wheel"?(Ee(x.box.door),"штурвал"):I(x)?(O(I(x)),"платформа"):v(x)?(De(v(x)),"дверь"):o.opens.has(M)?(R(M),"шкаф"):"";if(x.kind==="note")return d("read",{id:M,key:n.prefabOf[M].text}),"запись";if(x.kind==="part"){const k=v(x);if(k)return De(k),"дверь";const B=A(M);if(B)return R(B),"шкаф"}return""}function gt(x){if(!x)return"";if(x.kind==="static")return o.breakers.has(x.id)?"breaker":x.box&&x.box.kind==="wheel"?"wheel":I(x)?"lift":o.doors.has(x.id)?o.doors.get(x.id).want?"shut":"open":o.opens.has(x.id)?o.opens.get(x.id).want?"shut":"open":"";if(x.kind==="note")return"read";if(x.kind==="part"){const M=v(x);if(M)return o.doors.get(M).want?"shut":"open";const k=A(x.id);if(k)return o.opens.get(k).want?"shut":"open"}return""}const _t=x=>!!x&&!o.held&&!o.noteHeld&&(x.kind==="note"||x.kind==="plate"&&K.loose(x.id)&&!yt(x.id)||x.kind==="part"&&Vt(x.id)||Gt(x)),Gt=x=>!!x&&x.kind==="static"&&!!x.box&&x.box.kind==="scrap",Ot=x=>Gt(x)&&u.thaw(x.id)?{...x,kind:"part",box:void 0}:x,Jt=x=>!!x&&(Gt(x)||x.kind==="part"&&u.canSplit(x.id)||x.kind==="bolt"||x.kind==="cable"||x.kind==="plate"&&K.view(x.id).bolts.some(M=>!M)||x.kind==="static"&&o.windows.has(x.id)&&!o.windows.get(x.id).broken||x.kind==="part"&&(o.tanks.has(x.id)||u.nearJoint(x.id,x.at)));function nt(x){if(!x)return null;if(x.kind==="bolt")return{verb:"снять"};if(x.kind==="plate")return x.seated?{verb:"прихватить"}:K.view(x.id).bolts.some(k=>!k)?{verb:"болты",n:K.view(x.id).bolts.filter(k=>!k).length}:{verb:"сорвать"};if(x.kind==="cable")return{verb:"перерезать"};if(x.kind==="note")return null;if(Gt(x))return{verb:"резать"};if(x.kind==="static"){const k=o.windows.get(x.id);return k&&!k.broken?{verb:"разбить"}:{verb:"нет",shell:!!x.box&&["wall","floor","ceil","stub","truss","gate"].includes(x.box.kind)}}if(x.kind==="hatch")return{verb:"нет"};if(o.tanks.has(x.id))return{verb:"взорвётся"};const M=u.nearJoint(x.id,x.at);return M&&!(o.stroke&&o.stroke.id===x.id)?{verb:"снять",j:M}:Xt(x.id)?{verb:"сорвать"}:{verb:u.canSplit(x.id)?"резать":"нет"}}function Zt(x){if(!x||x.kind!=="part"||!t.has(x.id))return null;const M=u.assembly(x.id);if(!Vt(x.id)){const k=u.jointsOf(x.id).filter(ye=>ye.kind!=="hook"),B=k.length?k:[...M.js],X=B.length?u.jointKind(B[0]):"";return X?{why:"держится",kind:X,n:B.length}:null}return ln(x.id)?{why:"тяжело"}:null}function ht(x){if(!x)return 0;if(x.kind==="part"&&o.tanks.has(x.id))return o.tanks.get(x.id).heat/o.tanks.get(x.id).fuse;if(o.weld&&x.kind==="part")return o.weld.prog;if(o.stroke&&o.stroke.id===x.id)return o.stroke.prog;if(x.kind==="part"){const M=u.nearJoint(x.id,x.at);return M?(o.cutProg.get(M.id)||0)/M.strength:0}if(x.kind==="cable")return Math.max(o.cutProg.get("cable:"+x.id+":"+x.panel)||0,o.cutProg.get("cweld:"+x.id+":"+x.panel)||0)/Bt.cableCut;if(x.kind==="static"&&o.windows.has(x.id)){const M=o.windows.get(x.id);return 1-M.hp/M.strength}return 0}const yt=x=>{const M=f.get(x);if(!M)return!1;const k=Ls(M,-.05,.06);return[...o.joints.values()].some(B=>B.b==="world"&&u.jointKind(B)==="seam"&&(X=>X[0]>k.x0&&X[0]<k.x1&&X[1]>k.y0&&X[1]<k.y1&&X[2]>k.z0&&X[2]<k.z1)(u.worldAt(B)))},Xt=x=>o.screens.has(x)&&!ae.mounted(x)&&u.jointsOf(x).every(M=>M.kind==="hook")&&u.jointsOf(x).length>0,Vt=x=>{if(!x||!t.has(x)||D.has(x))return!1;if(Xt(x))return!0;const M=u.assembly(x);return!M.world&&(M.ids.length===1||M.piece||!M.bolts)},ln=x=>{const M=u.assembly(x);return M.mass>Bt.lift&&(M.ids.length>1||o.pieces.has(x))&&t.kind==="rapier"},Qn=x=>!u.jointsOf(x).length;function _s(x,M){o.held=x,o.turn=-1,o.drag=!M,o.carry=new Set(u.assembly(x).ids);for(const k of o.carry)t.carry(k,!0)}function Mn(){for(const k of o.carry)t.carry(k,!1);const x=o.held,M=o.drag;o.carry=new Set,o.held=null,o.drag=!1,x&&t.has(x)&&!M&&t.setKinematic(x,!1)}function qn(x){if(o.noteHeld)return!1;if(o.held)return Ui();if(!x)return!1;if(x=Ot(x),x.kind==="note")return p.take(x.id);if(x.kind==="plate"&&K.loose(x.id)&&yt(x.id))return d("plate_welded",{id:x.id}),!1;if(x.kind==="plate"&&K.loose(x.id)){K.take(x.id);const M=te.get(x.id),k="plate:"+x.id,B=M.tile||M.face==="+y"||M.face==="-y"?[0,0,0,1]:M.face[1]==="x"?Qu(ju):[0,0,0,1],X=M.tile?Zo(M):M.face[1]==="y"?[rn.w/2,.012,rn.w/2]:M.face[1]==="x"?[.012,rn.w/2,rn.w/2]:[rn.w/2,rn.w/2,.012];return t.addPart({id:k,kind:"plate",shape:"box",h:X,p:M.tile?[0,1,2].map(ye=>[M.x,M.y,M.z][ye]+ar(M)[ye]*.03):[M.x,M.y+.02,M.z],q:B,mass:M.tile?Math.max(2,ri.mass*(M.u1-M.u0)*(M.v1-M.v0)):3},{}),M.tile&&be(M.id),o.partKind.set(k,"plate"),o.partSm.set(k,Ir.plate),o.plates.set(k,x.id),d("panel_off",{id:x.id}),_s(k,!0),t.setKinematic(k,!0,s.has("ghostplate")&&M.tile),!0}if(x.kind==="part"&&Vt(x.id)){const M=x.id;if(Xt(M)){for(const B of u.jointsOf(M))wt(B.id,"захват");ae.calm(M)}const k=ln(M);return _s(M,!k),k||t.setKinematic(M,!0,!!(o.pieces.get(M)||{}).mate&&!s.has("rambo")),d(k?"drag":"grab",{id:M}),!0}return!1}function Ui(x=null){const M=o.held,k=[...o.carry],B=o.drag;if(!M)return!1;if(Mn(),B)return d("drop",{id:M}),!0;const X=o.plates.get(M);if(X&&!x){const q=t.pose(M);if(!(te.get(X)||{}).hull&&K.seat(X,q.p))return t.remove(M),o.plates.delete(M),d("panel_seat",{id:X}),!0}if(!x&&o.screens.has(M)&&ae.seat(M))return!0;o.screens.has(M)&&ae.calm(M);const ye=!x&&u.snapPose(M);return ye?(t.setPose(M,ye.p,ye.q,!1),t.velocity(M,[0,0,0]),d("snap",{id:M,to:o.pieces.get(M).mate.id}),!0):(_.eject(k.length?k:[M],"отпущен"),x&&t.velocity(M,x),d(x?"throw":"drop",{id:M}),!0)}function Fs(x,M=1){if(!o.held)return!1;const k=o.held;return Ui(a1(x,o.partSm.get(k)??.3,M))}function ys(x){const M=Math.cos(x.pitch),k=[-Math.sin(x.yaw)*M,Math.sin(x.pitch),-Math.cos(x.yaw)*M],B=t.half(o.held)||[.2,.2,.2],X=Math.max(...B),ye=ku.dist+X,q=Math.max(ye*M,_n.r+Math.hypot(B[0],B[2])*.75+.05),G=Math.max(x.y+Math.min(...B),x.y+x.eye-ku.drop+k[1]*ye);return[x.x-Math.sin(x.yaw)*q,G,x.z-Math.cos(x.yaw)*q]}function Os(x,M){const k=x.hinge,B=[x.p[0]-k.at[0],x.p[1]-k.at[1],x.p[2]-k.at[2]],X=w(k,M),ye=$t(X,B);return{p:[k.at[0]+ye[0],k.at[1]+ye[1],k.at[2]+ye[2]],q:xi(X,x.q||[0,0,0,1])}}function ns(x,M){const k=o.held,B=t.pose(k),X=ys(M);if(!B)return Mn();const ye=[X[0]-B.p[0],X[2]-B.p[2]],q=Math.hypot(...ye);if(q>Bt.dragFar)return d("drop",{id:k,why:"далеко"}),Mn();const G=u.assembly(k).mass,we=Math.min(Bt.drag,q*4),re=q>.02?we/q:0,Ve=[ye[0]*re-B.v[0],ye[1]*re-B.v[2]],Je=Math.hypot(...Ve)*G/x,Oe=Math.min(1,Bt.dragForce/(Je||1));t.impulse(k,[Ve[0]*G*Oe,0,Ve[1]*G*Oe])}function wi(x,M){o.t+=x;for(const G of o.doors.values()){const we=G.open,re=G.box;!G.want&&G.open>.5&&M&&M.x>re.x0-_n.r&&M.x<re.x1+_n.r&&M.z>re.z0-_n.r&&M.z<re.z1+_n.r&&(G.want=1,d("door_blocked",{id:G.id}));const Ve=[...o.slide].filter(([Je,Oe])=>Oe.door===G.id&&t.has(Je)&&P(Je));if(Ve.some(([Je])=>u.jointsOf(Je).some(Oe=>Oe.kind!=="rail"))&&G.want!==G.open&&(G.want=G.open,d("door_welded",{id:G.id})),G.open+=Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/(G.manual&&!mt(G.id)?Bt.wheel:Bt.doorTime)),we!==G.open)for(const[Je,Oe]of Ve)t.moveKinematic(Je,m(Oe,G.open),Oe.q);we>.5!=G.open>.5&&t.setStatic(G.box.id,G.open<=.5)}for(const G of o.opens.values()){const we=G.open+Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/Bt.cabTime),re=[];let Ve=!1;for(const[Je,Oe]of o.leaf)Oe.cab===G.id&&t.has(Je)&&E(Je)&&(y(Je)&&(Ve=!0),re.push([Je,Oe,Os(Oe,we)]));if(Ve){G.want=G.open;continue}if(!(M&&we!==G.open&&!s.has("thruleaf")&&re.some(([,Je,Oe])=>ec([M.x,Math.max(Oe.p[1]-Je.h[1],Math.min(Oe.p[1]+Je.h[1],M.y+.6)),M.z],Oe,Je.h)<_n.r-.02))){G.open=we;for(const[Je,,Oe]of re)t.moveKinematic(Je,Oe.p,Oe.q)}}if(u.idle(),u.calm(),Xe(),Ge(),Y(x,M),Z(M),V(x,M),lt(M),n.climb&&M&&!o.exit){const G=n.portals.find(re=>re.id===n.climb.exit),we=G&&{W:-M.x,E:M.x-n.size[0],S:-M.z,N:M.z-n.size[2]}[G.side];G&&we>.2&&M.y>G.y0-.1&&(o.exit=!0,d("exit",{id:G.id}))}o.held&&M&&(o.drag?ns(x,M):t.moveKinematic(o.held,_.hold([o.held,...[...o.carry].filter(G=>G!==o.held)],ys(M)),null));let k=0,B=0;for(const G of o.windows.values())G.broken&&!G.sealed&&(k+=(G.a1-G.a0)*(G.y1-G.y0)*(1-.8*(G.cover||0)));for(const G of n.portals){const we=o.doors.get(G.id);!we||we.open>.5?B+=(G.a1-G.a0)*(G.y1-G.y0):we.cut&&(B+=.4)}const X=2.4*k*o.p,ye=2.4*B*(1-o.p)*.3;if(o.p=Math.max(0,Math.min(1,o.p+(ye-X)*x*8/ft)),k===0&&o.p<1&&!s.has("nolife")&&(o.p=Math.min(1,o.p+Bt.life*x)),o.flow=X,k>0&&o.p>.02)for(const G of o.windows.values()){if(!G.broken||G.sealed)continue;const we=G.box||n.statics.find(re=>re.id===G.id);for(const re of t.bodies()){if(re===o.held||o.anchored.has(re))continue;const Ve=t.pose(re),Je=[Math.max(we.x0,Math.min(Ve.p[0],we.x1)),Math.max(we.y0,Math.min(Ve.p[1],we.y1)),Math.max(we.z0,Math.min(Ve.p[2],we.z1))],Oe=[Je[0]-Ve.p[0],Je[1]-Ve.p[1]+.25,Je[2]-Ve.p[2]],b=Math.hypot(...Oe)||1,U=Bt.pull*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+b*b);U<Bt.pullMin||(kt(re)||t.release(re),t.impulse(re,Oe.map(W=>W/b*U*x*(t.mass(re)||1))),Math.hypot(Je[0]-Ve.p[0],Je[1]-Ve.p[1],Je[2]-Ve.p[2])<Bt.eject&&Ze(re,G)&&(fe(re),o.ejected.push(re),d("ejected",{id:re,window:G.id})))}if(M){const re=[G.at[0]-M.x,G.at[2]-M.z],Ve=Math.hypot(...re)||1,Je=Bt.pull*.35*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+Ve*Ve);M.kx=(M.kx||0)+re[0]/Ve*Je*x,M.kz=(M.kz||0)+re[1]/Ve*Je*x}}for(const G of o.windows.values()){if(G.broken)continue;const we=n.statics.find(re=>re.id===G.id);for(const re of t.bodies()){if(re===o.held)continue;const Ve=t.pose(re),Je=Math.hypot(...Ve.v),Oe=t.aabb(re);if(Je>5&&Oe.x0<we.x1+.05&&Oe.x1>we.x0-.05&&Oe.y0<we.y1&&Oe.y1>we.y0&&Oe.z0<we.z1+.05&&Oe.z1>we.z0-.05){Ne(G.id,"удар "+re);break}}}for(const G of n.hatches){if(!F.has(G.id)&&!s.has("alltrap"))continue;let we=o.hatchOpen.get(G.id)||0;for(const re of t.bodies()){if(re===o.held)continue;const Ve=t.pose(re);Ve.p[0]>G.x0&&Ve.p[0]<G.x1&&Ve.p[2]>G.z0&&Ve.p[2]<G.z1&&Ve.p[1]<.6&&(we||d("hatch_open",{id:G.id,by:re}),we=Math.max(we,.01),(Ve.p[1]<-.05||o.t-(o.hatchSeen?.[re]??o.t)>Bt.hatchBurn)&&(fe(re),o.burned.push({id:re,hatch:G.id}),o.flash=Math.max(o.flash,.6),d("burned",{id:re,hatch:G.id})),o.hatchSeen=o.hatchSeen||{},re in o.hatchSeen||(o.hatchSeen[re]=o.t))}M&&M.x>G.x0&&M.x<G.x1&&M.z>G.z0&&M.z<G.z1&&M.y<.1&&(we||d("hatch_open",{id:G.id,by:"player"}),we=Math.max(we,.01),o.deaths++,d("death",{cause:"hatch",id:G.id}),M.respawn&&M.respawn()),we&&(we=Math.min(1,we+x/.35)),we&&we>=1&&![...t.bodies()].some(re=>{const Ve=t.pose(re);return Ve.p[0]>G.x0&&Ve.p[0]<G.x1&&Ve.p[2]>G.z0&&Ve.p[2]<G.z1})&&o.t-(o.hatchClose?.[G.id]??0)>2&&(o.hatchClose=o.hatchClose||{},o.hatchClose[G.id]=o.t,we=0,d("hatch_close",{id:G.id})),o.hatchOpen.set(G.id,we)}if(M){const G=M.input||{},we=Math.abs(G.forward||0)+Math.abs(G.strafe||0)>.1,re=G.forward||0,Ve=G.strafe||0,Je=Math.sin(M.yaw),Oe=Math.cos(M.yaw),b=[-Je*re+Oe*Ve,-Oe*re-Je*Ve];if(we)for(const U of t.bodies()){if(U===o.held||(o.partSm.get(U)??1)>Bt.light||!Qn(U))continue;const W=t.aabb(U);if(!W||W.y0>M.y+.6||W.y1<M.y+.02||W.x0>M.x+.6||W.x1<M.x-.6||W.z0>M.z+.6||W.z1<M.z-.6)continue;const ie=t.pose(U),pe=Math.max(W.y0,Math.min(W.y1,M.y+.3));if(ec([M.x,pe,M.z],ie,t.half(U),oe(U))>_n.r+.05)continue;const _e=ie.p[0]-M.x,ge=ie.p[2]-M.z,ze=Math.hypot(_e,ge)||1,le=[_e/ze,ge/ze];if(le[0]*b[0]+le[1]*b[1]<.2)continue;const Q=ie.v[0]*le[0]+ie.v[2]*le[1];Q<Bt.push&&!s.has("nopush")&&t.velocity(U,[ie.v[0]+le[0]*(Bt.push-Q),Math.max(ie.v[1],.3),ie.v[2]+le[1]*(Bt.push-Q)])}t.setPlayer({x:M.x,y:M.y,z:M.z,h:M.h||_n.stand})}const q=t.step(x);if(ae.step(),o.kicks.length)for(const G of o.kicks.splice(0))t.has(G.id)&&t.impulseAt(G.id,G.v,G.at);for(const G of t.bodies()){if(G===o.held||o.carry.has(G)&&!o.drag)continue;const we=t.aabb(G);if(!we||we.x0>-.01&&we.z0>-.01&&we.x1<n.size[0]+.01&&we.z1<n.size[2]+.01&&we.y0>-.06&&we.y1<n.size[1]+.01||_.depth(G)<.02)continue;const re=u.assembly(G);!re.world&&!o.ejected.includes(G)&&_.eject(re.ids,"сеть")}for(const G of t.bodies())t.pose(G).p[1]<-3&&(fe(G),d("lost",{id:G}));return o.flash=Math.max(0,o.flash-x*2),q}function N(x){const M=n.statics.filter(B=>!(B.kind==="glass"&&(o.windows.get(B.id)||{}).broken)&&!(B.kind==="door"&&(o.doors.get(B.door)||{}).open>.5)&&B.kind!=="note"),k=[];if(!s.has("ghost"))for(const B of t.bodies()){if((B===o.held||o.carry.has(B))&&!s.has("rideheld"))continue;const X=t.aabb(B);X&&k.push(...Ql(B,t.pose(B),t.half(B),X,x?x.x:0,x?x.z:0,oe(B)))}for(const B of o.merged)B.bb=B.bb||Ce(B),k.push(...Ql(B.id,B,null,B.bb,x?x.x:0,x?x.z:0,B.poly.cells?B.poly:B.poly.faces));return o.extra=k,{col:{boxes:M,circles:[]},extra:k,soft:[]}}const oe=x=>{const M=t.poly(x);return M?M.cells?M:M.faces:null};function Ce(x){const M={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const k of x.poly.faces)for(const B of k.v){const X=cn(x,B);M.x0=Math.min(M.x0,X[0]),M.x1=Math.max(M.x1,X[0]),M.y0=Math.min(M.y0,X[1]),M.y1=Math.max(M.y1,X[1]),M.z0=Math.min(M.z0,X[2]),M.z1=Math.max(M.z1,X[2])}return M}function Te(){return{v:1,room:n.id,t:+o.t.toFixed(3),p:+o.p.toFixed(4),joints:[...o.joints.keys()],cut:[...o.cutProg].map(([x,M])=>[x,+M.toFixed(3)]),panels:[...n.panels.map(x=>x.id),...h.filter(x=>{const M=K.view(x.id);return M.plate!=="on"||M.seated||M.bolts.some(k=>k)}).map(x=>x.id)].map(x=>({id:x,...K.view(x)})),tiles:o.openTiles.slice(),filled:[...o.filled],hulls:[...o.hulls.keys()],screens:ae.snapshot(),cables:[...o.cablesCut],cablesNet:Ye.snapshot(),lifts:[...D].map(([x,M])=>[x,+M.y.toFixed(4),M.want]),manual:[...o.doors].filter(([,x])=>x.manual).map(([x])=>x),breakers:[...o.breakers],doors:[...o.doors].map(([x,M])=>[x,M.want]),opens:[...o.opens].map(([x,M])=>[x,M.want]),windows:[...o.windows].filter(([,x])=>x.broken).map(([x])=>x),tanks:[...o.tanks].map(([x,M])=>[x,+M.heat.toFixed(3),M.gone]),hp:Math.round(o.hp),exit:o.exit,cut2:u.snapshot(),notes:p.snapshot(),leaf:[...o.leaf].filter(([x])=>o.pieces.has(x)).map(([x,M])=>[x,M.cab,M.hinge,M.p,M.q]),slide:[...o.slide].filter(([x])=>o.pieces.has(x)),removed:o.removed.slice(),burned:o.burned.slice(),ejected:o.ejected.slice(),plates:[...o.plates],bodies:t.bodies().map(x=>{const M=t.pose(x);return{id:x,p:M.p.map(k=>+k.toFixed(4)),q:M.q.map(k=>+k.toFixed(5)),sleep:M.sleep,free:Vt(x)}})}}function Re(x){if(!x||x.room!==n.id)throw new Error("снимок другой комнаты");o.t=x.t,o.p=x.p;for(const M of[...o.joints.keys()])x.joints.includes(M)||(o.joints.delete(M),t.unjoint(M));o.cutProg=new Map(x.cut);for(const M of x.panels){for(let k=0;k<4;k++)M.bolts[k]&&K.cut(M.id,k,99);M.plate==="off"&&K.take(M.id),M.plate==="off"&&M.seated}for(const M of x.filled||[]){o.filled.add(M),Ue(f.get(M));for(const k of[...o.joints.values()].filter(B=>B.prefab===M))x.joints.includes(k.id)||(o.joints.delete(k.id),t.unjoint(k.id))}o.openTiles=(x.tiles||[]).slice(),Me();for(const M of x.hulls||[])Fe(M),t.remove("plate:"+M),o.plates.delete("plate:"+M);ae.restore(x.screens);for(const[M,k,B]of x.lifts||[]){const X=D.get(M);X&&(X.y=k,X.want=B,t.moveKinematic(M,[X.pt.p[0],k,X.pt.p[2]],[0,0,0,1]))}for(const M of x.manual||[]){const k=o.doors.get(M);k&&(k.manual=!0)}x.cablesNet?Ye.restore(x.cablesNet):(o.cableBreaks=new Map((x.cables||[]).map(M=>[M,[[0,-.16,0]]])),o.cablesCut=new Set(x.cables)),o.breakers=new Map(x.breakers);for(const[M,k]of x.doors){const B=o.doors.get(M);B&&(B.want=B.open=k,t.setStatic(B.box.id,k<=.5))}for(const[M,k]of x.opens){const B=o.opens.get(M);B&&(B.want=B.open=k)}for(const M of x.windows)(x.hulls||[]).includes(M)||je(M);for(const[M,k,B]of x.tanks){const X=o.tanks.get(M);X&&(X.heat=k,X.gone=B)}o.removed=x.removed.slice(),o.burned=x.burned.slice(),o.ejected=x.ejected.slice();for(const M of x.removed)t.has(M)&&t.remove(M);for(const[M,k]of x.plates){const B=x.bodies.find(ye=>ye.id===M),X=te.get(k);!B||!X||(t.addPart({id:M,kind:"plate",shape:"box",h:X.tile?Zo(X):X.face[1]==="y"?[rn.w/2,.012,rn.w/2]:X.face[1]==="x"?[.012,rn.w/2,rn.w/2]:[rn.w/2,rn.w/2,.012],p:B.p,q:B.q,mass:3},{}),o.partKind.set(M,"plate"),o.partSm.set(M,Ir.plate),o.plates.set(M,k))}u.restoreBodies(x.cut2);for(const M of x.bodies)t.has(M.id)&&(M.free&&t.release(M.id),t.setPose(M.id,M.p,M.q));u.restoreJoints(x.cut2);for(const M of x.bodies)t.has(M.id)&&t.setPose(M.id,M.p,M.q);p.restore(x.notes),Ge(!0),x.hp!==void 0&&(o.hp=x.hp),o.exit=!!x.exit;for(const M of[...o.leaf.keys()])t.has(M)||o.leaf.delete(M);for(const M of[...o.slide.keys()])t.has(M)||(o.doors.get(o.slide.get(M).door).cut=!0,o.slide.delete(M));for(const[M,k]of x.slide||[])t.has(M)&&o.slide.set(M,k);for(const[M,k,B,X,ye]of x.leaf||[])t.has(M)&&o.leaf.set(M,{cab:k,hinge:B,p:X,q:ye,h:t.half(M)});Dt(),d("restored",{bodies:x.bodies.length,joints:x.joints.length})}function je(x){const M=o.windows.get(x);M&&(M.broken=!0,M.hp=0,t.setStatic(x,!1))}return{S:o,C:n,phys:t,panels:K,danger:F,weld:(x,M)=>u.weld(x,M),cutter:u,notes:p,shell:_,doorOf:v,anchors:Ge,standing:Ke,seamLoads:Nt,seamCap:ne,fallRule:Mt,burden:L,turnHeld:C,grabbable:Vt,heavy:ln,grabInfo:Zt,cutInfo:nt,aimGrip:Ae,aimWeld:Pe,isScrap:Gt,boltAt:(x,M)=>ee(te.get(x),M),tiles:h,tileOf:x=>f.get(x),monitors:ae,screenOn:x=>mt(x)&&ae.on(x),coverOf:He,blowHull:Fe,letGo:Mn,powered:()=>st,isOn:mt,aim:ve,cut:he,use:tt,grab:qn,drop:Ui,throwHeld:Fs,step:wi,playerCol:N,usable:gt,canGrab:_t,canCut:Jt,progress:ht,explode:Le,cutJoint:wt,toggleDoor:De,toggleBreaker:T,toggleCab:R,breakWindow:Ne,snapshot:Te,restore:Re,exposedCables:Be,holdPoint:ys,cableInfo:x=>Ye.info(x,mt),cables:Ye,lifts:D,toggleLift:O,crank:Ee,liftOf:I}}const d_={lineH:.085},nd=7,id=n=>Object.keys(n.attributes).sort().join(",");function f_(n,e=new Set){const t=new Map,i=new Map,s=new WeakMap;let r=!0;function a(v){let w=s.get(v);return w||(w=v.index?v.toNonIndexed():v,s.set(v,w)),w}function l(v,w){let E=t.get(v);if(E&&E.attrs!==id(w))return null;if(!E){const y=new Vh(16,4096,0,v);y.castShadow=!0,y.receiveShadow=!0,y.frustumCulled=!1,y.perObjectFrustumCulled=!1,y.sortObjects=!1,y.userData.batch=!0,n.add(y),E={bm:y,attrs:id(w),geo:new Map,n:0,verts:0,cap:16,vcap:4096},t.set(v,E)}return E}function c(v,w){if(v.n+1>v.cap&&(v.cap*=2,v.bm.setInstanceCount(v.cap)),v.verts+w>v.vcap){for(;v.verts+w>v.vcap;)v.vcap*=2;v.bm.setGeometrySize(v.vcap,0)}}function o(v){if(!v.isMesh||v.isInstancedMesh||v.userData.batch||i.has(v)||Array.isArray(v.material)||!v.geometry)return;const w=a(v.geometry),E=l(v.material,w);if(!E)return;let y=E.geo.get(w);y===void 0?(c(E,w.attributes.position.count),y=E.bm.addGeometry(w),E.geo.set(w,y),E.verts+=w.attributes.position.count):c(E,0);const A=E.bm.addInstance(y);E.n++,i.set(v,{b:E,iid:A,g:w}),e.has("twice")||v.layers.set(nd)}const d=v=>v.traverse(o);function h(v){const w=i.get(v);if(w){if(w.b.bm.deleteInstance(w.iid),w.b.n--,![...i.values()].some(E=>E!==w&&E.g===w.g)){const E=w.b.geo.get(w.g);E!==void 0&&(w.b.bm.deleteGeometry(E),w.b.geo.delete(w.g),w.b.verts-=w.g.attributes.position.count)}i.delete(v),v.layers.set(0)}}const f=v=>v.traverse(h),p=v=>{for(let w=v;w;w=w.parent)if(!w.visible)return!1;return!0};function u(){if(r){n.updateMatrixWorld();for(const[v,w]of i)w.b.bm.setMatrixAt(w.iid,v.matrixWorld),w.b.bm.setVisibleAt(w.iid,p(v))}}function _(){r=!1;for(const v of t.values())v.bm.visible=!1;for(const v of i.keys())v.layers.set(0)}function g(){r=!0;for(const v of t.values())v.bm.visible=!0;if(!e.has("twice"))for(const v of i.keys())v.layers.set(nd);u()}const m=()=>r?[...i.keys()].filter(v=>v.layers.isEnabled(0)).length:0;return{adopt:d,drop:f,sync:u,off:_,on:g,stats:()=>({batches:[...t.values()].filter(v=>v.n>0).length,members:i.size,doubled:m()}),has:v=>i.has(v)}}const sl={move:.012,turn:.02};function h_(n,e=new Set){const t=new Map;let i=0;const s=r=>{i++,n(r[0],r[2])};return{see(r,a){const l=t.get(r);if(!a){l&&(t.delete(r),e.has("stillshadow")||s(l.p));return}if(!l){t.set(r,{p:a.p.slice(),q:a.q.slice()}),e.has("stillshadow")||s(a.p);return}const c=Math.hypot(a.p[0]-l.p[0],a.p[1]-l.p[1],a.p[2]-l.p[2]),o=1-Math.abs(a.q[0]*l.q[0]+a.q[1]*l.q[1]+a.q[2]*l.q[2]+a.q[3]*l.q[3]);c<sl.move&&o<sl.turn*sl.turn/8||(e.has("stillshadow")||(s(l.p),c>.5&&s(a.p)),l.p=a.p.slice(),l.q=a.q.slice())},sweep(r){for(const a of[...t.keys()])if(!r(a)){const l=t.get(a);t.delete(a),e.has("stillshadow")||s(l.p)}},touched:()=>i}}const en={bevel:0},kn=Math.PI/2,sc=new bn,No=new bn,rl=new ce,p_={wood:9071173,orange:13132830,teal:3112838,white:14276559,steel:11910338,steelDark:4869458,pad:10129258,copper:11036474,yellow:13672480,glass:10470616,O2:3108792,N2:3948356,H2:12071978};function sn(n,e,t){Ps(e[2],n.quaternion),t&&n.quaternion.multiply(sc.set(t[0],t[1],t[2],t[3])),Zn(e[0],e[1],e[2],n.position)}function gr(n,e,t){const i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new Xo(i);return s.colorSpace=Gn,s.anisotropy=4,s}function sd(n,e,t,i){const r=Math.round(e*256),a=Math.round(t*256);return gr(r,a,(l,c,o)=>{if(l.fillStyle=i?"#06121a":"#020304",l.fillRect(0,0,c,o),!i||!n)return;const d=d_.lineH*256,h=Math.round(d*.72);l.font=`600 ${h}px ui-monospace, Menlo, monospace`,l.textBaseline="top",l.fillStyle="#ffcf6a",l.fillText(n.title,10,6),l.fillStyle="#9fe3e6",(n.rows||[]).forEach((f,p)=>l.fillText(f,10,6+d*(p+1))),l.fillStyle="rgba(160,230,255,0.05)";for(let f=0;f<o;f+=4)l.fillRect(0,f,c,1)})}function m_(n,e){return gr(Math.round(n*200),Math.round(e*200),(t,i,s)=>{t.fillStyle="#05070a",t.fillRect(0,0,i,s),t.strokeStyle="rgba(190,215,230,0.55)",t.lineWidth=1.5;const r=[i*.56,s*.54];for(let a=0;a<14;a++){const l=a/14*Math.PI*2+Math.sin(a*5)*.2;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[0]+Math.cos(l)*i*.7,r[1]+Math.sin(l)*i*.7),t.stroke()}for(const a of[.08,.17])t.beginPath(),t.arc(r[0],r[1],i*a,0,7),t.stroke()})}function g_(n){return gr(256,360,(e,t,i)=>{e.fillStyle="#e8e0c8",e.fillRect(0,0,t,i),e.fillStyle="rgba(80,60,30,0.15)";for(let l=0;l<18;l++)e.fillRect(14,30+l*18,t-28,1);e.fillStyle="#2a2a33",e.font="15px Georgia, serif";const s=String(n||"").split(" ");let r="",a=34;for(const l of s){const c=r?r+" "+l:l;if(e.measureText(c).width>t-30){if(e.fillText(r,16,a),a+=18,r=l,a>i-12)break}else r=c}a<=i-12&&e.fillText(r,16,a)})}function x_(n){return gr(256,256,(e,t,i)=>{e.fillStyle="#4a4d52",e.fillRect(0,0,t,i),e.strokeStyle="#c9a227",e.lineWidth=10,e.strokeRect(12,12,t-24,i-24),e.fillStyle="#d8b030",e.font="bold 92px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function v_(n,e,{scene:t,lang:i="ru",tier:s={},mut:r=new Set}={}){const a=to[n.kit],[l,c,o]=n.size,d=e.texts[i]||e.texts.ru,h=Tv([0,0,0],[l,c,o]),f={lamp:Wi(13624063,3.2),lampWarm:Wi(16765600,3),emerg:Wi(16722458,2.6),glowWarm:Wi(16756832,4),lampOff:new wn({color:1776671,roughness:.6,metalness:.2})},p=r.has("nichelamp")?{emissive:2303788,emissiveIntensity:1}:{},u={niche:new wn({color:9080982,roughness:.65,metalness:.3,...p}),nicheFrame:new wn({color:11055288,roughness:.45,metalness:.5})},_={...Av(h),lamp:f.lamp,emerg:f.emerg,glowWarm:f.glowWarm,...u},g=new or,m=f_(g,r);g.userData.room=n.id,t.add(g);const S=[],P=new si,v=n.hatches.map(b=>({x0:b.x0,x1:b.x1,y0:-.36,y1:.001,z0:b.z0,z1:b.z1,id:b.id})),w=b=>[...n.portals.filter(U=>U.side===b).map(U=>({a0:U.a0,a1:U.a1,y0:U.y0,y1:U.y1})),...n.windows.filter(U=>U.side===b).map(U=>({a0:U.a0,a1:U.a1,y0:U.y0,y1:U.y1}))],E=a.dado,y=(n.base||n.statics).filter(b=>["floor","ceil","wall","stub"].includes(b.kind));let A=null;function D(b){const U=b&&b.S,W=U?U.openTiles.map(b.tileOf):[],ie=new si;si.holes=[...n.niches.map(se=>({...se})),...v,...W.map(se=>({...da(se),id:se.id})),...U?[...U.hulls.values()].map(se=>({...se.through,id:se.id})):[]];try{for(const se of y)se.kind==="floor"||se.kind==="stub"&&se.id.endsWith("_floor")?ie.slab("floor",se.x0,se.y0,se.z0,se.x1,se.y1,se.z1,{bevel:0}):se.kind==="ceil"||se.kind==="stub"&&se.id.endsWith("_ceil")?ie.slab("ceil",se.x0,se.y0,se.z0,se.x1,se.y1,se.z1,{bevel:0}):(se.kind==="wall"||se.kind==="stub")&&ie.slab("wall",se.x0,se.y0,se.z0,se.x1,se.y1,se.z1,{bevel:0})}finally{si.holes=null}for(const[se,_e,ge,ze]of[["W","x",.012,o],["E","x",l-.012,o],["S","z",.012,l],["N","z",o-.012,l]]){const le=W.filter(et=>et.side===se).map(et=>({a0:et.u0+.02,a1:et.u1-.02,y0:0,y1:9,v0:et.v0,v1:et.v1})),Q=et=>{const bt=et.sort((rt,Rt)=>rt.a0-Rt.a0),At=[];for(const rt of bt){const Rt=At[At.length-1];Rt&&rt.a0<=Rt.a1+.02?(Rt.a1=Math.max(Rt.a1,rt.a1),Rt.y1=Math.max(Rt.y1,rt.y1)):At.push({...rt})}return At},ke=w(se).filter(et=>et.y0<E).map(et=>({...et,a0:et.a0-.1,a1:et.a1+.1,y0:0,y1:E+.1})),Qe=(et,bt,At)=>Q([...et,...le.filter(rt=>rt.v0<At&&rt.v1>bt)]);ie.wall("wallDark",_e,ge,0,ze,.08,E,.024,Qe(ke,.08,E)),ie.wall("steelDark",_e,ge,0,ze,0,.08,.03,Qe(ke.map(et=>({...et,y1:.2})),0,.08)),ie.wall("steel",_e,ge,0,ze,E,E+.03,.03,Qe(w(se).filter(et=>et.y0<E+.03).map(et=>({...et,a0:et.a0-.12,a1:et.a1+.12,y0:0,y1:9})),E,E+.03))}for(const se of W){const _e=da(se),ge=ar(se),ze=.012,le=b.tileOf(se.id+".hull"),Q=le&&U.hulls.has(le.id);for(const[xt,pn]of[["x",0],["y",1],["z",2]]){const $n=_e[xt+"0"],un=_e[xt+"1"],ai=(Fi,is)=>{const ss={..._e};ss[xt+"0"]=Fi,ss[xt+"1"]=is,ie.slab("niche",ss.x0,ss.y0,ss.z0,ss.x1,ss.y1,ss.z1,{bevel:0})};if(ge[pn]){const Fi=ge[pn]>0?$n:un;Q||ai(Fi-ze/2,Fi+ze/2)}else ai($n,$n+ze),ai(un-ze,un)}if(le&&!Q){const xt=Ls(le,.004,.02);ie.slab("steel",xt.x0,xt.y0,xt.z0,xt.x1,xt.y1,xt.z1,{bevel:0})}const ke=ge.findIndex(xt=>xt),Qe="xyz"[ke],et=ge[ke]>0?_e[Qe+"1"]:_e[Qe+"0"],bt=["x","y","z"].filter(xt=>xt!==Qe),At=.04,rt=.035,Rt=(xt,pn,$n)=>{const un={..._e};un[Qe+"0"]=ge[ke]>0?et-rt:et,un[Qe+"1"]=ge[ke]>0?et:et+rt,un[xt+"0"]=pn,un[xt+"1"]=$n,ie.slab("nicheFrame",un.x0,un.y0,un.z0,un.x1,un.y1,un.z1,{bevel:0})};for(const xt of bt)Rt(xt,_e[xt+"0"]+ze,_e[xt+"0"]+ze+At),Rt(xt,_e[xt+"1"]-ze-At,_e[xt+"1"]-ze);if(!ge[1]&&r.has("nichelamp")){const xt={..._e},pn=bt.find($n=>$n!=="y");xt.y0=_e.y1-ze-.016,xt.y1=_e.y1-ze,xt[pn+"0"]=_e[pn+"0"]+.05,xt[pn+"1"]=_e[pn+"1"]-.05,xt[Qe+"0"]=ge[ke]>0?et-.05:et+.03,xt[Qe+"1"]=ge[ke]>0?et-.03:et+.05,ie.slab("lamp",xt.x0,xt.y0,xt.z0,xt.x1,xt.y1,xt.z1,{bevel:0})}}const pe=ie.build(_);pe.userData.room=n.id,A&&(g.remove(A),A.traverse(se=>{se.isMesh&&se.geometry.dispose()})),A=pe,g.add(pe)}D(null);for(let b=a.beam/2;b<l;b+=a.beam)P.box("steelDark",b,c-.06,o/2,.14,.12,o,en);P.pipe("steel",[.25,c-.22,.2],[.25,c-.22,o-.2],.05,{seg:10}),P.pipe("copper",[.42,c-.18,.2],[.42,c-.18,o-.2],.03,{seg:8});for(const b of n.portals){const ie=(b.a0+b.a1)/2,pe=b.a1-b.a0,se=(ge,ze,le,Q)=>{if(b.along==="z"){const ke=b.side==="W"?.025:l-.025;P.box("orange",ke,ze,ge,.05,Q,le,en)}else{const ke=b.side==="S"?.025:o-.025;P.box("orange",ge,ze,ke,le,Q,.05,en)}};se(b.a0-.12/2,(b.y0+b.y1)/2,.12,b.y1-b.y0),se(b.a1+.12/2,(b.y0+b.y1)/2,.12,b.y1-b.y0),se(ie,b.y1+.12/2,pe+2*.12,.12);const _e=b.along==="z"?[b.side==="W"?.03:l-.03,b.y0+.3,b.a0-.3]:[b.a0-.3,b.y0+.3,b.side==="S"?.03:o-.03];P.box("emerg",_e[0],_e[1],_e[2],b.along==="z"?.02:.2,.05,b.along==="z"?.2:.02,en)}for(const b of n.windows){const W=b.side==="W"||b.side==="E"?"z":"x",ie={W:0,E:l,S:0,N:o}[b.side],pe=b.side==="W"||b.side==="S"?1:-1,se=.04,_e=(b.a0+b.a1)/2,ge=b.a1-b.a0,ze=(le,Q,ke,Qe)=>W==="z"?P.box("steel",ie+pe*se/2,Q,le,se,Qe,ke,en):P.box("steel",le,Q,ie+pe*se/2,ke,Qe,se,en);ze(b.a0-.06/2,(b.y0+b.y1)/2,.06,b.y1-b.y0+2*.06),ze(b.a1+.06/2,(b.y0+b.y1)/2,.06,b.y1-b.y0+2*.06),ze(_e,b.y0-.06/2,ge+2*.06,.06),ze(_e,b.y1+.06/2,ge+2*.06,.06),ze(_e,b.y0-.1,ge+.3,.05)}for(const b of n.statics)b.kind==="screen"&&P.slab("steelDark",b.x0-(b.x1-b.x0>.2?.03:0),b.y0-.03,b.z0-(b.z1-b.z0>.2?.03:0),b.x1+(b.x1-b.x0>.2?.03:0),b.y1+.03,b.z1+(b.z1-b.z0>.2?.03:0),en),b.kind==="cabinet"&&P.slab(b.mat,b.x0,b.y0,b.z0,b.x1,b.y1,b.z1,en);for(const b of n.parts)if(b.hinge){const U=b.hinge,W=U.sg;((pe,se,_e)=>{for(const ge of U.ys){const ze=(U.along==="x"?U.at[0]:U.at[2])+pe,le=U.along==="x"?U.at[2]:U.at[0],Q=le-W*.036,ke=Q+W*_e;U.along==="x"?P.slab("steel",ze-se/2,U.at[1]+ge-.05,Math.min(Q,ke),ze+se/2,U.at[1]+ge+.05,Math.max(Q,ke),en):P.slab("steel",Math.min(Q,ke),U.at[1]+ge-.05,ze-se/2,Math.max(Q,ke),U.at[1]+ge+.05,ze+se/2,en)}})(U.side===0?-.006:.006,.012,.04)}for(const b of n.joints)b.kind==="rivet"&&P.box("steelDark",b.at[0],b.at[1],b.at[2],.05,.05,.05,en);for(const b of n.fixtures)P.box("steelDark",b.x,b.y-.04,b.z,b.w+.1,.08,b.l+.1,en);const I=new Set(n.keys.map(b=>b.id)),O=new Map,z=b=>{const U=I.has(b.id)?b.id:I.has(b.prefab)?b.prefab:null;if(!U)return P;O.has(U)||O.set(U,new si);const W=O.get(U),ie=.002;return{slab:(pe,se,_e,ge,ze,le,Q,ke)=>{P.slab(pe,se,_e,ge,ze,le,Q,ke),W.slab(pe,se-ie,_e-ie,ge-ie,ze+ie,le+ie,Q+ie,ke)}}};for(const b of n.statics){const U=z(b);if(b.kind==="shelf"&&P.slab(b.mat||"steel",b.x0,b.y0,b.z0,b.x1,b.y1,b.z1,{bevel:.006}),b.kind==="button"&&(U.slab("steelDark",b.x0+.03,b.y0,b.z0+.03,b.x1-.03,b.y1-.1,b.z1-.03,en),U.slab("red",b.x0,b.y1-.1,b.z0,b.x1,b.y1,b.z1,en)),b.kind==="wheel"){const W=[b.x1-b.x0,b.y1-b.y0,b.z1-b.z0],ie=W.indexOf(Math.min(...W)),[pe,se]=[0,1,2].filter(Qe=>Qe!==ie),_e=[b.x0,b.y0,b.z0],ge=[b.x1,b.y1,b.z1],ze=.035,le=(Qe,et,bt,At)=>{const rt=_e.slice(),Rt=ge.slice();rt[pe]=Qe,Rt[pe]=et,rt[se]=bt,Rt[se]=At,U.slab("yellow",rt[0],rt[1],rt[2],Rt[0],Rt[1],Rt[2],en)},Q=(_e[pe]+ge[pe])/2,ke=(_e[se]+ge[se])/2;le(_e[pe],ge[pe],_e[se],_e[se]+ze),le(_e[pe],ge[pe],ge[se]-ze,ge[se]),le(_e[pe],_e[pe]+ze,_e[se],ge[se]),le(ge[pe]-ze,ge[pe],_e[se],ge[se]),le(Q-.012,Q+.012,_e[se],ge[se]),le(_e[pe],ge[pe],ke-.012,ke+.012)}if(b.kind==="rail"){const W=b.x1-b.x0>b.z1-b.z0?"x":"z",ie=b[W+"0"],pe=b[W+"1"],se=b.draw||"steel",_e=(ge,ze,le,Q)=>W==="x"?U.slab(se,ge,le,b.z0,ze,Q,b.z1,en):U.slab(se,b.x0,le,ge,b.x1,Q,ze,en);_e(ie,pe,b.y1-.05,b.y1),_e(ie,pe,b.y0+.48,b.y0+.52);for(let ge=ie;ge<=pe-.03+1e-6;ge+=Math.max(.3,(pe-ie)/Math.max(1,Math.round((pe-ie)/.5))))_e(ge,Math.min(pe,ge+.04),b.y0,b.y1);_e(pe-.04,pe,b.y0,b.y1)}else b.draw&&U.slab(b.draw,b.x0,b.y0,b.z0,b.x1,b.y1,b.z1,b.bevel?{bevel:b.bevel}:en);if(b.kind==="pipe"){const W={W:[b.off,null],E:[l-b.off,null],S:[null,b.off],N:[null,o-b.off]}[b.side],ie=pe=>W[0]!==null?[W[0],b.y,pe]:[pe,b.y,W[1]];P.pipe(b.mat==="copper"?"copper":b.mat,ie(b.a0),ie(b.a1),b.r,{seg:10});for(let pe=b.a0+.25;pe<b.a1;pe+=1){const se=ie(pe),_e={W:[0,null],E:[l,null],S:[null,0],N:[null,o]}[b.side];_e[0]!==null?P.slab("steelDark",Math.min(_e[0],se[0]),b.y-.02,pe-.03,Math.max(_e[0],se[0]),b.y+.02,pe+.03,en):P.slab("steelDark",pe-.03,b.y-.02,Math.min(_e[1],se[2]),pe+.03,b.y+.02,Math.max(_e[1],se[2]),en)}}}for(const b of n.hatches){const W=v.find(ie=>ie.id===b.id);P.slab("steel",b.x0-.05,-.004,b.z0-.05,b.x1+.05,.006,b.z0,en),P.slab("steel",b.x0-.05,-.004,b.z1,b.x1+.05,.006,b.z1+.05,en),P.slab("steel",b.x0-.05,-.004,b.z0,b.x0,.006,b.z1,en),P.slab("steel",b.x1,-.004,b.z0,b.x1+.05,.006,b.z1,en);for(const[ie,pe,se,_e]of[[W.x0,W.x1,W.z0,W.z0+.012],[W.x0,W.x1,W.z1-.012,W.z1],[W.x0,W.x0+.012,W.z0,W.z1],[W.x1-.012,W.x1,W.z0,W.z1]])P.slab("steelDark",ie,W.y0,se,pe,-.004,_e,en);P.slab("steelDark",W.x0,W.y0,W.z0,W.x1,W.y0+.012,W.z1,en)}for(const b of n.panels){const U=ga(b),W={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]}[b.face],ie=.012;for(const[pe,se]of[["x",0],["y",1],["z",2]]){const _e=U[pe+"0"],ge=U[pe+"1"],ze=(le,Q)=>{const ke={...U};ke[pe+"0"]=le,ke[pe+"1"]=Q,P.slab("steelDark",ke.x0,ke.y0,ke.z0,ke.x1,ke.y1,ke.z1,{bevel:0})};if(W[se]){const le=W[se]>0?_e:ge;ze(le-ie/2,le+ie/2)}else ze(_e,_e+ie),ze(ge-ie,ge)}}const Y=P.build(_);Y.userData.room=n.id,g.add(Y);const F=new Map;for(const[b,U]of O){const W=U.build(_);W.userData.room=n.id,W.userData.key=b,W.visible=!1,g.add(W),F.set(b,W)}const K=b=>{for(const U of F.values())U.visible=b},te=new Fv(t,{spots:3,points:3});s.spots&&te.setTier(s);const ee=new Map;for(const b of n.lights)ee.set(b.id,te.add({...b,pos:b.pos.slice(),to:b.to.slice(),reach:30}));for(const b of n.portals){const U={W:[-1.2,b.y1-.2,(b.a0+b.a1)/2],E:[l+1.2,b.y1-.2,(b.a0+b.a1)/2],S:[(b.a0+b.a1)/2,b.y1-.2,-1.2],N:[(b.a0+b.a1)/2,b.y1-.2,o+1.2]}[b.side];te.add({kind:"point",pos:U,color:a.stub.light,power:3,dist:5,reach:30})}if(c>5)for(let b=1.6;b<c-1;b+=3.2)te.add({kind:"point",pos:[l/2,b,o-.25],color:13623551,power:4,dist:6,reach:30});te.add({kind:"point",pos:[l/2,.4,o/2],color:16724e3,power:1.6,dist:9,reach:30,prio:.5,name:"emergency"});const Ie=b=>{const U=(n.voids||[]).find(W=>b.x0>=W.x0-.1&&b.x1<=W.x1+.1);return U?(U.z0+U.z1)/2:(b.z0+b.z1)/2},ae=r.has("ductdark")?[]:n.statics.filter(b=>b.kind==="ductlamp").map(b=>te.add({kind:"point",pos:[(b.x0+b.x1)/2,b.y0-.12,Ie(b)],color:16738888,power:3.2,dist:3.2,reach:30,prio:5,name:"duct",off:!0})),Me=b=>!!b&&(n.voids||[]).some(U=>b[0]>U.x0&&b[0]<U.x1&&b[2]>U.z0&&b[2]<U.z1&&b[1]>U.y0-.2&&b[1]<U.y1+.5),be=new Map;for(const b of n.fixtures){const U=n.lights.find(ie=>ie.id===b.id),W=new Lt(new Yt(b.w-.06,.02,b.l-.06),U&&U.color===16765600?f.lampWarm:f.lamp);sn(W,[b.x,b.y-.09,b.z]),g.add(W),be.set(b.id,{m:W,on:W.material})}const xe=new Map,Ue=new Map,de=ff(),Fe=b=>{if(Ue.has(b))return Ue.get(b);const U=p_[b]??(aa[b]?aa[b][1]:9080726),W=["steel","steelDark","O2","N2","H2"].includes(b),ie=new wn({color:U,roughness:W?.45:.7,metalness:W?.7:.1,map:W?de.metal.map:de.paint.map,normalMap:W?de.metal.normalMap:de.paint.normalMap});return Ue.set(b,ie),ie},He={wood:["#b98d55","#7d5a30","#d9b27a"],board:["#cbb488","#8f7a52","#e6d4a8"],metal:["#9aa3ab","#5c646c","#dfe6ea"]},We=new Map;function Xe(b){if(We.has(b))return We.get(b);const[U,W,ie]=He[b],pe=gr(128,128,(se,_e,ge)=>{se.fillStyle=U,se.fillRect(0,0,_e,ge);let ze=7;const le=()=>(ze=ze*16807%2147483647,ze/2147483647);if(b==="metal")for(let Q=0;Q<260;Q++)se.fillStyle=le()<.5?W:ie,se.globalAlpha=.12+le()*.25,se.fillRect(le()*_e,Math.floor(le()*ge),10+le()*50,1);else for(let Q=0;Q<420;Q++)se.fillStyle=le()<.6?W:ie,se.globalAlpha=.2+le()*.4,b==="wood"?se.fillRect(le()*_e,le()*ge,1+le()*2,8+le()*26):se.fillRect(le()*_e,le()*ge,2+le()*6,1+le()*3);se.globalAlpha=1});return pe&&(pe.wrapS=pe.wrapT=Kr,S.push(pe)),We.set(b,pe),pe}const Ze=b=>["steel","steelDark","copper","glass"].includes(b)?"metal":b==="white"?"board":"wood",ft=new Map;function Ye(b){if(ft.has(b))return ft.get(b);const U=Fe(b).clone(),W=Xe(Ze(b));return U.onBeforeCompile=ie=>{ie.uniforms.uCutMap={value:W},ie.vertexShader=`attribute float aCut;
varying float vCut;
varying vec2 vCutUv;
`+ie.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vCut = aCut; vCutUv = uv;`),ie.fragmentShader=`uniform sampler2D uCutMap;
varying float vCut;
varying vec2 vCutUv;
`+ie.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if (vCut > 0.5) diffuseColor.rgb = texture2D(uCutMap, vCutUv).rgb;`)},U.customProgramCacheKey=()=>"roomcut",ft.set(b,U),U}function pt(b){const U=[],W=[],ie=[],pe=[],se=new Ct,_e=new ce;for(const{poly:ze,m:le}of b){le&&se.getNormalMatrix(le);for(const Q of ze.faces){const ke=_e.set(...Q.n);le&&ke.applyMatrix3(se).normalize();const Qe=ke.x,et=ke.y,bt=ke.z;for(let At=1;At+1<Q.v.length;At++)for(const rt of[Q.v[0],Q.v[At],Q.v[At+1]])_e.set(rt[0],rt[1],rt[2]),le&&_e.applyMatrix4(le),U.push(_e.x,_e.y,_e.z),W.push(Qe,et,bt),ie.push(rt[3],rt[4]),pe.push(Q.cut?1:0)}}const ge=new fn;return ge.setAttribute("position",new Pt(U,3)),ge.setAttribute("normal",new Pt(W,3)),ge.setAttribute("uv",new Pt(ie,2)),ge.setAttribute("aCut",new Pt(pe,1)),ge}const st=new Map;let ot=!1;const mt=new Set;function Dt(b){let U;if(b.shape==="cyl"){const ie=b.h[0],pe=b.h[1],se=[new Ci(ie,ie,pe*2-.1,18,1),new ps(ie,18,8,0,Math.PI*2,0,kn),new Ci(.025,.03,.08,10)];se[1].translate(0,pe-.05,0),se[2].translate(0,pe+.03,0),U=new fn;const _e=se.map(Q=>Q.toNonIndexed()),ge=[],ze=[],le=[];for(const Q of _e)ge.push(...Q.attributes.position.array),ze.push(...Q.attributes.normal.array),le.push(...Q.attributes.uv.array);U.setAttribute("position",new Pt(ge,3)),U.setAttribute("normal",new Pt(ze,3)),U.setAttribute("uv",new Pt(le,2))}else{const ie=b.h.map(pe=>pe.toFixed(3)).join(",");U=xe.get(ie),U||(U=new Yt(b.h[0]*2,b.h[1]*2,b.h[2]*2),U.setAttribute("aCut",new Pt(new Float32Array(U.attributes.position.count),1))),xe.set(ie,U)}const W=new Lt(U,tc.has(b.kind)?Ye(b.mat||b.kind):Fe(b.mat||b.kind));return W.castShadow=!0,W.receiveShadow=!0,W.userData.part=b.id,W.userData.prefab=b.prefab,g.add(W),st.set(b.id,W),W}function kt(b,U){const W=b.hinge,ie=W.along==="x",pe=ie?b.h[0]:b.h[2],se=b.h[1],_e=W.sg,ge=b.h[ie?2:0],ze=W.side===0?1:-1,le=xt=>{const pn=[],$n=[],un=[];for(const Fi of xt){const is=Fi.toNonIndexed();pn.push(...is.attributes.position.array),$n.push(...is.attributes.normal.array),un.push(...is.attributes.uv.array)}const ai=new fn;return ai.setAttribute("position",new Pt(pn,3)),ai.setAttribute("normal",new Pt($n,3)),ai.setAttribute("uv",new Pt(un,2)),ai},Q=(xt,pn,$n,un,ai,Fi)=>{const is=ie?new Yt(un,ai,Fi):new Yt(Fi,ai,un);return is.translate(ie?xt:$n,pn,ie?$n:xt),is},ke=_e*(ge+.004),Qe=.035,et=le([Q(0,se-Qe,ke,2*pe,2*Qe,.008),Q(0,-se+Qe,ke,2*pe,2*Qe,.008),Q(-pe+Qe,0,ke,2*Qe,2*se,.008),Q(pe-Qe,0,ke,2*Qe,2*se,.008)]),bt=new Lt(et,U.material);bt.castShadow=!1,bt.receiveShadow=!0,U.add(bt);const At=ie?W.at[0]-b.p[0]:W.at[2]-b.p[2];ie?W.at[2]-b.p[2]:W.at[0]-b.p[0];const rt=[Q(ze*(pe-.07),.05,_e*(ge+.035),.018,.16,.018),Q(ze*(pe-.07),.12,_e*(ge+.018),.014,.014,.036),Q(ze*(pe-.07),-.02,_e*(ge+.018),.014,.014,.036)];for(const xt of W.ys)rt.push(Q(At+ze*.035,xt,_e*(ge+.004),.06,.09,.006));const Rt=new Lt(le(rt),Fe("yellow"));Rt.castShadow=!1,Rt.receiveShadow=!0,U.add(Rt)}for(const b of n.parts){const U=Dt(b);b.hinge&&kt(b,U),m.adopt(U)}const wt=new Map;for(const b of n.doors){if(n.parts.some(ie=>ie.prefab===b.id&&ie.kind==="door"))continue;const U=b.box,W=new Lt(new Yt(U.x1-U.x0,U.y1-U.y0,U.z1-U.z0),Fe(b.kind==="sealed"?"red":"steelDark"));W.castShadow=!0,W.receiveShadow=!0,W.userData.door=b.id,g.add(W),m.adopt(W),wt.set(b.id,{m:W,d:b})}const jt=new Map,Ge=a.wallT;for(const b of n.portals){const U=b.a1-b.a0,W=b.along==="z"?new Yt(Ge+.1,.012,U):new Yt(U,.012,Ge+.1),ie={W:[-Ge/2,(b.a0+b.a1)/2],E:[l+Ge/2,(b.a0+b.a1)/2],S:[(b.a0+b.a1)/2,-Ge/2],N:[(b.a0+b.a1)/2,o+Ge/2]}[b.side],pe=b.y0>0,se=pe?b.along==="z"?new Yt(.05,.16,U):new Yt(U,.16,.05):W,_e=new Lt(se,pe?f.lampWarm:Fe("yellow"));_e.receiveShadow=!0,sn(_e,pe?b.along==="z"?[b.side==="W"?.02:l-.02,b.y0-.09,ie[1]]:[ie[0],b.y0-.09,b.side==="S"?.02:o-.02]:[ie[0],.006,ie[1]]),g.add(_e),jt.set(b.id,_e)}const Ke=new wn({color:10470616,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),at=new Map;for(const b of n.windows){const U=n.statics.find(ie=>ie.id===b.id),W=new Lt(new Yt(U.x1-U.x0,U.y1-U.y0,U.z1-U.z0),Ke);sn(W,[(U.x0+U.x1)/2,(U.y0+U.y1)/2,(U.z0+U.z1)/2]),W.userData.window=b.id,g.add(W),at.set(b.id,W)}const ct=gr(512,256,(b,U,W)=>{b.fillStyle="#01030a",b.fillRect(0,0,U,W);for(let ie=0;ie<260;ie++){const pe=Math.random();b.fillStyle=`rgba(${200+pe*55},${210+pe*45},255,${.3+pe*.7})`,b.fillRect(Math.random()*U,Math.random()*W,pe>.92?2:1,pe>.92?2:1)}});for(const b of n.windows){const U=new Lt(new Yi((b.a1-b.a0)*3,(b.y1-b.y0)*3),new gs({map:ct,toneMapped:!1})),W=3,ie={W:[-W,null],E:[l+W,null],S:[null,-W],N:[null,o+W]}[b.side],pe=(b.a0+b.a1)/2,se=(b.y0+b.y1)/2,_e=ie[0]!==null?[ie[0],se,pe]:[pe,se,ie[1]],ge={W:kn,E:-kn,S:0,N:Math.PI}[b.side];sn(U,_e,[0,Math.sin(ge/2),0,Math.cos(ge/2)]),g.add(U)}const ne=new Map;for(const b of n.texts){const U=n.statics.find(le=>le.id===b.id)||(n.screenBoxes||[]).find(le=>le.id===b.id),W=n.prefabOf[b.id],ie=W.wall,pe={W:kn,E:-kn,S:0,N:Math.PI}[ie],se=.004,_e={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[ie],ge=ie==="W"?U.x1:ie==="E"?U.x0:(U.x0+U.x1)/2,ze=ie==="S"?U.z1:ie==="N"?U.z0:(U.z0+U.z1)/2;if(b.kind==="screen"){const le=sd(d[b.key],b.w,b.h,!0),Q=new Lt(new Yi(b.w,b.h),new gs({map:le,toneMapped:!1,color:16777215}));sn(Q,[ge+_e[0]*se,(U.y0+U.y1)/2,ze+_e[1]*se],[0,Math.sin(pe/2),0,Math.cos(pe/2)]),Q.userData.screen=b.id,g.add(Q),ne.set(b.id,{m:Q,texOn:le,texOff:sd(null,b.w,b.h,!1),texBad:m_(b.w,b.h),t:b,at:[ge+_e[0]*se,(U.y0+U.y1)/2,ze+_e[1]*se],yaw:[0,Math.sin(pe/2),0,Math.cos(pe/2)],body:n.parts.some(ke=>ke.id===b.id&&ke.kind==="monitor")?b.id:null,home:[(U.x0+U.x1)/2,(U.y0+U.y1)/2,(U.z0+U.z1)/2]}),le&&S.push(le)}else{const le=g_(d[b.key]),Q=new Lt(new Yi(.21,.3),new wn({map:le,roughness:.9,metalness:0,emissive:2761750,emissiveIntensity:.4}));sn(Q,[ge+_e[0]*se,(U.y0+U.y1)/2,ze+_e[1]*se],[0,Math.sin(pe/2),0,Math.cos(pe/2)]),Q.userData.note=b.id,g.add(Q),ne.set(b.id,{m:Q,note:!0,t:b})}}const Nt=new Map,ut=new Map;for(const b of n.statics.filter(U=>U.kind==="breaker")){const U=new Lt(new Yt(.05,.16,.05),Fe("red")),W=n.prefabOf[b.prefab],ie={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[W.wall],pe=W.wall==="W"?b.x1:W.wall==="E"?b.x0:(b.x0+b.x1)/2,se=W.wall==="S"?b.z1:W.wall==="N"?b.z0:(b.z0+b.z1)/2;U.userData.base=[pe+ie[0]*.04,(b.y0+b.y1)/2,se+ie[1]*.04],U.userData.side=W.wall;const _e=new Lt(new Yt(W.wall==="W"||W.wall==="E"?.005:b.x1-b.x0,.04,W.wall==="W"||W.wall==="E"?b.z1-b.z0:.005),Fe("yellow"));sn(_e,[pe+ie[0]*.003,b.y1-.05,se+ie[1]*.003]),g.add(_e),g.add(U),Nt.set(b.prefab,U);const ge=new Lt(new Yt(b.x1-b.x0,b.y1-b.y0,b.z1-b.z0),Fe("steelDark"));sn(ge,[(b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2]),ge.castShadow=!0,ge.receiveShadow=!0,g.add(ge),ut.set(b.prefab,ge)}const lt=new Map;for(const b of n.hatches){const U=x_(b.number),W=new Lt(new Yt(b.x1-b.x0-.02,.03,b.z1-b.z0-.02),new wn({map:U,roughness:.6,metalness:.5}));W.receiveShadow=!0,W.userData.hatch=b.id,g.add(W),lt.set(b.id,{m:W,h:b})}const qe=new Lt(new Yi(.85,.85),f.glowWarm);qe.visible=!1,g.add(qe);const Mt={plate:new wn({color:8094344,metalness:.55,roughness:.5,vertexColors:!0}),bolt:new wn({color:11910338,metalness:.8,roughness:.35}),head:new wn({color:2369323,metalness:.4,roughness:.5})},V=(()=>{const b=rn.w,U=.03,W=[[b,b,.018,0,0,.009,8094344]];for(const le of[-1,1])W.push([b+2*U,U,.004,0,le*(b/2+U/2),.002,14856732]),W.push([U,b,.004,le*(b/2+U/2),0,.002,14856732]);const ie=[],pe=[],se=[],_e=[],ge=new Et;for(const[le,Q,ke,Qe,et,bt,At]of W){const rt=new Yt(le,Q,ke).toNonIndexed();rt.translate(Qe,et,bt),ie.push(...rt.attributes.position.array),pe.push(...rt.attributes.normal.array),_e.push(...rt.attributes.uv.array),ge.set(At);for(let Rt=0;Rt<rt.attributes.position.count;Rt++)se.push(ge.r/.48,ge.g/.51,ge.b/.53)}const ze=new fn;return ze.setAttribute("position",new Pt(ie,3)),ze.setAttribute("normal",new Pt(pe,3)),ze.setAttribute("uv",new Pt(_e,2)),ze.setAttribute("color",new Pt(se,3)),ze})(),Z=(()=>{const b=rn.w,U=.035,W=[[b,U,.02,0,b/2-U/2,.01],[b,U,.02,0,-b/2+U/2,.01],[U,b,.02,b/2-U/2,0,.01],[U,b,.02,-b/2+U/2,0,.01]];for(let le=0;le<5;le++)W.push([b-2*U,.022,.012,0,-b/2+U+(le+.5)*(b-2*U)/5,.012,!0]);const ie=[],pe=[],se=[],_e=[],ge=new Et(6120555);for(const[le,Q,ke,Qe,et,bt,At]of W){const rt=new Yt(le,Q,ke).toNonIndexed();At&&rt.rotateX(.6),rt.translate(Qe,et,bt),ie.push(...rt.attributes.position.array),pe.push(...rt.attributes.normal.array),_e.push(...rt.attributes.uv.array);for(let Rt=0;Rt<rt.attributes.position.count;Rt++)se.push(ge.r/.48,ge.g/.51,ge.b/.53)}const ze=new fn;return ze.setAttribute("position",new Pt(ie,3)),ze.setAttribute("normal",new Pt(pe,3)),ze.setAttribute("uv",new Pt(_e,2)),ze.setAttribute("color",new Pt(se,3)),ze})(),L=new Map,C=b=>{if(b&&b.tile){const U=Zo(b),W=U.map(ie=>ie.toFixed(3)).join();if(!L.has(W)){const ie=new Yt(U[0]*2,U[1]*2,U[2]*2);ie.setAttribute("color",new Pt(new Float32Array(ie.attributes.position.count*3).fill(1),3)),L.set(W,ie)}return L.get(W)}return b&&b.panel==="vent"?Z:V},J=(b,U)=>n.panels.find(W=>W.id===U)||b.tileOf(U),Se={"+y":[-kn,0],"-y":[kn,0],"+x":[0,kn],"-x":[0,-kn],"+z":[0,0],"-z":[0,Math.PI]},fe=new Map;for(const b of n.panels){const U=new Lt(C(b),Mt.plate),[W,ie]=Se[b.face],pe=new In(W,ie,0,"YXZ"),se=new bn().setFromEuler(pe),_e={"+y":[0,.003,0],"-y":[0,-.003,0],"+x":[.003,0,0],"-x":[-.003,0,0],"+z":[0,0,.003],"-z":[0,0,-.003]}[b.face];sn(U,[b.x+_e[0],b.y+_e[1],b.z+_e[2]],[se.x,se.y,se.z,se.w]),U.receiveShadow=!0,U.userData.panel=b.id,g.add(U),m.adopt(U),fe.set(b.id,{m:U,q:[se.x,se.y,se.z,se.w]})}const Le=new fi(new Ci(rn.bolt*.6,rn.bolt*.72,.014,6),Mt.head,Math.max(1,n.panels.length*4));Le.count=n.panels.length*4,g.add(Le);const Ne=n.tiles||[];Ne.filter(b=>!b.hull);const Ee=new fi(new Ci(.017,.021,.012,6),Mt.head,Math.max(1,Ne.length*4));Ee.castShadow=!1,Ee.frustumCulled=!1,g.add(Ee);const De=new ce(0,1,0),R=new ce;let T="";function H(b){const U=b.S,W=`${U.evN}:${U.carveN||0}`;if(W===T)return;T=W;let ie=0;for(const pe of Ne){if(pe.hull&&!(U.openTiles.includes(pe.tileOf)&&!U.hulls.has(pe.id)))continue;const se=b.panels.view(pe.id);if(se.plate==="on")for(let _e=0;_e<4;_e++){if(se.bolts[_e])continue;const ge=Jo(pe,_e),ze=ar(pe);he.position.copy(Zn(ge[0]-ze[0]*.014,ge[1]-ze[1]*.014,ge[2]-ze[2]*.014,rl)),he.quaternion.copy(Ps(ge[2])).multiply(sc.setFromUnitVectors(De,R.set(ze[0],ze[1],ze[2]))),he.scale.setScalar(1),he.updateMatrix(),Ee.setMatrixAt(ie++,he.matrix)}}Ee.count=ie,Ee.instanceMatrix.needsUpdate=!0,$!==(U.carveN||0)&&($=U.carveN||0,D(b),Gt=!0)}let $=0;const j={pad:[new Yt(1,1,1),"pad"],tray:[new Yt(1,1,1),"steelDark"],jbox:[new Yt(1,1,1),"yellow"],tubeC:[new Ci(.5,.5,1,8),"copper"],tubeS:[new Ci(.5,.5,1,8),"steel"]},me={};for(const b of Object.keys(j)){const U=new fi(j[b][0],Fe(j[b][1]),160);U.frustumCulled=!1,U.castShadow=!1,U.receiveShadow=!0,U.visible=!1,U.count=0,g.add(U),me[b]=U}function ve(b){const U={};for(const W of Object.keys(j))U[W]=0;for(const W of n.parts){if(!W.fill)continue;const ie=b.phys.pose(W.id);if(!ie)continue;const pe=W.kind==="tube"?W.mat==="copper"?"tubeC":"tubeS":W.kind;if(U[pe]>=160)continue;sn(he,ie.p,ie.q);const se=W.h;if(W.kind==="tube"){const _e=se.indexOf(Math.max(...se));_e===0&&he.quaternion.multiply(No.setFromAxisAngle(M,-kn)),_e===2&&he.quaternion.multiply(No.setFromAxisAngle(R.set(1,0,0),kn));const ge=Math.min(...se)*2;he.scale.set(ge,Math.max(...se)*2,ge)}else he.scale.set(se[0]*2,se[1]*2,se[2]*2);he.updateMatrix(),me[pe].setMatrixAt(U[pe]++,he.matrix)}for(const W of Object.keys(j))me[W].count=U[W],me[W].visible=U[W]>0,U[W]&&(me[W].instanceMatrix.needsUpdate=!0)}const ue=new Map;function Pe(b){for(const[U]of b.S.hulls){if(ue.has(U))continue;const W=b.S.windows.get(U),ie=new Lt(new Yi((W.a1-W.a0)*6,(W.y1-W.y0)*6),new gs({map:ct,toneMapped:!1})),pe=3,se={W:[-pe,null],E:[l+pe,null],S:[null,-pe],N:[null,o+pe]}[W.side],_e=(W.a0+W.a1)/2,ge=(W.y0+W.y1)/2,ze={W:kn,E:-kn,S:0,N:Math.PI}[W.side];sn(ie,se[0]!==null?[se[0],ge,_e]:[_e,ge,se[1]],[0,Math.sin(ze/2),0,Math.cos(ze/2)]),g.add(ie),ue.set(U,ie)}}const Ae={live:new wn({color:12071978,roughness:.5,metalness:.1}),dead:new wn({color:2761252,roughness:.8})};let Be=null;function $e(b=new Map,U=[]){Be&&(g.remove(Be),Be.geometry.dispose());const W=new si,ie=(se,_e,ge)=>Math.abs((se[0]===_e[0]?se[0]:ge[0])-ge[0])<.001&&Math.abs((se[2]===_e[2]?se[2]:ge[2])-ge[2])<.001&&ge[0]>=Math.min(se[0],_e[0])-.001&&ge[0]<=Math.max(se[0],_e[0])+.001&&ge[2]>=Math.min(se[2],_e[2])-.001&&ge[2]<=Math.max(se[2],_e[2])+.001;for(const se of n.cables){const _e=se.pts,ge=b.get(se.id)||[];for(let ze=1;ze<_e.length;ze++){const le=_e[ze-1],Q=_e[ze],ke=[Q[0]-le[0],0,Q[2]-le[2]],Qe=Math.hypot(ke[0],ke[2])||1,et=[ke[0]/Qe,0,ke[2]/Qe],bt=ge.filter(rt=>ie(le,Q,rt)).map(rt=>(rt[0]-le[0])*et[0]+(rt[2]-le[2])*et[2]).sort((rt,Rt)=>rt-Rt);let At=0;for(const rt of[...bt,Qe+.04]){const Rt=Math.min(Qe,rt-.04);Rt>At+.001&&W.pipe("rubber",[le[0]+et[0]*At,le[1],le[2]+et[2]*At],[le[0]+et[0]*Rt,le[1],le[2]+et[2]*Rt],.022,{seg:8}),At=rt+.04}}}for(const se of U)se.a&&se.b&&W.pipe("rubber",[se.a[0],se.a[1]+.03,se.a[2]],[se.b[0],se.b[1]+.03,se.b[2]],.016,{seg:6});const pe=W.build({cloth:Ae.live});Be=pe.children[0]||null,Be&&(pe.remove(Be),Be.castShadow=!1,g.add(Be))}$e(),new Wt;const he=new hn;let tt="",gt="",_t=0,Gt=!1;const Ot=h_((b,U)=>te.touch(b,U),r),Jt=[],nt=new wn({color:11121079,roughness:.45,metalness:.3,emissive:2759180,emissiveIntensity:.8}),Zt=Wi(16756832,5),ht=Math.max(1,n.joints.filter(b=>b.kind==="hinge").length),yt=Math.max(1,n.joints.filter(b=>b.kind!=="hinge"&&b.kind!=="rivet").length),Xt=new fi(new Ci(.013,.013,.1,10),Fe("yellow"),ht),Vt=new fi(new ps(.011,8,6),Mt.bolt,yt),ln=new fi(new ps(.021,12,8),Wi(16753722,6),64);for(const b of[Xt,Vt,ln])b.frustumCulled=!1,b.castShadow=!1,b.visible=!1,b.count=0,g.add(b);let Qn=[];const _s=b=>{Qn=b},Mn=120,qn=new fi(new ps(.016,6,4),Wi(16760944,9),Mn);qn.frustumCulled=!1,qn.castShadow=!1,qn.visible=!1,qn.count=0,g.add(qn);function Ui(b){const U=b.S;let W=0;for(const ie of U.sparks){const pe=U.t-ie.t;if(!(pe<0||pe>.9))for(let se=0;se<ie.n&&W<Mn;se++){const _e=ke=>{const Qe=Math.sin((se+1)*12.9898+ie.seed*78.233+ke*37.719)*43758.5453;return Qe-Math.floor(Qe)},ge=_e(0)*Math.PI*2,ze=.6+_e(1)*2.2,le=-.5+_e(2)*2.6,Q=.35+_e(3)*.55;pe>Q||(sn(he,[ie.at[0]+Math.cos(ge)*ze*pe,ie.at[1]+le*pe-4.9*pe*pe,ie.at[2]+Math.sin(ge)*ze*pe],null),he.scale.setScalar(1.2-pe/Q),he.updateMatrix(),qn.setMatrixAt(W++,he.matrix))}}qn.count=W,qn.visible=W>0,W&&(qn.instanceMatrix.needsUpdate=!0)}function Fs(b,U){const W=(_e,ge,ze,le,Q)=>{sn(he,ze,le),he.scale.setScalar(Q),he.updateMatrix(),_e.setMatrixAt(ge,he.matrix)};let ie=0,pe=0,se=0;for(const _e of b.S.joints.values())mt.has(_e.prefab)||(_e.kind==="hinge"&&ie<ht?W(Xt,ie++,b.cutter.worldAt(_e),null,1):_e.kind==="dowel"&&pe<yt&&W(Vt,pe++,b.cutter.worldAt(_e),null,1));for(const _e of Qn)se<64&&W(ln,se++,_e.at,null,_e.hot?1.35+.25*Math.sin(U*9):.85);for(const[_e,ge]of[[Xt,ie],[Vt,pe],[ln,se]])_e.count=ge,_e.visible=ge>0,ge&&(_e.instanceMatrix.needsUpdate=!0)}const ys=new ps(.0075,8,6),Os=480,ns=96,wi=new fi(ys,nt,Os),N=new fi(new ps(.006,6,4),Zt,ns);for(const b of[wi,N])b.frustumCulled=!1,b.castShadow=!1,b.visible=!1,b.count=0,g.add(b);const oe=480,Ce=new fi(new Yt(1,1,1),Wi(5832602,4),oe),Te=Wi(13623551,2.2),Re=Ce.material;Ce.frustumCulled=!1,Ce.castShadow=!1,Ce.visible=!1,Ce.count=0,g.add(Ce);const je=new ce,x=new ce,M=new ce(0,0,1),k=new ce,B={ok:{k:.0075,dash:0,gap:0},short:{k:.0035,dash:.018,gap:.016}};let X="";function ye(b){const U=b.cutter.preview?b.cutter.preview():null,W=U&&b.phys.pose(U.id),ie=B[U&&U.ok?"ok":"short"];let pe=0;const se=(_e,ge)=>{const ze=_e.distanceTo(ge);ze<1e-4||pe>=oe||(he.position.copy(_e).add(ge).multiplyScalar(.5),he.quaternion.setFromUnitVectors(M,k.copy(ge).sub(_e).normalize()),he.scale.set(ie.k,ie.k,ze),he.updateMatrix(),Ce.setMatrixAt(pe++,he.matrix))};if(W)for(const[_e,ge]of U.plan){const ze=cn(W,_e),le=cn(W,ge);if(Zn(ze[0],ze[1],ze[2],je),Zn(le[0],le[1],le[2],x),!ie.dash){se(je,x);continue}const Q=je.distanceTo(x),ke=ie.dash+ie.gap,Qe=je.clone(),et=x.clone();for(let bt=0;bt<Q&&pe<oe;bt+=ke)se(je.copy(Qe).lerp(et,bt/Q),x.copy(Qe).lerp(et,Math.min(Q,bt+ie.dash)/Q))}Ce.material=U&&U.ok?Re:Te,X=pe?U.ok?"ok":"short":"",Ce.count=pe,Ce.visible=pe>0,pe&&(Ce.instanceMatrix.needsUpdate=!0)}function q(b){const U=b.S;for(const[ze,le]of U.pieces)if(!st.has(ze)){const Q=new Lt(pt([{poly:le.poly}]),Ye(le.mat));Q.castShadow=!0,Q.receiveShadow=!0,Q.userData.part=ze,Q.userData.prefab=le.prefab,Q.userData.piece=!0,g.add(Q),m.adopt(Q),st.set(ze,Q)}for(const[ze,le]of st)le.userData.piece&&!U.pieces.has(ze)&&(m.drop(le),g.remove(le),le.geometry.dispose(),st.delete(ze));if(U.merged.length!==_t){_t=U.merged.length,Gt=!0;for(const Q of Jt.splice(0))g.remove(Q),Q.geometry.dispose();const ze=new Map,le=new hn;for(const Q of U.merged){sn(le,Q.p,Q.q),le.updateMatrix();const ke=Ye(Q.mat);ze.has(ke)||ze.set(ke,[]),ze.get(ke).push({poly:Q.poly,m:le.matrix.clone()})}for(const[Q,ke]of ze){const Qe=new Lt(pt(ke),Q);Qe.receiveShadow=!0,Qe.castShadow=!0,g.add(Qe),Jt.push(Qe)}}const W=(ze,le,Q)=>{he.position.copy(Zn(Q[0],Q[1],Q[2],rl)),he.quaternion.identity(),he.scale.setScalar(1),he.updateMatrix(),ze.setMatrixAt(le,he.matrix)};let ie=0;const pe=(ze,le)=>{const Q=b.phys.pose(ze);if(Q)for(let ke=0;ke<le.length;ke++){const Qe=le[ke],et=le[ke+1]||Qe,bt=Math.hypot(Qe[0]-et[0],Qe[1]-et[1],Qe[2]-et[2]),At=Math.max(1,Math.round(bt/.004));for(let rt=0;rt<At&&ie<Os;rt++)W(wi,ie++,cn(Q,[0,1,2].map(Rt=>Qe[Rt]+(et[Rt]-Qe[Rt])*rt/At)))}};for(const[,ze]of U.beads)pe(ze.a,ze.pts);wi.count=ie,wi.visible=ie>0,ie&&(wi.instanceMatrix.needsUpdate=!0),ie=0;const se=U.stroke,_e=U.weld,ge=se?b.phys.pose(se.id):_e?b.phys.pose(_e.a):null;if(ye(b),se&&ge){const ze=Math.max(1,Math.ceil(se.path.length/ns));for(let le=0;le<se.path.length&&ie<ns;le+=ze)W(N,ie++,cn(ge,se.path[le]))}else if(_e&&ge)for(const ze of _e.path)ie<ns&&W(N,ie++,cn(ge,ze));N.count=ie,N.visible=ie>0,ie&&(N.instanceMatrix.needsUpdate=!0)}function G(b,U,W,ie){const pe=b.S,se=b.phys;q(b),Fs(b,U),Ui(b),H(b),ve(b),Pe(b);for(const[le,Q]of ne)if(Q.body){const ke=se.pose(le);if(!ke){Q.m.visible=!1;continue}Q.m.visible=!mt.has(le);const Qe=cn(ke,[0,1,2].map(rt=>Q.at[rt]-Q.home[rt])),et=new bn(...ke.q).multiply(No.set(...Q.yaw));sn(Q.m,Qe,[et.x,et.y,et.z,et.w]);const bt=pe.screens.get(le),At=bt&&bt.broken?"b":b.screenOn(le)?"1":"0";Q.st!==At&&(Q.st=At,Q.m.material.map=At==="b"?Q.texBad:At==="1"?Q.texOn:Q.texOff,Q.m.material.needsUpdate=!0)}for(const le of b.notes.ids()){const Q=ne.get(le),ke=b.notes.pose(le);if(Q)if(pe.noteHeld===le&&W&&ie){const Qe=Math.cos(ie.pitch),et=[-Math.sin(ie.yaw)*Qe,Math.sin(ie.pitch),-Math.cos(ie.yaw)*Qe],bt=[Math.cos(ie.yaw),0,-Math.sin(ie.yaw)],At=new bn().setFromEuler(new In(ie.pitch,ie.yaw,0,"YXZ"));Q.m.visible=!0,sn(Q.m,[0,1,2].map(rt=>W[rt]+et[rt]*.5+bt[rt]*.16-(rt===1?.14:0)),[At.x,At.y,At.z,At.w])}else Q.m.visible=!!ke&&!mt.has(le),ke&&sn(Q.m,ke.p,ke.q)}for(const[le,Q]of st){const ke=se.pose(le);if(!ke||mt.has(Q.userData.prefab)){Q.visible=!1;continue}Q.visible=!0,sn(Q,ke.p,ke.q)}for(const[le]of pe.plates)if(!st.has(le)){const Q=new Lt(C(J(b,pe.plates.get(le))),Mt.plate);Q.castShadow=!0,g.add(Q),m.adopt(Q),st.set(le,Q),Q.userData.part=le,Q.userData.plateLocal=!0}for(const[le,Q]of st)if(Q.userData.plateLocal){const ke=se.pose(le);if(!ke){m.drop(Q),g.remove(Q),st.delete(le);continue}const Qe=J(b,pe.plates.get(le));if(Qe.tile){Q.visible=!0,sn(Q,ke.p,ke.q);continue}const et=fe.get(Qe.id).q,bt=new bn(...ke.q).multiply(No.set(...et));Q.visible=!0,sn(Q,ke.p,[bt.x,bt.y,bt.z,bt.w])}for(const[le,{m:Q,d:ke}]of wt){const Qe=pe.doors.get(le),et=ke.box,bt=Qe.open*((ke.along==="z"?et.z1-et.z0:et.x1-et.x0)-.1);sn(Q,[(et.x0+et.x1)/2+(ke.along==="x"?bt:0),(et.y0+et.y1)/2,(et.z0+et.z1)/2+(ke.along==="z"?bt:0)])}for(const[le,Q]of at)Q.visible=!pe.windows.get(le).broken;const _e=[...b.powered()].sort().join(",")+"|"+[...pe.breakers].map(([le,Q])=>le+Q).join(",");if(_e!==tt){tt=_e;for(const[le,Q]of ee)Q.off=ot||!b.isOn(le);for(const[le,Q]of be)Q.m.material=b.isOn(le)?Q.on:f.lampOff;for(const[le,Q]of ne)!Q.note&&!Q.body&&(Q.m.material.map=b.isOn(le)?Q.texOn:Q.texOff,Q.m.material.needsUpdate=!0);for(const[le,Q]of Nt){const ke=pe.breakers.get(le)?-.5:.5,Qe=Q.userData.side;sn(Q,Q.userData.base,Qe==="W"||Qe==="E"?[0,0,Math.sin(ke/2),Math.cos(ke/2)]:[Math.sin(ke/2),0,0,Math.cos(ke/2)])}}const ge=JSON.stringify([[...pe.cableBreaks||[]],(pe.cableLinks||[]).length]);ge!==gt&&(gt=ge,$e(pe.cableBreaks||new Map,pe.cableLinks||[]));for(const[le,{m:Q,h:ke}]of lt){const Qe=pe.hatchOpen.get(le)||0,et=ke.x0+.01,bt=Qe*1.75,At=(ke.x0+ke.x1)/2,rt=(ke.z0+ke.z1)/2,Rt=(ke.x1-ke.x0)/2,xt=[0,0,Math.sin(-bt/2),Math.cos(-bt/2)];if(sn(Q,[et+Math.cos(bt)*Rt,-.016-Math.sin(bt)*Rt,rt],xt),b.danger.has(le)){qe.visible=Qe>.05;const pn=new bn().setFromEuler(new In(-kn,0,0));sn(qe,[At,-.34,rt],[pn.x,pn.y,pn.z,pn.w])}}let ze=0;for(const le of n.panels){const Q=b.panels.view(le.id),ke=fe.get(le.id);ke.m.visible=Q.plate==="on";for(let Qe=0;Qe<4;Qe++){const et=Q.plate==="on"&&!Q.bolts[Qe],bt=Yl(le,Qe),[At,rt]=Se[le.face],Rt={"+y":[0,1,0],"-y":[0,-1,0],"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]}[le.face],xt=.0075;he.position.copy(Zn(bt[0]+Rt[0]*xt,bt[1]+Rt[1]*xt,bt[2]+Rt[2]*xt,rl)),he.quaternion.copy(Ps(bt[2])).multiply(sc.setFromEuler(new In(At+kn,rt,0,"YXZ"))),he.scale.setScalar(et?1:1e-4),he.updateMatrix(),Le.setMatrixAt(ze++,he.matrix)}}if(Le.instanceMatrix.needsUpdate=!0,te.spots.some(le=>le.castShadow&&le.visible)){for(const[le,Q]of st)Q.castShadow&&Ot.see(le,Q.visible?se.pose(le):null);Ot.sweep(le=>st.has(le)||le.startsWith("door:")||le.startsWith("lid:"));for(const[le]of wt){const Q=pe.doors.get(le),ke=Q.box;Ot.see("door:"+le,{p:[(ke.x0+ke.x1)/2+Q.open*(ke.x1-ke.x0),0,(ke.z0+ke.z1)/2+Q.open*(ke.z1-ke.z0)],q:[0,0,0,1]})}for(const[le,{h:Q}]of lt)Ot.see("lid:"+le,{p:[(Q.x0+Q.x1)/2,-(pe.hatchOpen.get(le)||0),(Q.z0+Q.z1)/2],q:[0,0,0,1]});Gt&&(Gt=!1,r.has("stillshadow")||te.touch(l/2,o/2))}if(m.sync(),ae.length&&!ot){const le=Me(W)?ae.map(Q=>[Math.hypot(Q.pos[0]-W[0],Q.pos[1]-W[1],Q.pos[2]-W[2]),Q]).sort((Q,ke)=>Q[0]-ke[0]).slice(0,3).map(Q=>Q[1]):[];for(const Q of ae)Q.off=!le.includes(Q)}te.update(W?W[0]:l/2,W?W[2]:o/2,U)}function we(){const b=new Map,U=(W,ie)=>{ie&&(b.has(W)||b.set(W,[]),b.get(W).push(ie))};for(const W of n.keys){W.portal&&(U(W.id,(wt.get(W.id)||{}).m),U(W.id,jt.get(W.id)));for(const[Q,ke]of st)ke.userData.prefab===W.id&&U(W.id,ke);const ie=ne.get(W.id);ie&&U(W.id,ie.m);const pe=lt.get(W.id);pe&&U(W.id,pe.m);const se=at.get(W.id);se&&U(W.id,se);const _e=Nt.get(W.id);_e&&U(W.id,_e);const ge=fe.get(W.id);ge&&U(W.id,ge.m);const ze=ut.get(W.id);ze&&U(W.id,ze);const le=F.get(W.id);le&&le.traverse(Q=>{Q.isMesh&&U(W.id,Q)})}return b}function re(){let b=0,U=0;return g.traverse(W=>{if(W.isMesh&&W.visible&&!W.userData.batch){U++;const ie=W.geometry,pe=ie.index?ie.index.count/3:ie.attributes.position.count/3;b+=W.isInstancedMesh?pe*W.count:pe}}),{tris:Math.round(b),meshes:U,plan:X,planN:Ce.count,...m.stats()}}function Ve(){t.remove(g),g.traverse(b=>{b.isMesh&&b.geometry.dispose()});for(const b of S)b.dispose();for(const b of[...te.spots,...te.points])t.remove(b),b.target&&t.remove(b.target),b.shadow&&b.shadow.map&&b.shadow.map.dispose()}function Je(){ot=!0;for(const b of te.defs)b.off=!0;g.traverse(b=>{b.isMesh&&b.material&&(b.material.isMeshBasicMaterial||b.material.userData.unlit)&&(b.visible=!1)}),Y.traverse(b=>{b.isMesh&&b.material.userData.unlit&&(b.visible=!1)})}function Oe(b){for(const U of b){mt.add(U);for(const W of we().get(U)||[])W.visible=!1,W.userData.gateHidden=!0}}return{group:g,staticGroup:Y,pool:te,update:G,keyMeshes:we,stats:re,dispose:Ve,marks:_s,shade:Ot,partMesh:st,mats:_,darken:Je,hide:Oe,batch:m,idOnly:K}}const mi={cutter:'<svg viewBox="0 0 40 40"><path d="M8 26 L22 12 L28 18 L14 32 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 10 l6 -4 M30 14 l6 -2 M24 6 l2 -4" stroke="#ffb060" stroke-width="2.4" stroke-linecap="round"/></svg>',jump:'<svg viewBox="0 0 40 40"><path d="M20 30 V10 M11 18 L20 9 L29 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',crouch:'<svg viewBox="0 0 40 40"><path d="M20 9 V29 M11 21 L20 30 L29 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 34 H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',kick:'<svg viewBox="0 0 40 40"><path d="M12 8 L16 22 L28 26 L30 31 L14 31 L8 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M31 14 l4 -3 M32 19 h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 40 40"><path d="M14 11 V29 M26 11 V29" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 40 40"><path d="M9 16 V9 H16 M24 9 H31 V16 M31 24 V31 H24 M16 31 H9 V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 40 40"><path d="M12 22 V12 a2.5 2.5 0 0 1 5 0 V20 V9 a2.5 2.5 0 0 1 5 0 V20 V11 a2.5 2.5 0 0 1 5 0 V22 V16 a2.5 2.5 0 0 1 5 0 V25 c0 6 -4 10 -10 10 h-2 c-4 0 -7 -2 -9 -6 l-4 -7 a2.4 2.4 0 0 1 4 -2.5 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',use:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="3.5" fill="currentColor"/></svg>',throwI:'<svg viewBox="0 0 40 40"><path d="M9 30 Q14 12 31 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7 L32 10 L28 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',put:'<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 V31 M15 27 L20 32 L25 27 M8 35 H32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},__=`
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
`;function yn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function rd(n,e,t,i){const s=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 ${2*n+i+2} ${2*n+i+2}"><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="rgba(223,230,238,.18)"/><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="${t}" stroke-dasharray="${(s*e).toFixed(1)} ${s.toFixed(1)}" stroke-linecap="round"/></svg>`}function y_(n,e,{sim:t=null}={}){if(!document.getElementById("thud-css")){const r=yn("style");r.id="thud-css",r.textContent=__,document.head.appendChild(r)}const i=yn("div");if(i.id="thud",t){const[r,a,l,c]=t;for(const[o,d]of[["l",r],["r",a],["b",l],["t",c]])n.style.setProperty("--sim-"+o,d+"px")}const s={cut:yn("div","tbn cut",mi.cutter),jmp:yn("div","tbn jmp",mi.jump),cro:yn("div","tbn cro",mi.crouch),kck:yn("div","tbn kck",mi.kick),pz:yn("div","tbn pz",mi.pause),ghost:yn("div","ghost"),ctx:yn("div","ctx")};s.cut.dataset.act="cutter",s.jmp.dataset.act="jump",s.cro.dataset.act="crouch",s.kck.dataset.act="kick",s.pz.dataset.act="pause";for(const[r,a]of[["fire",s.cut],["jump",s.jmp],["crouch",s.cro],["kick",s.kck],["pause",s.pz]])a.dataset.key=r,a.classList.add("tb");return i.append(s.ghost,s.ctx,s.kck,s.cro,s.jmp,s.cut,s.pz),n.appendChild(i),{hud:i,E:s}}const lr={key:"drift.mob.v1",def:{sens:1,inv:!1,k:1,op:.9,mir:!1,txt:1},lim:{sens:[.4,2.5],k:[.85,1.3],op:[.35,1],txt:[.9,1.5]}};function od(n){const e={...lr.def};try{const t=JSON.parse(n&&n.getItem(lr.key)||"null");if(t&&typeof t=="object")for(const i of Object.keys(e))typeof t[i]==typeof e[i]&&(e[i]=t[i])}catch{}for(const[t,[i,s]]of Object.entries(lr.lim))e[t]=Math.max(i,Math.min(s,+e[t]||lr.def[t]));return e}const Ln={radius:56,deadIn:.12,deadOut:.08,runOn:.92,runOff:.8,runHold:.25,look:1.6,accel:.6,accelV:1500,ladderCone:.6,dbl:.3},ad="drift.mob.tut.v1",Dr=["move","look","jump","crouch","use"];function b_(n,e,{input:t,onPause:i,onFull:s=null,haptic:r=()=>{},store:a=null,sim:l=null,mut:c=[]}={}){const o=new Set(c),{hud:d,E:h}=y_(n,e,{sim:o.has("nosafe")?null:l}),f=yn("div","szone",'<div class="stick"></div>'),p=yn("div","stk","<i></i>"),u=p.firstChild;h.ghost.remove(),d.prepend(f),d.appendChild(p);const _=yn("div","",rd(43,0,"#ffb060",4)).firstChild;_.setAttribute("class","hr"),h.cut.appendChild(_);const g=_.lastChild,m=2*Math.PI*43,S=yn("span","tag");S.hidden=!0,h.cro.appendChild(S);const P=yn("div","hpb","<i></i>");d.appendChild(P);const v=yn("div","tbn fsb off",mi.full);v.dataset.act="full",v.dataset.key="full",v.classList.add("tb"),d.appendChild(v);const w=Ge=>{Ge.stopPropagation(),Ge.cancelable&&Ge.preventDefault(),!v.classList.contains("off")&&s&&s()};v.addEventListener("pointerdown",Ge=>{Ge.stopPropagation(),t.setDevice("touch"),Ge.cancelable&&Ge.preventDefault()}),v.addEventListener("pointerup",w),v.addEventListener("click",w);let E=od(a);const y=()=>{o.has("noset")||(d.style.setProperty("--k",o.has("smallbtn")?.5:E.k),d.style.setProperty("--op",E.op),n.style.setProperty("--txt",E.txt),d.classList.toggle("mir",!!E.mir),n.classList.toggle("mir",!!E.mir))};y();const A={act:"",text:"",hold:!1,ring:0,held:!1,ladder:!1,heat:0,over:!1,kickCd:0,slow:1,hp:1},D=new Map,I={downs:0,cancels:0,roles:{}};let O=!1,z=!1,Y=-1,F=-1,K=!1,te=[0,0];const ee=()=>performance.now()/1e3,Ie=(Ge,Ke)=>{try{Ge.setPointerCapture(Ke)}catch{}};function ae(Ge){let Ke=(Ge.x-Ge.ox)/Ln.radius,at=(Ge.y-Ge.oy)/Ln.radius,ct=Math.hypot(Ke,at);ct>1&&(Ke/=ct,at/=ct,ct=1),u.style.transform=`translate(${(Ke*Ln.radius).toFixed(1)}px, ${(at*Ln.radius).toFixed(1)}px)`,!K&&ct>Ln.deadIn?K=!0:K&&ct<Ln.deadOut&&(K=!1),o.has("nodead")&&(K=ct>0);const ne=K?Math.min(1,(ct-Ln.deadOut)/(1-Ln.deadOut))/Math.max(ct,1e-6):0;let Nt=Ke*ne*ct,ut=-at*ne*ct;A.ladder&&Math.abs(Nt)<Ln.ladderCone&&!o.has("noladdersnap")&&(Nt=0),te=[Nt,ut];const lt=ee();ct>=Ln.runOn?F<0&&(F=lt):ct<Ln.runOff&&(F=-1);const qe=F>=0&&lt-F>=Ln.runHold&&!o.has("norun");p.classList.toggle("run",qe),t.stick(Nt,ut,qe)}function Me(){K=!1,F=-1,te=[0,0],t.stick(0,0,!1),p.classList.remove("on","run"),u.style.transform=""}function be(Ge,Ke,at){const ct=ee(),ne=Math.max(.001,ct-Ge.t),Nt=Ke-Ge.x,ut=at-Ge.y,lt=Math.hypot(Nt,ut)/ne,qe=1+Ln.accel*Math.min(1,lt/Ln.accelV),Mt=Ln.look*E.sens*qe*(o.has("noslow")?1:A.slow);t.look(Nt*Mt,(E.inv?-ut:ut)*Mt),ot+=Math.abs(Nt)+Math.abs(ut),Ge.t=ct}function xe(Ge,Ke,at){if(Ge.pointerType==="mouse"||o.has("onefinger")&&D.size)return;t.setDevice("touch"),I.downs++,I.roles[Ke]=(I.roles[Ke]||0)+1;const ct={role:Ke,el:at,x:Ge.clientX,y:Ge.clientY,t:ee(),ox:Ge.clientX,oy:Ge.clientY};if(D.set(Ge.pointerId,ct),at&&Ie(at,Ge.pointerId),Ke==="stick"){const ne=innerWidth,Nt=innerHeight,ut=64;ct.ox=Math.max(ut+20,Math.min(ne-ut-20,Ge.clientX)),ct.oy=Math.max(ut+20,Math.min(Nt-ut-20,Ge.clientY)),p.style.left=ct.ox+"px",p.style.top=ct.oy+"px",p.classList.add("on"),ae(ct)}if(Ke==="cutter"&&(t.hold("cutter",!0),h.cut.classList.add("on")),Ke==="jump"&&(t.press("jump"),Fe(h.jmp)),Ke==="kick"&&(t.press("kick"),Fe(h.kck),r("kick")),Ke==="crouch"){const ne=ee();z?(z=!1,O=!1):O&&Y>=0&&ne-Y<Ln.dbl&&!o.has("nocrawl")?z=!0:O=!O,Y=ne,t.hold("crouch",O),t.hold("crawl",z),He()}Ke==="pause"&&i&&i(),Ke==="use"&&(Ye.used=!0,A.hold?t.hold("interactHold",!0):t.press("interact"),at.classList.add("on")),(Ke==="grab"||Ke==="put")&&(t.press("grab"),Ke==="put"&&r("throw")),Ke==="throw"&&(t.press("throw"),t.hold("throwHold",!0),r("throw")),Ke==="off"&&t.press("jump"),Ge.preventDefault()}function Ue(Ge){const Ke=D.get(Ge.pointerId);if(Ke){if(Ke.role==="stick"){Ke.x=Ge.clientX,Ke.y=Ge.clientY,ae(Ke);return}(Ke.role==="look"||Ke.role==="cutter")&&(be(Ke,Ge.clientX,Ge.clientY),Ke.x=Ge.clientX,Ke.y=Ge.clientY)}}function de(Ge){const Ke=D.get(Ge.pointerId);Ke&&(Ge.type==="pointercancel"&&I.cancels++,D.delete(Ge.pointerId),Ke.role==="stick"&&Me(),Ke.role==="cutter"&&(t.hold("cutter",!1),h.cut.classList.remove("on")),Ke.role==="use"&&(t.hold("interactHold",!1),Ke.el&&Ke.el.classList.remove("on")),Ke.role==="throw"&&t.hold("throwHold",!1))}function Fe(Ge){Ge.classList.add("on"),setTimeout(()=>Ge.classList.remove("on"),140)}function He(){S.hidden=!(O||z),S.textContent=e(z?"mob.tag.crawl":"mob.tag.crouch"),h.cro.classList.toggle("on",O||z)}f.addEventListener("pointerdown",Ge=>xe(Ge,"stick",f));for(const[Ge,Ke]of[[h.cut,"cutter"],[h.jmp,"jump"],[h.cro,"crouch"],[h.kck,"kick"],[h.pz,"pause"]])Ge.addEventListener("pointerdown",at=>{at.stopPropagation(),xe(at,Ke,Ge)});addEventListener("pointerdown",Ge=>{Ge.pointerType!=="touch"||D.has(Ge.pointerId)||(t.setDevice("touch"),!(Ge.target.closest&&Ge.target.closest("#thud .szone, #thud .tbn, #thud .pill, #thud .tut, .panel, .mscr, button, a, input"))&&(!n.classList.contains("mob")||n.classList.contains("paused")||xe(Ge,"look",null)))},!0),addEventListener("pointermove",Ue,!0),addEventListener("pointerup",de,!0),o.has("nocancel")||addEventListener("pointercancel",de,!0);const We=()=>{if(!o.has("noreset"))for(const[Ge]of[...D])de({pointerId:Ge,type:"pointercancel"})};for(const Ge of["dblclick","contextmenu"])d.addEventListener(Ge,Ke=>Ke.preventDefault());let Xe="";function Ze(Ge,Ke,at,ct,ne,Nt){const ut=yn("div","pill tb "+Ge,`<span class="ic">${Ke}${Nt?rd(18,0,"#84cbcd",3.5):""}</span><span>${at}${ct?`<span class="pv">${ct}</span>`:""}</span>`);return ut.dataset.key=ne==="use"?"e":ne,ut.dataset.act=ne,ut.addEventListener("pointerdown",lt=>{lt.stopPropagation(),xe(lt,ne,ut)}),ut}function ft(){const Ge=[A.act,A.text,A.hold,A.held,A.ladder].join("|");if(Ge!==Xe){Xe=Ge;for(const[Ke,at]of[...D])(at.role==="use"||at.role==="grab"||at.role==="throw"||at.role==="put"||at.role==="off")&&de({pointerId:Ke,type:"pointerup"});h.ctx.textContent="",!o.has("noctx")&&(A.act==="e"&&A.text&&h.ctx.appendChild(Ze(A.hold?"hold":"",mi.use,A.text,A.hold?e("mob.btn.hold"):"","use",A.hold)),A.held?(h.ctx.appendChild(Ze("",mi.throwI,e("mob.btn.throw"),"","throw")),h.ctx.appendChild(Ze("alt",mi.put,e("mob.btn.put"),"","put"))):A.act==="grip"&&h.ctx.appendChild(Ze("alt",mi.hand,e("mob.btn.grab"),A.text,"grab")),A.ladder&&h.ctx.appendChild(Ze("alt",mi.jump,e("mob.btn.off"),"","off")))}}const Ye={i:-1,done:!1,log:[]};try{Ye.done=!!(a&&a.getItem(ad))}catch{Ye.done=!1}let pt=null,st=0,ot=0,mt=0;function Dt(){if(pt&&pt.remove(),Ye.i>=Dr.length){Ye.done=!0,pt=null;try{a&&a.setItem(ad,"1")}catch{}return}pt=yn("div","tut",`<p>${e("mob.tut."+Dr[Ye.i])}</p>`),pt.dataset.step=Dr[Ye.i];const Ge=yn("button","",e("mob.tut.skip"));Ge.type="button",Ge.addEventListener("pointerdown",Ke=>{Ke.stopPropagation(),Ye.log.push("skip"),Ye.i=Dr.length,Dt()}),pt.appendChild(Ge),d.appendChild(pt),st=ot=mt=0}function kt(Ge){if(Ye.done||o.has("notut"))return;if(Ye.i<0){Ye.i=0,Dt();return}const Ke=Dr[Ye.i];let at=!1;mt+=Ge,Ke==="move"&&(Math.hypot(te[0],te[1])>.3&&(st+=Ge),at=st>1),Ke==="look"&&(at=ot>120),Ke==="jump"&&(at=!!Ye.jumped),Ke==="crouch"&&(at=!!Ye.crouched),Ke==="use"&&(at=!!Ye.used||mt>25),at&&(Ye.log.push(Ke),Ye.i++,Dt())}f.addEventListener("pointerdown",()=>{},!0),h.jmp.addEventListener("pointerdown",()=>{Ye.jumped=!0}),h.cro.addEventListener("pointerdown",()=>{Ye.crouched=!0});let wt=ee();return{hud:d,E:h,zone:f,update(Ge){Object.assign(A,Ge);const Ke=ee(),at=Math.min(.5,Ke-wt);if(wt=Ke,ft(),A.act==="e"&&A.hold){const ct=h.ctx.querySelector(".pill.hold .ring circle:last-child");if(ct){const ne=2*Math.PI*18;ct.setAttribute("stroke-dasharray",`${(ne*Math.max(0,Math.min(1,A.ring))).toFixed(1)} ${ne.toFixed(1)}`)}}g.setAttribute("stroke-dasharray",`${(m*Math.max(0,Math.min(1,A.heat))).toFixed(1)} ${m.toFixed(1)}`),g.setAttribute("stroke",A.over?"#ff5a3a":"#ffb060"),h.cut.classList.toggle("over",!!A.over),h.cut.classList.toggle("hint",A.act==="cut"),h.kck.classList.toggle("cd",A.kickCd>0),P.firstChild.style.width=(Math.max(0,Math.min(1,A.hp))*100).toFixed(0)+"%";for(const ct of D.values())ct.role==="stick"&&ae(ct);A.used&&(Ye.used=!0),n.classList.contains("mob")&&!n.classList.contains("paused")&&kt(at),d.dataset.ctx=h.ctx.children.length?[...h.ctx.children].map(ct=>ct.dataset.act).join(","):"",d.dataset.touches=String(D.size),d.dataset.crouch=z?"crawl":O?"1":"0"},settings:()=>({...E}),set(Ge,Ke){Ge==="reset"?E={...lr.def}:E={...E,[Ge]:Ke},E=od({getItem:()=>JSON.stringify(E)}),y();try{a&&a.setItem(lr.key,JSON.stringify(E))}catch{}},releaseAll:We,setFull(Ge){const Ke=o.has("fsbtnalways")?!1:!Ge||o.has("nofsbtn");v.classList.toggle("off",Ke),n.style.setProperty("--fsw",Ke?"0px":"60px"),d.dataset.full=Ke?"":"1"},crouchState:()=>({crouch:O,crawl:z}),clearCrouch(){O=z=!1,t.hold("crouch",!1),t.hold("crawl",!1),He()},tut:Ye,stats:()=>({...I,touches:D.size,roles:[...D.values()].map(Ge=>Ge.role),stick:te.slice()})}}const M_={"mob.mock.zone.move":"стик: где лёг палец","mob.mock.zone.look":"обзор: веди пальцем","mob.mock.verb.use":"Открыть","mob.mock.verb.use.sub":"торговый терминал","mob.mock.verb.wheel":"Крутить","mob.mock.verb.wheel.sub":"держи палец","mob.mock.crouch.tag":"вкл","mob.btn.grab":"Схватить","mob.btn.throw":"Бросить","mob.btn.put":"Положить","mob.btn.use":"Взаимодействовать","mob.btn.off":"Слезть","mob.btn.hold":"держи","mob.tag.crouch":"вкл","mob.tag.crawl":"ползу","mob.start.title":"Нажми, чтобы начать","mob.start.sub":"Касание включит звук и полный экран","mob.resume":"Нажми, чтобы продолжить","mob.rotate.title":"Поверни устройство","mob.rotate.sub":"ДРЕЙФ играется в альбомной ориентации","mob.a2hs":"Полный экран в Safari: «Поделиться», потом «На экран Домой», и открывай игру оттуда","mob.a2hs.close":"Понятно","mob.inapp":"Для полного экрана откройте игру кнопкой ▶️ в боте или в Safari","mob.tut.move":"Стик слева: положи палец и веди, чтобы идти. До упора - бег","mob.tut.look":"Правая половина экрана: веди пальцем, чтобы оглядеться","mob.tut.jump":"Кнопка со стрелкой вверх: прыжок","mob.tut.crouch":"Кнопка со стрелкой вниз: присесть. Двойное касание: ползти","mob.tut.use":"Когда рядом что-то можно сделать, над кнопками появится кнопка с действием","mob.tut.skip":"Пропустить","tab.controls":"Управление","mob.set.title":"Управление","mob.set.sens":"Чувствительность обзора","mob.set.inv":"Инверсия по вертикали","mob.set.size":"Размер кнопок","mob.set.alpha":"Прозрачность кнопок","mob.set.mirror":"Кнопки слева, стик справа","mob.set.text":"Размер текста","mob.set.on":"вкл","mob.set.off":"выкл","mob.set.reset":"Сбросить управление","mob.lost.title":"Картинка остановилась","mob.lost.sub":"Видеокарта сбросила игру. Прогресс сохранён на входе в последнюю комнату","mob.lost.restart":"Перезапустить","mob.lost.wait":"Восстанавливаю картинку…"},w_={"mob.mock.zone.move":"stick: wherever your thumb lands","mob.mock.zone.look":"look: drag","mob.mock.verb.use":"Open","mob.mock.verb.use.sub":"trade terminal","mob.mock.verb.wheel":"Turn","mob.mock.verb.wheel.sub":"keep holding","mob.mock.crouch.tag":"on","mob.btn.grab":"Grab","mob.btn.throw":"Throw","mob.btn.put":"Put down","mob.btn.use":"Interact","mob.btn.off":"Let go","mob.btn.hold":"hold","mob.tag.crouch":"on","mob.tag.crawl":"crawl","mob.start.title":"Tap to start","mob.start.sub":"This tap turns on sound and full screen","mob.resume":"Tap to continue","mob.rotate.title":"Rotate your device","mob.rotate.sub":"DRIFT is played in landscape","mob.a2hs":"Full screen in Safari: tap Share, then Add to Home Screen, and open the game from there","mob.a2hs.close":"Got it","mob.inapp":"For full screen, open the game with the ▶️ button in the bot or in Safari","mob.tut.move":"Stick on the left: put your thumb down and slide to walk. All the way: run","mob.tut.look":"Right half of the screen: drag to look around","mob.tut.jump":"Button pointing up: jump","mob.tut.crouch":"Button pointing down: crouch. Double tap: crawl","mob.tut.use":"When there is something to do nearby, a button with the action appears above the others","mob.tut.skip":"Skip","tab.controls":"Controls","mob.set.title":"Controls","mob.set.sens":"Look sensitivity","mob.set.inv":"Invert vertical look","mob.set.size":"Button size","mob.set.alpha":"Button opacity","mob.set.mirror":"Buttons left, stick right","mob.set.text":"Text size","mob.set.on":"on","mob.set.off":"off","mob.set.reset":"Reset controls","mob.lost.title":"The picture stopped","mob.lost.sub":"The graphics card reset the game. Progress is saved at the entrance to the last room","mob.lost.restart":"Restart","mob.lost.wait":"Restoring the picture…"},ld={ru:{grip:"Захват",cut:"Резак",weld:"Сварка",toWeld:"Режим: рез",toCut:"Режим: сварка",snap:"отпусти: встанет на место среза",refuse:{мелко:"слишком мелко","много кусков":"много обрезков - убери лишние на пол или в люк","в руках":"сначала положи",контур:"контур сам себя пересекает",объёмная:"вырез - только в плоской детали",сложно:"слишком сложный рез: веди линию проще",сбой:"рез не вышел, деталь цела"},short:"мало - доведи линию до края детали",cablev:{join:"кабель - сварить концы",link:"кабель - сварить с кабелем «{with}»",цел:"кабель цел","не здесь":"разрыв не здесь"},cutv:{снять:"снять",резать:"резать",прихватить:"прихватить",сорвать:"болты сняты: сорви захватом ({F})",перерезать:"перерезать",разбить:"разбить",взорвётся:"нагреть, взорвётся",нет:"не режется",болты:"болтов осталось {n}, они светятся"},shell:"не режется",weldv:"варить",seamHere:"стык: {R} - сварка",keyR:"R",keyF:"F",touchR:"«Режим»",touchF:"«Схватить»",world:"неподвижное",tooFar:"далеко",lead:"веди резаком: линия будущего реза",release:"отпусти - разрежет по линии",poly:"отпусти - разрежет по ломаной",hole:"отпусти - вырежет отверстие",weldno:{упирается:"не варится: упирается в {B}","нет касания":"не варится: нет касания","далеко от стыка":"не варится: далеко от стыка","не тот режим":"не тот режим: {R} - рез","не варится":"это не варится",окно:"к окну не варится",дверь:"к двери не варится",люк:"к люку не варится",прижми:"прижми деталь к стене или к другой детали",сварено:"сварено",держится:"уже держится",далеко:"не варится: далеко"},holds:"держится на {k} ({n})",heavy:"тяжело: потащишь волоком",dragging:"тяжело: тащишь волоком",strain:"шов трещит: {k} %",broke:"Шов порвался",fell:"Падение с {h} м: -{d}",died:"Разбилась. Начать сначала.",exit:"Выход. Отсек пройден.",done:"Отсек пройден",doneT:"Время {t} · путь: {p}",again:"Ещё раз",route:{weld:"сварка вверх",duct:"воздуховод",power:"питание",other:"свой"},ride:"На своей ноше не стоят: отпущена",turn:"Повернуть",hint:"WASD ход · мышь взгляд · F инструмент · R рез или сварка, с ношей - повернуть · ЛКМ действие · Q бросок · E взаимодействие · любая панель снимается с четырёх болтов",dead:"нет питания",close:"E или касание: закрыть",dying:"Люк открылся. Начать сначала.",touch:"слева ход, справа взгляд, Резак - срезать болты панелей, бросок на люк - проверить его",v:{open:"Открыть",shut:"Закрыть",breaker:"Рубильник",read:"Читать",wheel:"Крутить штурвал",lift:"Платформа"}},en:{grip:"Grab",cut:"Cutter",weld:"Welder",toWeld:"Mode: cut",toCut:"Mode: weld",snap:"release: it fits back on the cut",refuse:{мелко:"too small to cut","много кусков":"too many offcuts - clear some to the floor or the hatch","в руках":"put it down first",контур:"the outline crosses itself",объёмная:"holes only in flat parts",сложно:"too complex a cut: draw a simpler line",сбой:"the cut failed, the part is intact"},short:"too short - take the line to the edge of the part",cablev:{join:"cable - weld the ends",link:"cable - weld to «{with}»",цел:"the cable is whole","не здесь":"the break is not here"},cutv:{снять:"remove",резать:"cut",прихватить:"tack",сорвать:"bolts are off: pull it with the grip ({F})",перерезать:"sever",разбить:"break",взорвётся:"heat it, it will blow",нет:"cannot be cut",болты:"bolts left {n}, they glow"},shell:"cannot be cut",weldv:"weld",seamHere:"seam: {R} to weld",keyR:"R",keyF:"F",touchR:'"Mode"',touchF:'"Grab"',world:"fixed structure",tooFar:"too far",lead:"move the cutter: the line of the cut",release:"release to cut along the line",poly:"release to cut along the path",hole:"release to cut the hole out",weldno:{упирается:"no weld: it sits inside {B}","нет касания":"no weld: not touching","далеко от стыка":"no weld: far from the seam","не тот режим":"wrong mode: {R} to cut","не варится":"cannot be welded",окно:"no weld to a window",дверь:"no weld to a door",люк:"no weld to a hatch",прижми:"press the part against a wall or another part",сварено:"welded",держится:"already held",далеко:"no weld: too far"},holds:"held by {k} ({n})",heavy:"heavy: you will drag it",dragging:"heavy: dragging",strain:"the seam is cracking: {k}%",broke:"The seam tore",fell:"Fell {h} m: -{d}",died:"The fall was fatal. Starting over.",exit:"Exit. The compartment is cleared.",done:"Compartment cleared",doneT:"Time {t} · route: {p}",again:"Again",route:{weld:"welded steps",duct:"air duct",power:"power",other:"your own"},ride:"You cannot stand on what you carry: dropped",turn:"Rotate",hint:"WASD move · mouse look · F tool · R cut or weld, rotate when carrying · LMB act · Q throw · E use · panels come off after four bolts",dead:"no power",close:"E or tap to close",dying:"The hatch opened. Starting over.",touch:"left side moves, right side looks, Cutter cuts panel bolts, throw something on a hatch to test it",v:{open:"Open",shut:"Close",breaker:"Breaker",read:"Read",wheel:"Turn the wheel",lift:"Lift"}}},cd="drift.room.hint.v1",ud="drift.mob.tut.v1";function S_(n,e,{fps:t=!1,input:i,coarse:s=!1,sim:r=null}={}){const a=ld[e]||ld.ru,l=n.createElement("div");l.id="rhud",l.innerHTML=`<div id="rx"></div><div id="rtgt"></div><div id="rbar"><i></i></div><div id="rhp"><i></i></div><div id="rtool"></div><div id="rhelp">${a.hint}</div>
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
  html,body,canvas{touch-action:none;overscroll-behavior:none}`,n.head.appendChild(o);const d=n.createElement("div");d.id="ui",n.body.appendChild(d);const h=e==="en"?w_:M_,f=(()=>{try{return localStorage}catch{return null}})(),p={getItem:v=>v===ud?"1":f?f.getItem(v):null,setItem:(v,w)=>{v!==ud&&f&&f.setItem(v,w)}},u=n.documentElement,_=()=>!!(u.requestFullscreen&&n.fullscreenEnabled&&!n.fullscreenElement),g=b_(d,v=>h[v]??v,{input:i,onPause:()=>{},onFull:()=>{const v=u.requestFullscreen&&u.requestFullscreen();v&&v.catch&&v.catch(()=>{})},store:p,sim:r});g.setFull(_()),n.addEventListener("fullscreenchange",()=>g.setFull(_()));const m=v=>{const w=v==="touch";d.classList.toggle("mob",w),l.classList.toggle("mob",w),n.documentElement.dataset.roomInput=v};if(m(i.device),i.onDevice(m),s){let v=!1;try{v=!!(f&&f.getItem(cd))}catch{}if(!v){const w=c("rhint");w.textContent=a.touch,w.hidden=!1,setTimeout(()=>{w.hidden=!0},14e3);try{f&&f.setItem(cd,"1")}catch{}}}let S=!1;const P={root:l,ui:d,touch:g,tool(v,w){c("rtool").textContent=v==="cut"?w==="weld"?a.weld:a.cut:a.grip,c("rmode").textContent=w==="weld"?a.toCut:a.toWeld,c("rmode").classList.toggle("weld",w==="weld")},onMode(v){c("rmode").addEventListener("click",v)},target(v,w,E,y){c("rtgt").classList.toggle("no",!!y);const A=v?v+(E?" · "+a.dead:w&&i.device!=="touch"?" · E: "+w.toLowerCase():""):"";c("rtgt").textContent!==A&&(c("rtgt").textContent=A)},bar(v){const w=c("rbar");w.style.display=v>0&&v<1?"block":"none",w.firstChild.style.width=Math.round(v*100)+"%"},note(v){S=!!v,c("rnote").hidden=!v,c("rnotet").textContent=v||""},get noteOpen(){return S},hp(v){c("rhp").style.display=v<99.5?"block":"none",c("rhp").firstChild.style.width=Math.max(0,v)+"%"},carry(v){P.carrying!==v&&(P.carrying=v,l.classList.toggle("carry",v))},onTurn(v){c("rturn").addEventListener("click",v)},flash(v){c("rflash").style.opacity=String(Math.min(.85,v))},msg(v){const w=c("rmsg");w.hidden=!v,w.textContent=v||""},done(v,w){const E=Math.floor(v/60),y=Math.floor(v%60);c("rdonet").textContent=a.done,c("rdones").textContent=a.doneT.replace("{t}",E+":"+String(y).padStart(2,"0")).replace("{p}",a.route[w]||a.route.other),c("rdone").hidden=!1},fps(v){c("rfps").textContent=v},L:a};return c("rnote").addEventListener("click",()=>P.note("")),c("rdoneb").addEventListener("click",()=>location.reload()),P}const dd={ru:{flight:"пролёт трапа",gallery:"пол галереи",rail:"перила галереи",stairstub:"остаток трапа",coldbox:"холодильная камера",grille:"решётка воздуховода",outerwall:"внешний лист",ductlamp:"аварийный огонь",lift:"грузовая платформа",button:"кнопка платформы",wheel:"штурвал гермодвери",hermetic:"гермодверь",duct:"воздуховод",ductwall:"стенка воздуховода",outersheet:"внешний лист",wall:"обшивка",floor:"пол",ceil:"потолок",stub:"обшивка тамбура",door:"дверь",glass:"окно",breaker:"щиток",screen:"табло",note:"записка",cabinet:"каркас шкафа",shelf:"стеллаж",pipe:"труба",crate:"ящик",crateL:"большой ящик",tank:"баллон",top:"столешница",leg:"ножка стола",rod:"обрезок ножки",monitor:"табло",shard:"осколок",pad:"утеплитель",tube:"труба",tray:"кабельный лоток",jbox:"распредкоробка",truss:"несущий каркас",gate:"рама шлюза",tileW:"панель стены",tileF:"панель пола",tileC:"панель потолка",hull:"внешняя обшивка",hullBolt:"болт внешней обшивки",leaf:"дверца шкафа",side:"стенка шкафа",pallet:"поддон",plate:"снятая панель",plank:"полка",sheet:"лист обшивки",scrap:"обломок",piece:"{s}, кусок",frame:"{s}, каркас",hatch:"люк {n}",bolt:"болт панели",panel:"панель",vent:"вентрешётка",ventBolt:"винт решётки",cable:"кабель"},en:{flight:"stair flight",gallery:"gallery deck",rail:"gallery rail",stairstub:"stair remains",coldbox:"cold chamber",grille:"duct grille",outerwall:"outer skin",ductlamp:"emergency light",lift:"cargo lift",button:"lift button",wheel:"blast door wheel",hermetic:"blast door",duct:"air duct",ductwall:"duct wall",outersheet:"outer skin",wall:"plating",floor:"floor",ceil:"ceiling",stub:"passage plating",door:"door",glass:"window",breaker:"breaker",screen:"screen",note:"note",cabinet:"cabinet frame",shelf:"rack",pipe:"pipe",crate:"crate",crateL:"large crate",tank:"gas tank",top:"table top",leg:"table leg",rod:"rod offcut",monitor:"screen",shard:"shard",pad:"insulation",tube:"pipe",tray:"cable tray",jbox:"junction box",truss:"load-bearing frame",gate:"gate frame",tileW:"wall panel",tileF:"floor panel",tileC:"ceiling panel",hull:"outer plating",hullBolt:"outer plating bolt",leaf:"cabinet door",side:"cabinet wall",pallet:"pallet",plate:"loose panel",plank:"shelf",sheet:"plating sheet",scrap:"scrap",piece:"{s}, piece",frame:"{s}, frame",hatch:"hatch {n}",bolt:"panel bolt",panel:"panel",vent:"vent grille",ventBolt:"grille screw",cable:"cable"}},Uo={ru:{hinge:"петля",rivet:"заклёпка",weld:"крепление",dowel:"крепление",seam:"шов",rail:"рельс",clip:"хомут",mount:"болт кронштейна",many:{hinge:"петлях",rivet:"заклёпках",weld:"креплениях",dowel:"креплениях",seam:"шве",rail:"рельсе",clip:"хомутах",mount:"болтах кронштейна"}},en:{hinge:"hinge",rivet:"rivet",weld:"fastening",dowel:"fastening",seam:"seam",rail:"rail",clip:"clip",mount:"bracket bolt",many:{hinge:"hinges",rivet:"rivets",weld:"fastenings",dowel:"fastenings",seam:"the seam",rail:"the rail",clip:"clips",mount:"bracket bolts"}}};function E_(n,e,t,i,s){if(!i)return"";const r=dd[t]||dd.ru,a=l=>{const c=((e.texts||{})[t]||{})["name."+l];return typeof c=="string"?c:""};if(i.kind==="hatch")return a(i.id)||r.hatch.replace("{n}",String(i.number));if((i.kind==="bolt"||i.kind==="plate")&&/^t[wesnfc]\d/.test(i.id)){const l=i.id.endsWith(".hull"),c=i.id[1];return i.kind==="bolt"?l?r.hullBolt:r.bolt:l?r.hull:c==="f"?r.tileF:c==="c"?r.tileC:r.tileW}if(i.kind==="bolt"||i.kind==="plate"){const l=n.panels.find(o=>o.id===i.id),c=l&&l.panel==="vent";return i.kind==="bolt"?c?r.ventBolt:r.bolt:a(i.id)||(c?r.vent:r.panel)}if(i.kind==="cable")return a(i.id)||r.cable;if(i.kind==="note")return a(i.id)||r.note;if(i.kind==="part"){const l=String(i.id).split("#")[0],c=s&&s.get(i.id)==="door"?n.parts.find(d=>d.id===l):null,o=a(l)||c&&a(c.prefab)||r[s&&s.get(i.id)]||"";return o&&l!==i.id?r.piece.replace("{s}",o):o}return i.kind==="static"&&i.box&&i.box.kind==="cabinet"?a(i.id)?r.frame.replace("{s}",a(i.id)):r.cabinet:i.kind==="static"&&i.box&&i.box.kind==="door"&&n.doors.some(l=>l.id===i.box.door&&l.kind==="hermetic")?a(i.id)||r.hermetic:i.kind==="static"&&(a(i.id)||r[i.box?i.box.kind:""])||""}const T_=["ring.sec07.coldstore"],Mf=["panel_off","bolt_cut","joint_cut","split","part_free","cable_cut","cable_weld","weld","plate_welded","panel_weld","panel_seat","door_welded","grab","drop","turn","lift_go","lift_blocked","lift_dead","door_wheel","door_open","door_dead","hull_off","sealed","death","hatch_open","breaker","explode","window_broken","cut_refused","note_take","read"],ir={stall:180,stalls:4,seq:48,lift:1.5,duct:4,up:.25},A_=new Set(["bolt_cut","joint_cut","split","cable_cut"]),R_=new Set(["weld","cable_weld","plate_welded","panel_weld","door_welded"]),C_=new Set(Mf.filter(n=>!["grab","drop","turn","read","note_take","cut_refused","door_dead","lift_dead","lift_blocked"].includes(n)));function P_({C:n,S:e,lifts:t=null,mut:i=new Set}){const s=!!(n&&n.climb&&Array.isArray(n.climb.paths)),r=s&&T_.includes(n.id),a=s&&n.portals.find(xe=>xe.id===n.climb.exit),l=s&&n.statics.find(xe=>xe.kind==="gallery"),c=s?l?l.y1:a&&a.y0||0:0,o=s&&n.voids||[];let d=0,h=0,f=-99,p=-99,u=!1,_="",g=0,m=0,S=0,P=0,v=0,w=0,E=0,y=null,A=!1;const D=[],I=[],O=new Uint32Array(201),z=(xe,Ue)=>Ue.x>xe.x0&&Ue.x<xe.x1&&Ue.z>xe.z0&&Ue.z<xe.z1&&Ue.y+.3>xe.y0&&Ue.y<xe.y1,Y=xe=>{if(!t)return!1;for(const Ue of t.values()){const de=Ue.pt.p,Fe=Ue.pt.h;if(xe.x>de[0]-Fe[0]-.1&&xe.x<de[0]+Fe[0]+.1&&xe.z>de[2]-Fe[2]-.1&&xe.z<de[2]+Fe[2]+.1&&Math.abs(xe.y-(Ue.y+Fe[1]))<.2)return!0}return!1},F=()=>i.has("telpath")?"other":d-f<ir.lift?"power":d-p<ir.duct?"duct":g>0?"weld":"other";function K(xe){const Ue=xe.kind;if(A_.has(Ue)&&m++,R_.has(Ue)&&g++,Ue==="hull_off"&&S++,Ue==="sealed"&&P++,Ue==="death"&&v++,C_.has(Ue)&&te(),!Mf.includes(Ue))return;const de=I[I.length-1];de&&de[0]===Ue?de[1]++:(I.push([Ue,1]),I.length>ir.seq&&I.shift())}function te(){E=d,y=null}function ee(xe,Ue,de){if(!s||A)return;d+=xe,de>0&&O[Math.min(200,Math.round(de))]++;const Fe=e.evN||0;if(Fe>h){const We=e.events.slice(-Math.min(Fe-h,e.events.length));h=Fe;for(const Xe of We)K(Xe)}if(!Ue)return;Y(Ue)&&(f=d),o.some(We=>z(We,Ue))&&(p=d);const He=Ue.y>c-ir.up;if(He&&!u&&(_=F()),u=He,Ue.y>w+.3&&(w=Ue.y,te()),d-E>=ir.stall&&(!y&&D.length<ir.stalls&&(y=[Math.round(Ue.x*10),Math.round(Ue.y*10),Math.round(Ue.z*10),0],D.push(y)),y&&(y[3]=Math.min(86400,Math.round(d-E)))),e.exit)return be("exit")}function Ie(){let xe=0;for(const de of O)xe+=de;if(!xe)return 0;let Ue=0;for(let de=0;de<=200;de++)if(Ue+=O[de],Ue>=.95*xe)return de;return 200}function ae(xe){const Ue={v:1,room:n.id,path:xe,sec:Math.min(86400,Math.round(d)),cuts:Math.min(1e5,m),welds:Math.min(1e5,g),breaches:Math.min(1e3,S),seals:Math.min(1e3,P),deaths:Math.min(1e3,v),fp95:Ie(),stalls:D.map(de=>de.slice())};return xe==="other"&&(Ue.seq=I.map(([de,Fe])=>Fe>1?`${de}*${Math.min(9999,Fe)}`:de).join(",")),Ue}let Me=null;function be(xe){if(!s||A||xe!=="exit"&&d<5)return null;A=!0;const Ue=ae(xe==="exit"?_||F():"none");return Me&&Me(Ue,xe),Ue}return{on:s,known:r,frame:ee,packet:ae,finish:be,get sent(){return A},set onSend(xe){Me=xe},path:()=>_}}function L_({cfg:n,dev:e,tier:t,send:i=null}){const s=String(n&&n.api||"").replace(/\/+$/,""),r=String(n&&n.bot||"");return!s||!r?null:(a,l)=>{const c=JSON.stringify({...a,bot:r,dev:e,tier:t});if(i)return i(s+"/drift/rev",c);try{l!=="exit"&&navigator.sendBeacon?navigator.sendBeacon(s+"/drift/rev",c):fetch(s+"/drift/rev",{method:"POST",body:c,keepalive:!0}).catch(()=>{})}catch{}return!0}}var ol={api:"https://rtc.harma.cc",bot:"theundertaker_test_bot",flavor:"test",url:"https://hara-apps.github.io/drift-test/",net:"https://net.harma.cc",ver:"6cfcce7"};function I_(n=typeof location<"u"?location:null){const e=typeof ol<"u"&&ol?{...ol}:{api:"",bot:"",flavor:"none"};try{if(n&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname)){const t=new URLSearchParams(n.search);t.get("api")&&(e.api=t.get("api")),t.get("bot")&&(e.bot=t.get("bot"))}}catch{}return e.api=String(e.api||"").replace(/\/+$/,""),e}function D_(n=typeof location<"u"?location:null,{bench:e=!1,game:t=!0}={}){if(!t||!n)return!1;let i=!1;try{i=new URLSearchParams(n.search).has("api")}catch{i=!1}return/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname||"")||e?i:!0}const fd=["всё","без теней","без постобработки","простой шейдер","без света комнаты","всё снова"];async function z_(n){const{renderer:e,scene:t,post:i,el:s}=n,r=e.getContext(),a=new Uint8Array(4),l=E=>new Promise(y=>setTimeout(y,E)),c=(E,y)=>{y(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,a);const A=[];for(let D=0;D<E;D++){const I=performance.now();y(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,a),A.push(performance.now()-I)}return A.sort((D,I)=>D-I),A[A.length>>1]},o=new gs({color:8421504}),d=n.lights.filter(E=>E.castShadow),h=n.lights.map(E=>[E,E.visible]),f=E=>{for(const y of d)y.castShadow=E!=="без теней";t.overrideMaterial=E==="простой шейдер"?o:null;for(const[y,A]of h)y.visible=E==="без света комнаты"?!1:A;for(const y of d)y.shadow&&(y.shadow.needsUpdate=!0)},p=E=>()=>{for(const y of d)y.shadow&&(y.shadow.needsUpdate=!0);E==="без постобработки"?(e.setRenderTarget(null),e.clear(),e.render(t,n.camera)):n.renderScene()},u=[1,1.5,2].filter(E=>E<=Math.max(1,n.dprMax)+1e-6),_=[],g=n.views.length*u.length*fd.length,m=E=>{s.textContent=E};for(const E of n.views)for(const y of u){e.setPixelRatio(y),e.setSize(innerWidth,innerHeight),i&&i.resize&&i.resize(),n.pose(E);for(const A of fd){f(A),await l(30);const D=c(n.frames||15,p(A));_.push([E,y,A,D]),m(`ЗАМЕР ${_.length}/${g}
`+_.slice(-6).map(I=>`${I[0]}  ${I[1]}  ${I[2]}  ${I[3].toFixed(1)}`).join(`
`))}}f("всё");const S=r.getExtension("WEBGL_debug_renderer_info"),v=`ЗАМЕР КАДРА КОМНАТЫ (мс, без синхронизации с экраном; 16,7 мс = 60 к/с)
${S?r.getParameter(S.UNMASKED_RENDERER_WEBGL):r.getParameter(r.VERSION)}
экран ${innerWidth}x${innerHeight}, devicePixelRatio ${devicePixelRatio}, комната ${n.roomId}, уровень ${n.tier}
`+_.map(([E,y,A,D])=>`${String(E).padEnd(6)} dpr ${String(y).padEnd(3)} ${A.padEnd(20)} ${D.toFixed(1).padStart(6)}`).join(`
`)+`

Скопируйте этот текст или сделайте снимок экрана.`;document.documentElement.dataset.roomProbe=JSON.stringify(_),m(v);const w=document.createElement("button");return w.textContent="Скопировать таблицу",w.style.cssText="position:fixed;left:8px;bottom:40px;padding:8px 14px;font:14px system-ui;background:#05090d;color:#dfe6ee;border:1px solid #84cbcd;border-radius:5px;z-index:10",w.onclick=async()=>{try{await navigator.clipboard.writeText(v),w.textContent="Скопировано"}catch{const E=document.createElement("textarea");E.value=v,document.body.appendChild(E),E.select();try{document.execCommand("copy"),w.textContent="Скопировано"}catch{w.textContent="Выделите текст"}E.remove()}},document.body.appendChild(w),_}const hd={g:14,gBody:9.8,jumpH:1.15,stand:1.3,crouch:.72,eye:1.2,eyeCrouch:.66,step:.28,ledge:.12,crouchSpeed:.5,crawl:Qa.body,eyeCrawl:Qa.eye,crawlSpeed:Qa.speed,squeeze:3},pd=Object.assign({"../rooms/ring.sec07.coldstore.json":()=>zr(()=>import("./ring.sec07.coldstore-BGNzCitf.js"),[],import.meta.url),"../rooms/ring.sec07.corridor.json":()=>zr(()=>import("./ring.sec07.corridor-L7GKCMCB.js"),[],import.meta.url),"../rooms/ring.sec07.galley.json":()=>zr(()=>import("./ring.sec07.galley-DmIsS2DK.js"),[],import.meta.url),"../rooms/ring.sec07.shaft.json":()=>zr(()=>import("./ring.sec07.shaft-BROt9FpV.js"),[],import.meta.url)}),mn=new URLSearchParams(location.search),Ji=document.documentElement,k_=mn.get("room")||"ring.sec07.galley",ds=mn.get("lang")==="en"?"en":"ru",md=mn.get("fps")==="1",Or=mn.get("bench")==="1",gd=mn.get("probe")==="1"&&!Or,Fo=mn.get("phys")==="box"?"box":"rapier",Qo=mn.get("touch")==="1"||mn.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches,fs=["high","medium","lite"].includes(mn.get("q"))?mn.get("q"):Qo?"lite":"high",N_=Math.max(0,Math.min(200,parseInt(mn.get("pieces")||"0",10)||0)),U_={high:2,medium:1.5,lite:1},F_=Math.max(0,Math.min(5e3,parseInt(mn.get("seam")||"0",10)||0)),Oo=(mn.get("fall")||"").split(",").map(Number),O_=Oo.length===2&&Oo.every(Number.isFinite)?{safe:Oo[0],perM:Oo[1]}:null,Xi=new Set((mn.get("mut")||"").split(",").filter(Boolean));Ji.dataset.room="loading";const B_=n=>{Ji.dataset.room="error",Ji.dataset.roomError=String(n&&n.message||n);const e=document.getElementById("err");e&&(e.hidden=!1,e.textContent="Комната не загрузилась: "+Ji.dataset.roomError),console.error(n)};async function H_(n){const e=`../rooms/${n}.json`;if(!pd[e])throw new Error("нет комнаты "+n);const t=await pd[e]();return JSON.parse(JSON.stringify(t.default||t))}async function G_(){const n=document.createElement("canvas");document.body.appendChild(n);const e=new dv({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Or}),t={lost:0,restored:0};n.addEventListener("webglcontextlost",V=>{t.lost++,Ji.dataset.roomGlLost=String(t.lost),V.preventDefault()}),n.addEventListener("webglcontextrestored",()=>{t.restored++}),e.shadowMap.enabled=!0,e.shadowMap.type=Br,e.toneMapping=ki,e.autoClear=!1,e.info.autoReset=!1;const i={...Qv[fs]},s=fs==="lite"?Math.min(devicePixelRatio,1.5)*.8:Math.min(devicePixelRatio,2);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight);const r=new Bd;r.fog=new mc(724242,.012);const a=new jr(e),l=a.fromScene(new fv,.04).texture;a.dispose(),r.environment=Xi.has("dark")?null:l,r.environmentIntensity=.06;const c=new hp(16763024,2365970,Xi.has("dark")?0:.2);r.add(c);const o=new Jn(70,innerWidth/innerHeight,.05,200);r.add(o);const d=jv(e,r,o,null);d.configure({msaa:i.msaa,bloom:i.bloom,hdr:i.hdr,prepass:!1,ldr:!1}),d.uniforms.uTint.value.set(1.05,1,.93);const h=i1({coarse:Qo});s1(window,document,h);const f=(mn.get("sa")||"").split(",").map(Number),p=S_(document,ds,{fps:md,input:h,coarse:Qo,sim:f.length===4&&f.every(Number.isFinite)?f:null});Or&&mn.get("hud")!=="1"&&(p.root.style.display="none",p.ui.style.display="none");let u=null,_=null,g=null,m=0;async function S(V,Z=null){const L=performance.now(),C=E1(V);if(C.length)throw new Error("схема: "+C.slice(0,3).map($=>$.path+" "+$.msg).join("; "));const J=x1(V),[Se,fe,Le]=J.size,Ne={x0:-2.4,x1:Se+2.4,z0:-2.4,z1:Le+2.4,h:fe},Ee=await O1(Fo,{bounds:Ne,bind:!1});pf({PH:hd,playerR:_n.r,spawn:{x:J.spawn.x,z:J.spawn.z,yaw:J.spawn.yaw,pitch:0},speed:3.2,boundsAt:()=>Ne,placeAt:()=>!0,roomHeight:()=>fe});const De=u_(J,V,Ee,{mut:Xi,pieces:N_,seam:F_,fall:O_,pieceScale:U_[fs]||1}),R=v_(J,V,{scene:r,lang:ds,mut:Xi,tier:Xi.has("dark")?{...i,spots:0,points:0}:i});Xi.has("dark")&&R.darken(),R.hide((mn.get("hide")||"").split(",").filter(Boolean));const T=Hv(J.spawn.x,J.spawn.z);T.yaw=J.spawn.yaw,T.pitch=-.08,T.respawn=()=>{T.x=J.spawn.x,T.z=J.spawn.z,T.y=0,T.vy=0,T.yaw=J.spawn.yaw},Z&&De.restore(Z);const H=performance.now()-L;return{room:V,C:J,phys:Ee,sys:De,view:R,pl:T,buildMs:H}}function P(){u&&(u.view.dispose(),u.phys.dispose(),u=null)}let v="grip",w=null;const E=l1();p.tool(v);let y="cut";const A=V=>{y=V,p.tool(v,y)},D=()=>{if(u&&v==="grip"&&u.sys.S.held){u.sys.turnHeld(u.pl);return}v!=="cut"&&(v="cut"),A(y==="cut"?"weld":"cut")};p.onMode(()=>A(y==="cut"?"weld":"cut")),p.onTurn(()=>{u&&u.sys.turnHeld(u.pl)});const I={press:new Set,fire:!1,rmb:!1},O=(V,Z)=>{u&&(u.pl.yaw-=V*.0022,u.pl.pitch=Math.max(-1.45,Math.min(1.45,u.pl.pitch-Z*.0022)))};addEventListener("keydown",V=>{V.repeat||(h.setDevice("kbm"),h.keyDown(V.code),V.code==="KeyR"&&D(),["Space","KeyQ","KeyF","KeyE"].includes(V.code)&&V.preventDefault())}),addEventListener("keyup",V=>h.keyUp(V.code)),addEventListener("pointermove",V=>{V.pointerType==="mouse"&&(V.movementX||V.movementY)&&h.setDevice("kbm")},{passive:!0}),n.addEventListener("mousedown",V=>{if(h.device!=="touch"){if(p.noteOpen){p.note("");return}if(document.pointerLockElement!==n){try{const Z=n.requestPointerLock();Z&&Z.catch&&Z.catch(()=>{})}catch{}return}V.button===0&&(I.fire=!0,I.press.add("fire")),V.button===2&&(I.press.add("throw"),I.rmb=!0)}}),addEventListener("mouseup",V=>{V.button===0&&(I.fire=!1),V.button===2&&(I.rmb=!1)}),addEventListener("blur",()=>{I.fire=!1,I.rmb=!1}),addEventListener("contextmenu",V=>V.preventDefault()),addEventListener("mousemove",V=>{document.pointerLockElement===n&&O(V.movementX,V.movementY)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),d.resize()});const z=V=>[V.x,V.y+V.eye,V.z],Y=V=>{const Z=Math.cos(V.pitch);return[-Math.sin(V.yaw)*Z,Math.sin(V.pitch),-Math.cos(V.yaw)*Z]},F=V=>E_(u.C,u.room,ds,V,u.sys.S.partKind);function K(V,Z,L){const{sys:C}=u,J=C.S,Se=p.L,fe=F(V);if(J.drag)return{text:Se.dragging};if(J.held&&C.cutter.snapPose(J.held))return{text:Se.snap};const Le=!!(V&&V.kind==="static"&&V.box&&["truss","gate"].includes(V.box.kind));if(v==="grip"){const R=!J.held&&!J.noteHeld?C.grabInfo(V):null;return Le?{text:`${fe} - ${Se.shell}`,no:!0}:R?R.why==="тяжело"?{text:`${fe} · ${Se.heavy}`}:{text:`${fe} · ${Se.holds.replace("{k}",Uo[ds].many[R.kind]||Uo[ds].many.weld).replace("{n}",R.n)}`,no:!0}:{text:fe}}if(J.strain&&J.t-J.strain.t<.4)return{text:Se.strain.replace("{k}",Math.round(J.strain.k*100)),no:!0};if(J.stroke&&I.fire&&y==="cut"){const R=J.stroke,T=F({kind:"part",id:R.id});return R.why?{text:`${T} · ${Se.refuse[R.why]||R.why}`,no:!0}:R.ok?{text:`${T} · ${R.kind==="loop"?Se.hole:R.kind==="open"?Se.poly:Se.release}`}:{text:`${T} · ${R.t>.45?Se.short:Se.lead}`,no:R.t>.45}}if(!V&&!(y==="weld"&&J.held)){const R=C.aim(Z,L,6);return R&&R.kind==="part"?{text:`${F(R)} · ${y==="weld"?Se.weldno.далеко:Se.tooFar}`,no:!0}:{text:""}}if(y==="weld"&&V&&V.kind==="cable"){const R=C.cableInfo(V);return R.why?{text:`${fe} · ${Se.cablev[R.why]}`,no:!0}:{text:R.verb==="join"?Se.cablev.join:Se.cablev.link.replace("{with}",F({kind:"cable",id:R.with}))}}if(y==="weld"&&!(V&&V.kind==="plate"&&V.seated)){const R=C.cutter.weldInfo(V);return R.why?{text:`${J.held?F({kind:"part",id:J.held}):fe} · ${(Se.weldno[R.why]||R.why).replace("{B}",R.into?F({kind:"part",id:R.into}):"")}`,no:!R.done}:{text:`${F({kind:"part",id:R.id})} + ${R.with==="world"?R.box&&F({kind:"static",id:R.box.prefab||R.box.id,box:R.box})||Se.world:F({kind:"part",id:R.with})} - ${Se.weldv}`}}if(J.refused&&J.t-J.refused.t<1.2&&I.fire)return{text:`${fe} · ${Se.refuse[J.refused.why]}`,no:!0};const Ne=C.cutInfo(V);if(!Ne)return{text:fe};if(Ne.j)return{text:`${Uo[ds][C.cutter.jointKind(Ne.j)]||Uo[ds].weld} - ${Se.cutv[Ne.verb]}`};if(Ne.verb==="нет")return{text:`${fe} ${Le?"-":"·"} ${Ne.shell?Se.shell:Se.cutv.нет}`,no:!0};if(Ne.verb==="болты")return{text:`${fe} · ${Se.cutv.болты.replace("{n}",Ne.n)}`};const Ee=Ne.verb==="резать"&&V.kind==="part"?C.cutter.weldInfo(V):null,De=Ee&&!Ee.why&&Ee.with!=="world"&&Math.hypot(...Ee.at.map((R,T)=>R-V.at[T]))<.05;return{text:`${fe} - ${Se.cutv[Ne.verb]}${De?" · "+Se.seamHere:""}`}}function te(V){if(v!=="cut"||y!=="cut"||!V)return[];const{sys:Z}=u,L=[];if(V.kind==="bolt"||V.kind==="plate"){const C=Z.panels.view(V.id);if(C.plate==="on"&&!C.seated)for(let J=0;J<4;J++)C.bolts[J]||L.push({at:Z.boltAt(V.id,J),hot:V.kind==="bolt"?V.i===J:J===C.bolts.findIndex(Se=>!Se)})}else if(V.kind==="part"){const C=Z.cutter.nearJoint(V.id,V.at);for(const J of Z.cutter.jointsOf(V.id))if(Z.cutter.jointKind(J)!=="seam"||J===C)for(const Se of Z.cutter.spots(J))L.push({at:Se,hot:J===C})}return L}let ee="grip",Ie={text:""},ae="",Me=-1;const be=V=>{const Z=u.sys.usable(V);return Z?p.L.v[Z]:""},xe={frame:[],phys:[],gap:[]},Ue=(V,Z)=>{V.push(Z),V.length>240&&V.shift()},de=V=>{if(!V.length)return 0;const Z=V.slice().sort((L,C)=>L-C);return Z[Math.floor(.95*(Z.length-1))]},Fe=8,He={cut:null,blast:null};let We=0;function Xe(V,Z){const L=u.sys.S;for(;We<L.evN;We++){const C=L.events[L.events.length-(L.evN-We)];if(!C)continue;const J=C.kind==="explode"?"blast":C.kind==="joint_cut"||C.kind==="split"?"cut":"";J&&(He[J]={until:L.t+Fe,f:He[J]&&L.t<He[J].until?He[J].f:[],p:He[J]&&L.t<He[J].until?He[J].p:[]})}for(const C of Object.values(He))C&&L.t<C.until&&C.f.length<2e3&&(C.f.push(V),C.p.push(Z))}let Ze=0,ft=-9;const Ye=V=>{p.msg(V),ft=u.sys.S.t};function pt(){const V=u.sys.S,Z=p.L;for(Ze>V.evN&&(Ze=0);Ze<V.evN;Ze++){const L=V.events[V.events.length-(V.evN-Ze)];L&&(L.kind==="seam_broke"?Ye(Z.broke):L.kind==="fall"?Ye(Z.fell.replace("{h}",L.h.toFixed(1)).replace("{d}",L.dmg)):L.kind==="death"?Ye(L.cause==="fall"?Z.died:Z.dying):L.kind==="exit"?_?p.done(V.t,_.path()||"other"):Ye(Z.exit):L.kind==="ride_off"?Ye(Z.ride):L.kind==="cut_short"&&!L.why?Ye(Z.short):L.kind==="cut_refused"?Ye(Z.refuse[L.why]||L.why):L.kind==="cut_error"&&Ye(Z.refuse.сбой))}ft>-5&&(V.t-ft>2.5||V.t<ft)&&(p.msg(""),ft=-9),p.hp(V.hp),p.carry(!!V.held&&!V.drag)}function st(V){if(!u)return;const{sys:Z,pl:L}=u;h.frame(I,O),E.sense(I),p.noteOpen&&((I.press.has("e")||I.fireNew)&&p.note(""),I.press.clear(),I.fire=!1);for(const ve of E.modes(I,v))v=ve,p.tool(v,y);L.input.forward=I.fwd||0,L.input.strafe=I.strafe||0,L.input.jump=I.press.has("jump"),L.input.crouch=!!I.crouch,L.input.crawl=!!I.crawl;const C=Z.burden(),J=Z.S.stun>0;L.speed=(I.run?5.2:3.2)*C.speed*(J?.25:1),L.jumpH=hd.jumpH*C.jump,J&&(L.input.jump=!1),ot(V);const Se=z(L),fe=Y(L);if(w=v!=="cut"?Z.aimGrip(Se,fe,2.3):y==="weld"?Z.aimWeld(Se,fe,2.6):Z.aim(Se,fe,2.6),I.press.has("e")&&Z.use(w)==="запись"){const ue=u.C.prefabOf[w.id];p.note((u.room.texts[ds]||u.room.texts.ru)[ue.text])}const Le=E.grip(I,{able:v==="grip"&&!p.noteOpen,holding:!!(Z.S.held||Z.S.noteHeld),t:Z.S.t});I.fireNew&&(ee=v);const Ne=()=>Z.S.noteHeld?Z.notes.stick(w,fe):Z.drop();Le==="take"?Z.grab(w)&&E.took(Z.S.t):Le==="drop"&&ee==="grip"&&Ne();const Ee=E.throw(I,{holding:!!(Z.S.held||Z.S.noteHeld),t:Z.S.t});Ee&&(Z.S.noteHeld?Ne():Z.throwHeld(fe,Ee)),Z.S.firing=E.cutting(I,v)&&y==="cut";const De=E.cutting(I,v)&&(w||y==="weld"&&Z.S.held)?Z.cut(w,V,{o:Se,d:fe},y):"",R=Z.step(V,L);_&&_.frame(V,L,m),Ue(xe.phys,R),pt(),I.press.clear();const T=!!(w&&Z.doorOf(w)&&!Z.isOn(Z.doorOf(w))),H=F(w),$=be(w),j=Z.canGrab(w),me=[w&&w.kind+w.id+(w.i??""),v,y,Z.S.held,Z.S.drag].join("|");return(me!==ae||Z.S.t-Me>.1||Z.S.t<Me)&&(Ie=K(w,Se,fe),ae=me,Me=Z.S.t),p.target(Ie.text.replace(/\{([RF])\}/g,(ve,ue)=>p.L[(h.device==="touch"?"touch":"key")+ue]),$,T,Ie.no),u.view.marks(te(w)),p.touch.update({act:$?"e":j?"grip":w&&Z.canCut(w)?"cut":"",text:$||(j?H:""),hold:!1,ring:0,held:!!(Z.S.held||Z.S.noteHeld),ladder:!1,heat:0,over:!1,kickCd:0,slow:w&&w.kind==="bolt"?.55:1,hp:1}),p.bar(De?Z.S.stroke?Z.S.stroke.prog:Z.progress(w):0),p.flash(Z.S.flash),R}function ot(V){const{sys:Z,pl:L}=u,C=Z.playerCol(L);if(Gv(L,C.col,V,C.extra,C.soft),L.kx||L.kz){const J=L.x,Se=L.z;L.x+=L.kx*V,L.z+=L.kz*V,la(L,J,Se,[C.col.boxes,C.extra],[],_n.r,fe=>fe.y1>L.y+_n.step&&fe.y0<L.y+L.h),L.kx*=Math.pow(.05,V),L.kz*=Math.pow(.05,V)}}function mt(V){if(!u)return;const{pl:Z,view:L}=u,C=z(Z);return Zn(C[0],C[1],C[2],o.position),Ps(C[2],o.quaternion).multiply(new bn().setFromEuler(new In(Z.pitch,Z.yaw,0,"YXZ"))),L.update(u.sys,V,C,Z),e.info.reset(),d.render(),e.info.render}function Dt(){const V=u.sys.S,Z=V.last,L=V.work;let C="";return Z&&(C+=`
последнее: ${Z.what} · ${F({kind:"part",id:Z.id})||Z.id} (${Z.id})${Z.pts?` · точек ${Z.pts}`:""}${Z.cells?`, ячеек ${Z.cells}`:""} -> ${Z.out||"?"} · ${Z.ms} мс, шагов ${Z.n} · ${(V.t-Z.t).toFixed(0)} с назад`),L&&L.ms>8&&(C+=`
расчёт: ${L.what} ${L.ms.toFixed(1)} мс, шагов ${L.n}`),kt.n&&(C+=`
ошибка кадра (${kt.n}): ${kt.msg}`),C}const kt={n:0,msg:""},wt=V=>{kt.n++,kt.msg=String(V&&V.message||V).slice(0,120),Ji.dataset.roomFault=kt.n,kt.n<5&&console.error("[room] кадр:",V)};let jt=0,Ge=0,Ke=0,at=0;function ct(V){if(Ge++,V-jt<500)return;Ke=Ge*1e3/(V-jt),Ge=0,jt=V;const Z=u.phys.stats(),L=u.view.stats(),C=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" МБ":"н/д",J=(fe,Le)=>{const Ne=He[fe];return Ne&&Ne.f.length?`
после ${Le} (${Fe} с): кадр p95 ${de(Ne.f).toFixed(1)}, худший ${Math.max(...Ne.f).toFixed(1)} мс; физика p95 ${de(Ne.p).toFixed(2)}, худший ${Math.max(...Ne.p).toFixed(2)} мс`:""},Se=`${u.room.id} · ${Fo} · ${fs}
кадр ${Ke.toFixed(0)} к/с, p95 ${de(xe.frame).toFixed(1)} мс · физика p95 ${de(xe.phys).toFixed(2)} мс
тела: не спят ${Z.awake}, спят ${Z.asleep} из ${Z.total} · куски ${u.sys.S.pieces.size} (ячеек ${u.sys.cutter.cellCount()}), запас ${u.sys.cutter.load().toFixed(1)} из ${u.sys.cutter.cap}, слито ${u.sys.S.merged.length}${Dt()}
вызовы ${at}, треуг. ${L.tris}, память ${C}, геом. ${e.info.memory.geometries}, текст. ${e.info.memory.textures}
кадр в кадр p95 ${de(xe.gap).toFixed(1)} мс, экран ${innerWidth}x${innerHeight} x${devicePixelRatio.toFixed(2)}${J("cut","реза")}${J("blast","взрыва")}`;p.fps(Se),Ji.dataset.roomFps=Ke.toFixed(1)}const ne=mn.get("src");u=await S(ne&&/^[a-z0-9_./-]+\.json$/i.test(ne)&&!ne.includes("..")?await(await fetch(ne,{cache:"no-store"})).json():await H_(k_));{const V=P_({C:u.C,S:u.sys.S,lifts:u.sys.lifts||null,mut:Xi}),Z=V.known&&!Xi.has("notel")&&D_(location,{bench:Or})&&L_({cfg:I_(),dev:Qo?"touch":"pc",tier:fs});V.on&&(_=V,_.onSend=(L,C)=>{g=L,Z&&Z(L,C)},Z&&addEventListener("pagehide",()=>_.finish("leave"))),Ji.dataset.roomTel=_?Z?"on":"local":"off"}p.note("");let Nt=performance.now(),ut=Nt,lt=0;if(!Or&&!gd){const V=Z=>{const L=!Xi.has("noloopguard");L&&requestAnimationFrame(V);const C=Math.min(.05,(Z-Nt)/1e3);Nt=Z;const J=performance.now();Ue(xe.gap,Z-ut),ut=Z;let Se=0;try{Se=st(C),lt+=C;const Le=mt(lt);at=Le?Le.calls:0}catch(Le){if(!L)throw Le;wt(Le)}const fe=performance.now()-J;if(Ue(xe.frame,fe),Xe(fe,Se||0),m=fe,md)try{ct(Z)}catch(Le){wt(Le)}L||requestAnimationFrame(V)};requestAnimationFrame(V)}const qe=1/60,Mt={get id(){return u&&u.room.id},tel(){return _?{path:_.path(),sent:g,now:_.packet(_.path()||"none")}:null},state(){const V=u.sys.S;return{id:u.room.id,phys:Fo,tier:fs,t:+V.t.toFixed(2),player:{x:+u.pl.x.toFixed(3),y:+u.pl.y.toFixed(3),ground:u.pl.ground,z:+u.pl.z.toFixed(3),yaw:+u.pl.yaw.toFixed(3),pitch:+u.pl.pitch.toFixed(3),crouch:!!u.pl.crouch,crawl:!!u.pl.crawl,eye:+u.pl.eye.toFixed(3)},tool:v,held:V.held,target:w&&{kind:w.kind,id:w.id},lit:u.C.lights.map(Z=>[Z.id,u.sys.isOn(Z.id)]),joints:[...V.joints.keys()],cables:[...V.cablesCut],windows:[...V.windows].map(([Z,L])=>[Z,L.broken]),p:+V.p.toFixed(3),doors:[...V.doors].map(([Z,L])=>[Z,+L.open.toFixed(2)]),hp:+V.hp.toFixed(1),stun:+V.stun.toFixed(2),exit:V.exit,anchored:[...V.anchored],strain:V.strain,pieces:[...V.pieces.keys()],merged:V.merged.map(Z=>Z.id),noteHeld:V.noteHeld,notes:[...V.notes.values()].map(Z=>[Z.id,Z.on]),panels:u.C.panels.map(Z=>[Z.id,u.sys.panels.view(Z.id).plate]),burned:V.burned,ejected:V.ejected,deaths:V.deaths,events:V.events.slice(-40),bodies:u.phys.stats()}},put(V,Z){const L=u.pl;if(L.x=V[0],L.z=V[1],L.y=V[2]||0,L.vy=0,L.ground=!V[2],u.sys.S.peak=null,Z){const C=z(L),J=[Z[0]-C[0],Z[1]-C[1],Z[2]-C[2]];L.yaw=Math.atan2(-J[0],-J[2]),L.pitch=Math.atan2(J[1],Math.hypot(J[0],J[2]))}return Mt.aim()},frameIn(V){const Z=u.pl;V.yaw!==void 0&&(Z.yaw=V.yaw),V.pitch!==void 0&&(Z.pitch=V.pitch),V.tool&&V.tool!==v&&(v=V.tool,p.tool(v,y)),V.mode&&V.mode!==y&&A(V.mode),V.turn&&u.sys.turnHeld(Z);const L={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",crouch:"KeyC"};for(const J in L)V[J]?h.keyDown(L[J]):h.keyUp(L[J]);V.jump&&h.press("jump"),V.use&&h.press("interact");const C=I.fire;I.fire=!!V.fire,V.fire&&!C&&I.press.add("fire"),st(qe),lt+=qe},frameEnd(){for(const V of["KeyW","KeyS","KeyA","KeyD","KeyC"])h.keyUp(V);I.fire=!1},aim(){return w=u.sys.aim(z(u.pl),Y(u.pl),v==="cut"?2.6:2.3),w&&{kind:w.kind,id:w.id,t:+w.t.toFixed(2),i:w.i}},tool(V,Z){return v=V,Z&&(y=Z),p.tool(V,y),v},act(V,Z=0){const L=()=>z(u.pl),C=()=>Y(u.pl);if(V==="cut"){v="cut";let J=0;for(let Se=0;Se<Math.round(Z/qe);Se++)w=u.sys.aim(L(),C(),2.6),w&&(u.sys.cut(w,qe,{o:L(),d:C()},y),J++),u.sys.step(qe,u.pl);return J}return V==="grab"?(v="grip",w=u.sys.aimGrip(L(),C(),2.3),u.sys.grab(w)):V==="use"?(w=u.sys.aim(L(),C(),2.3),u.sys.use(w)):V==="throw"?u.sys.throwHeld(C(),Z||1):null},advance(V){const Z=Math.round(V/1e3/qe);for(let L=0;L<Z;L++)u.pl.input.forward=0,u.pl.input.strafe=0,u.pl.input.jump=!1,ot(qe),u.sys.step(qe,u.pl);return lt+=Z*qe,Z},drive(V,Z={}){const L=Math.max(1,Math.round(V/1e3/qe)),C={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",crouch:"KeyC"},J=Object.keys(C).filter(fe=>Z[fe]);for(const fe of J)h.keyDown(C[fe]);Z.fire&&(I.fire=!0,I.press.add("fire"));for(const fe of Z.press||[])h.press(fe);const Se=fe=>{const Le=z(u.pl),Ne=[fe[0]-Le[0],fe[1]-Le[1],fe[2]-Le[2]];u.pl.yaw=Math.atan2(-Ne[0],-Ne[2]),u.pl.pitch=Math.atan2(Ne[1],Math.hypot(Ne[0],Ne[2]))};for(let fe=0;fe<L;fe++){if(Z.from){const Le=L>1?fe/(L-1):1;Se(Z.to?Z.from.map((Ne,Ee)=>Ne+(Z.to[Ee]-Ne)*Le):Z.from)}st(qe)}for(const fe of J)h.keyUp(C[fe]);return Z.fire&&(I.fire=!1),lt+=L*qe,L},frame(){const V=mt(lt);return{calls:V.calls,triangles:V.triangles}},frameFrom(V,Z){const L=u.pl;Mt.ghost||(Mt.ghost=new Lt(new gc(.26,.78,6,16),new wn({color:14263361,roughness:.5,emissive:3810308})),r.add(Mt.ghost));const C=Mt.ghost;C.visible=!0,Zn(L.x,L.y+.65,L.z,C.position),Ps(L.z,C.quaternion),u.view.update(u.sys,lt,V,L),Zn(V[0],V[1],V[2],o.position);const J=Zn(Z[0],Z[1],Z[2],new ce);o.up.set(0,1,0).applyQuaternion(Ps(V[2])),o.lookAt(J),e.info.reset(),d.render(),C.visible=!1,o.up.set(0,1,0)},idFrame(){u.view.batch.off(),u.view.idOnly(!0);try{return Mt.idFrameRaw()}finally{u.view.idOnly(!1),u.view.batch.on()}},idFrameRaw(){const V=u.view.keyMeshes(),Z=[],L=[...V.keys()],C=new Map;r.traverse(T=>{(T.isMesh||T.isInstancedMesh)&&Z.push([T,T.material,T.visible])});const J=new gs({color:0});for(const[T]of Z)T.material=J;L.forEach((T,H)=>{const $=new Et().setHSL(H/L.length,1,.5),j=new gs({color:$});C.set(T,$);for(const me of V.get(T))me.visible&&(me.material=j)});const Se=r.fog;r.fog=null;const fe=new dt;e.getDrawingBufferSize(fe);const Le=new Xn(Math.max(1,fe.x>>1),Math.max(1,fe.y>>1));e.setRenderTarget(Le),e.setClearColor(0,1),e.clear();const Ne=z(u.pl);Zn(Ne[0],Ne[1],Ne[2],o.position),Ps(Ne[2],o.quaternion).multiply(new bn().setFromEuler(new In(u.pl.pitch,u.pl.yaw,0,"YXZ"))),u.view.update(u.sys,lt,Ne,u.pl);for(const[T]of Z)T.isMesh&&T.material===J&&T.material.transparent&&(T.visible=!1);e.render(r,o);const Ee=new Uint8Array(Le.width*Le.height*4);e.readRenderTargetPixels(Le,0,0,Le.width,Le.height,Ee),e.setRenderTarget(null),Le.dispose(),r.fog=Se;for(const[T,H,$]of Z)T.material=H,T.visible=$;const De=Object.fromEntries(L.map(T=>[T,0])),R=L.map(T=>C.get(T)).map(T=>[T.r*255,T.g*255,T.b*255]);for(let T=0;T<Ee.length;T+=4){if(Ee[T]+Ee[T+1]+Ee[T+2]<30)continue;let H=-1,$=1e9;R.forEach((j,me)=>{const ve=Math.abs(j[0]-Ee[T])+Math.abs(j[1]-Ee[T+1])+Math.abs(j[2]-Ee[T+2]);ve<$&&($=ve,H=me)}),H>=0&&$<60&&De[L[H]]++}return{px:De,total:Le.width*Le.height}},passCalls(){mt(lt),e.info.reset(),e.setRenderTarget(null);const V=[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate];e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;for(const L of u.view.pool.spots)L.shadow.needsUpdate=!1;e.render(r,o),[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate]=V;const Z={calls:e.info.render.calls,triangles:e.info.render.triangles};return mt(lt),Z},weldMany(V,Z=10){const L=u.sys,C=L.cutter,J=L.phys,Se=L.S,[fe,Le,Ne]=u.C.size;Mt.cutMany(V+Z);const Ee=[...Se.pieces.keys()].sort((j,me)=>Math.max(...J.half(j))-Math.max(...J.half(me))),De=Ee.length&&V>30?.5:.8,R=Math.floor((fe-.8)/De),T=Math.floor((Ne-.8)/De);for(const j of Ee)for(const me of C.jointsOf(j))L.cutJoint(me.id);u.sys.step(qe,null);let H=0,$=0;for(const j of Ee){if($>=V||H>=R*T)break;const me=J.half(j),ve=.6+H%R*De,ue=.6+Math.floor(H/R)*De,Pe=J.pose(j);H++,J.setPose(j,[ve,Le-me[1]-.004,ue],[0,0,0,1],!1);let Ae={};for(let Be=0;Be<70&&!Ae.id&&!Ae.why;Be++)Ae=C.weld({kind:"part",id:j,at:[ve,Le-.001,ue]},qe),Se.t+=qe;Ae.id?$++:J.setPose(j,Pe.p,Pe.q,!1)}return L.anchors(!0),$},stripRoom(V=10,Z=3,L=!0){const C=u.sys,J=C.phys,Se=C.S,fe=C.tiles,Le={panels:0,holes:0,breach:!1},Ne=T=>{for(let $=0;$<4;$++)C.panels.cut(T.id,$,99);C.grab({kind:"plate",id:T.id});const H=Se.held;H&&(C.letGo(),J.setPose(H,[1.5+Le.panels%5*1.05,.05+.03*Math.floor(Le.panels/5),3.2],[0,0,0,1],!1),Le.panels++)},Ee=fe.filter(T=>!T.hull&&T.u1-T.u0>.9&&T.v1-T.v0>.9),De=["W","N","E","F","C","S"].flatMap(T=>Ee.filter(H=>H.side===T).slice(0,2));for(const T of De)Le.panels<V&&Ne(T);const R=(T,H,$,j,me)=>[...Array(10).keys()].map(ve=>{const ue=ve/10*Math.PI*2;return[Math.cos(ue)*me,Math.sin(ue)*me]});for(const T of["sheet1","table.top","door_a.door","cupboard.leaf0","cupboard.l"]){if(Le.holes>=Z||!J.has(T))continue;const H=J.half(T),$=H.indexOf(Math.min(...H)),j=[0,0,0];j[$]=1;const me=[0,0,0];me[$]=H[$];const ve=Math.min(...H.filter((ue,Pe)=>Pe!==$))*.55;C.cutter.holeAt(T,j,me,R(0,0,0,0,ve))&&Le.holes++}if(L){const T=fe.find(H=>H.hull&&Se.openTiles.includes(H.tileOf));T&&(C.blowHull(T.id),Le.breach=!0)}return Le},stats(){const V=u.phys.stats(),Z=u.view.stats();return{phys:Fo,tier:fs,bodies:V,tris:Z.tris,meshes:Z.meshes,batches:Z.batches,members:Z.members,doubled:Z.doubled,plan:Z.plan,planN:Z.planN,buildMs:+u.buildMs.toFixed(1),geometries:e.info.memory.geometries,textures:e.info.memory.textures,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,physP95:+de(xe.phys).toFixed(3),frameP95:+de(xe.frame).toFixed(2),fps:Ke?+Ke.toFixed(1):null}},nan(){const V=[];return r.updateMatrixWorld(!0),r.traverse(Z=>{Z.matrixWorld.elements.some(L=>!Number.isFinite(L))&&V.push(Z.type+":"+(Z.userData.part||Z.userData.door||Z.userData.hatch||Z.name||""))}),{objects:V.slice(0,20),cam:o.matrixWorld.elements.every(Number.isFinite),lights:u.view.pool.spots.concat(u.view.pool.points).map(Z=>[+Z.intensity.toFixed(2),Z.position.toArray().every(Number.isFinite)])}},gl(){return{lost:t.lost,restored:t.restored,programs:(e.info.programs||[]).length,shadows:u.view.pool.spots.map(V=>V.shadow.needsUpdate),calls:at}},perfReset(){xe.frame.length=0,xe.phys.length=0},perfRun(V=120){const Z=[];for(let L=0;L<V;L++)st(qe),lt+=qe,Z.push(xe.phys[xe.phys.length-1]);return{physP95:+de(Z).toFixed(3),physMax:+Math.max(...Z).toFixed(3)}},frameRun(V=10){const Z=[],L=[],C=e.getContext(),J=new Uint8Array(4);for(let fe=0;fe<V;fe++){const Le=performance.now();st(qe),lt+=qe;const Ne=mt(lt);L.push(performance.now()-Le),C.readPixels(0,0,1,1,C.RGBA,C.UNSIGNED_BYTE,J),Z.push(performance.now()-Le),at=Ne.calls}const Se=Z.slice().sort((fe,Le)=>fe-Le);return{frameP95:+de(Z).toFixed(1),frameP50:+Se[Math.floor(V/2)].toFixed(1),cpuP50:+L.slice().sort((fe,Le)=>fe-Le)[Math.floor(V/2)].toFixed(1),cpuP95:+de(L).toFixed(1),calls:at}},cutMany(V){const Z=u.sys.cutter,L=u.sys.phys,C=u.sys.S;for(let J=0;J<400&&C.pieces.size<V;J++){const Se=L.bodies().filter(Le=>Z.canSplit(Le)).map(Le=>({id:Le,h:L.half(Le)})).sort((Le,Ne)=>Ne.h[0]*Ne.h[1]*Ne.h[2]-Le.h[0]*Le.h[1]*Le.h[2]);if(!Se.length)break;let fe=!1;for(const{id:Le,h:Ne}of Se){const Ee=Ne.indexOf(Math.max(...Ne)),De=[.25,.2,.15];if(De[Ee]=1,Z.splitPart(Le,De,0)){fe=!0;break}}if(!fe)break}return C.pieces.size},snapshot(){return JSON.stringify(u.sys.snapshot())},async reload(V){const Z=u.room,L={x:u.pl.x,z:u.pl.z,yaw:u.pl.yaw,pitch:u.pl.pitch},C=performance.now();P();const J=performance.now();return u=await S(Z,V?JSON.parse(V):null),Object.assign(u.pl,L),mt(lt),{unloadMs:+(J-C).toFixed(1),loadMs:+(performance.now()-J).toFixed(1)}},fpsNow(){return jt=-1e9,Ge=Math.max(Ge,1),ct(performance.now()),document.getElementById("rfps").textContent},hud:()=>({target:document.getElementById("rtgt").textContent,hint:document.getElementById("rhint").hidden?"":document.getElementById("rhint").textContent,note:document.getElementById("rnote").hidden?"":document.getElementById("rnotet").textContent,msg:document.getElementById("rmsg").hidden?"":document.getElementById("rmsg").textContent,fps:(document.getElementById("rfps")||{}).textContent||"",fault:kt.n}),sys:()=>u.sys,view:()=>u.view};if(window.__room=Mt,mt(0),Ji.dataset.room="ready",gd){const V=document.getElementById("rfps");V.hidden=!1,V.style.userSelect="text",V.style.pointerEvents="auto";const Z=u.pl,L=Z.yaw;await z_({renderer:e,scene:r,camera:o,post:d,el:V,roomId:u.room.id,tier:fs,dprMax:devicePixelRatio,frames:Math.max(1,Math.min(30,parseInt(mn.get("pn")||"15",10)||15)),lights:[...u.view.pool.spots,...u.view.pool.points,c],views:["вход","назад"],pose:C=>{Z.yaw=C==="назад"?L+Math.PI:L,mt(lt)},renderScene:()=>mt(lt)})}}G_().catch(B_);
