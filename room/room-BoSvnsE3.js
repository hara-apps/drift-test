(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const bd="modulepreload",Md=function(n,e){return new URL(n,e).href},Sc={},zr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(f){return Promise.all(f.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=o(t.map(f=>{if(f=Md(f,i),f in Sc)return;Sc[f]=!0;const h=f.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(i)for(let u=a.length-1;u>=0;u--){const _=a[u];if(_.href===f&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":bd,h||(p.as="script"),p.crossOrigin="",p.href=f,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((u,_)=>{p.addEventListener("load",u),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};const rc="187",wd=0,Ec=1,Sd=2,Or=1,Ed=2,kr=3,zs=0,On=1,Wi=2,cr=0,Br=1,Tc=2,Ac=3,Rc=4,Td=5,sr=100,Ad=101,Rd=102,Cd=103,Pd=104,Ld=200,Id=201,Dd=202,zd=203,gf=204,xf=205,kd=206,Nd=207,Ud=208,Fd=209,Od=210,Bd=211,Hd=212,Gd=213,Vd=214,al=0,ll=1,cl=2,qr=3,ul=4,fl=5,dl=6,hl=7,oc=0,Wd=1,Xd=2,Di=0,vf=1,_f=2,yf=3,bf=4,Mf=5,wf=6,Sf=7,Ef=300,fr=301,$r=302,xa=303,va=304,Yr=1e3,Ki=1001,pl=1002,Sn=1003,qd=1004,no=1005,Wn=1006,_a=1007,Ji=1008,Vn=1009,Tf=1010,Af=1011,Kr=1012,ac=1013,yi=1014,jn=1015,bi=1016,lc=1017,cc=1018,dr=1020,Rf=35902,Cf=35899,Pf=1021,Lf=1022,ri=1023,ps=1026,hs=1027,uc=1028,da=1029,ks=1030,fc=1031,dc=1033,Bo=33776,Ho=33777,Go=33778,Vo=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,bl=37496,Ml=37488,wl=37489,ea=37490,Sl=37491,El=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Ll=37814,Il=37815,Dl=37816,zl=37817,kl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,Hl=36495,Gl=36283,Vl=36284,ta=36285,Wl=36286,$d=3200,na=0,Yd=1,Xi="",Gn="srgb",ia="srgb-linear",sa="linear",Yt="srgb",ya=7680,Kd=519,Jd=512,Zd=513,jd=514,If=515,Qd=516,eh=517,Df=518,zf=519,th=35044,Cc="300 es",xi=2e3,Jr=2001;function nh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ih(){const n=ra("canvas");return n.style.display="block",n}const Pc={};function Lc(...n){const e="THREE."+n.shift();console.log(e,...n)}function kf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=kf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Vt(...n){n=kf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wo(...n){const e=n.join(" ");e in Pc||(Pc[e]=!0,wt(...n))}function sh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const rh={[al]:al,[cl]:dl,[ul]:ul,[qr]:fl,[ll]:ll,[dl]:cl,[hl]:hl,[fl]:qr};class Us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ba=Math.PI/180,oa=180/Math.PI;function jr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function oh(n,e){return(n%e+e)%e}function Ma(n,e,t){return(1-t)*n+t*e}function ah(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lh(n,e){if(e.constructor===Float32Array)return n;const t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ch(n,e){if(e.constructor===Float32Array)return n;const t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class dt{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _n{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],o=i[s+1],f=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],u=r[a+2],_=r[a+3];if(h!==_||c!==d||o!==p||f!==u){let g=c*d+o*p+f*u+h*_;g<0&&(d=-d,p=-p,u=-u,_=-_,g=-g);let m=1-l;if(g<.9995){const S=Math.acos(g),C=Math.sin(S);m=Math.sin(m*S)/C,l=Math.sin(l*S)/C,c=c*m+d*l,o=o*m+p*l,f=f*m+u*l,h=h*m+_*l}else{c=c*m+d*l,o=o*m+p*l,f=f*m+u*l,h=h*m+_*l;const S=1/Math.sqrt(c*c+o*o+f*f+h*h);c*=S,o*=S,f*=S,h*=S}}e[t]=c,e[t+1]=o,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const l=i[s],c=i[s+1],o=i[s+2],f=i[s+3],h=r[a],d=r[a+1],p=r[a+2],u=r[a+3];return e[t]=l*u+f*h+c*p-o*d,e[t+1]=c*u+f*d+o*h-l*p,e[t+2]=o*u+f*p+l*d-c*h,e[t+3]=f*u-l*h-c*d-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),f=l(s/2),h=l(r/2),d=c(i/2),p=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=d*f*h+o*p*u,this._y=o*p*h-d*f*u,this._z=o*f*u+d*p*h,this._w=o*f*h-d*p*u;break;case"YXZ":this._x=d*f*h+o*p*u,this._y=o*p*h-d*f*u,this._z=o*f*u-d*p*h,this._w=o*f*h+d*p*u;break;case"ZXY":this._x=d*f*h-o*p*u,this._y=o*p*h+d*f*u,this._z=o*f*u+d*p*h,this._w=o*f*h-d*p*u;break;case"ZYX":this._x=d*f*h-o*p*u,this._y=o*p*h+d*f*u,this._z=o*f*u-d*p*h,this._w=o*f*h+d*p*u;break;case"YZX":this._x=d*f*h+o*p*u,this._y=o*p*h+d*f*u,this._z=o*f*u-d*p*h,this._w=o*f*h-d*p*u;break;case"XZY":this._x=d*f*h-o*p*u,this._y=o*p*h-d*f*u,this._z=o*f*u+d*p*h,this._w=o*f*h+d*p*u;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],f=t[6],h=t[10],d=i+l+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(i>l&&i>h){const p=2*Math.sqrt(1+i-l-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>h){const p=2*Math.sqrt(1+l-i-h);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-i-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,f=t._w;return this._x=i*f+a*l+s*o-r*c,this._y=s*f+a*c+r*l-i*o,this._z=r*f+a*o+i*c-s*l,this._w=a*f-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){const o=Math.acos(l),f=Math.sin(o);c=Math.sin(c*o)/f,t=Math.sin(t*o)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ue{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),f=2*(l*t-r*s),h=2*(r*i-a*t);return this.x=t+c*o+a*h-l*f,this.y=i+c*f+l*o-r*h,this.z=s+c*h+r*f-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new ue,Ic=new _n;class Rt{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o)}set(e,t,i,s,r,a,l,c,o){const f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],f=i[4],h=i[7],d=i[2],p=i[5],u=i[8],_=s[0],g=s[3],m=s[6],S=s[1],C=s[4],v=s[7],w=s[2],E=s[5],M=s[8];return r[0]=a*_+l*S+c*w,r[3]=a*g+l*C+c*E,r[6]=a*m+l*v+c*M,r[1]=o*_+f*S+h*w,r[4]=o*g+f*C+h*E,r[7]=o*m+f*v+h*M,r[2]=d*_+p*S+u*w,r[5]=d*g+p*C+u*E,r[8]=d*m+p*v+u*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8];return t*a*f-t*l*o-i*r*f+i*l*c+s*r*o-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8],h=f*a-l*o,d=l*c-f*r,p=o*r-a*c,u=t*h+i*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/u;return e[0]=h*_,e[1]=(s*o-f*i)*_,e[2]=(l*i-s*a)*_,e[3]=d*_,e[4]=(f*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=p*_,e[7]=(i*c-o*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){const c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return Wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return Wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return Wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sa=new Rt,Dc=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uh(){const n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Dc,fromXYZ:zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:Dc,fromXYZ:zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}const Nt=uh();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class fh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=ra("canvas")),Bs.width=e.width,Bs.height=e.height;const s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dh=0;class pc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}let hh=0;const Ta=new ue;class Dn extends Us{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=Ki,s=Ki,r=Wn,a=Ji,l=ri,c=Vn,o=Dn.DEFAULT_ANISOTROPY,f=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=jr(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yr:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yr:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Ef;Dn.DEFAULT_ANISOTROPY=1;class on{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,o=c[0],f=c[4],h=c[8],d=c[1],p=c[5],u=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(o+1)/2,v=(p+1)/2,w=(m+1)/2,E=(f+d)/4,M=(h+_)/4,A=(u+g)/4;return C>v&&C>w?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=E/i,r=M/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=M/r,s=A/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-u)*(g-u)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(g-u)/S,this.y=(h-_)/S,this.z=(d-f)/S,this.w=Math.acos((o+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ph extends Us{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends ph{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nf extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mh extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Gt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,c,o,f,h,d,p,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o,f,h,d,p,u,_,g)}set(e,t,i,s,r,a,l,c,o,f,h,d,p,u,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=f,m[10]=h,m[14]=d,m[3]=p,m[7]=u,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*f,p=a*h,u=l*f,_=l*h;t[0]=c*f,t[4]=-c*h,t[8]=o,t[1]=p+u*o,t[5]=d-_*o,t[9]=-l*c,t[2]=_-d*o,t[6]=u+p*o,t[10]=a*c}else if(e.order==="YXZ"){const d=c*f,p=c*h,u=o*f,_=o*h;t[0]=d+_*l,t[4]=u*l-p,t[8]=a*o,t[1]=a*h,t[5]=a*f,t[9]=-l,t[2]=p*l-u,t[6]=_+d*l,t[10]=a*c}else if(e.order==="ZXY"){const d=c*f,p=c*h,u=o*f,_=o*h;t[0]=d-_*l,t[4]=-a*h,t[8]=u+p*l,t[1]=p+u*l,t[5]=a*f,t[9]=_-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const d=a*f,p=a*h,u=l*f,_=l*h;t[0]=c*f,t[4]=u*o-p,t[8]=d*o+_,t[1]=c*h,t[5]=_*o+d,t[9]=p*o-u,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,p=a*o,u=l*c,_=l*o;t[0]=c*f,t[4]=_-d*h,t[8]=u*h+p,t[1]=h,t[5]=a*f,t[9]=-l*f,t[2]=-o*f,t[6]=p*h+u,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*c,p=a*o,u=l*c,_=l*o;t[0]=c*f,t[4]=-h,t[8]=o*f,t[1]=d*h+_,t[5]=a*f,t[9]=p*h-u,t[2]=u*h-p,t[6]=l*f,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gh,e,xh)}lookAt(e,t,i){const s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),is.crossVectors(i,Yn),is.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),is.crossVectors(i,Yn)),is.normalize(),io.crossVectors(Yn,is),s[0]=is.x,s[4]=io.x,s[8]=Yn.x,s[1]=is.y,s[5]=io.y,s[9]=Yn.y,s[2]=is.z,s[6]=io.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],f=i[1],h=i[5],d=i[9],p=i[13],u=i[2],_=i[6],g=i[10],m=i[14],S=i[3],C=i[7],v=i[11],w=i[15],E=s[0],M=s[4],A=s[8],z=s[12],I=s[1],B=s[5],D=s[9],Y=s[13],O=s[2],K=s[6],ne=s[10],te=s[14],Pe=s[3],le=s[7],be=s[11],ye=s[15];return r[0]=a*E+l*I+c*O+o*Pe,r[4]=a*M+l*B+c*K+o*le,r[8]=a*A+l*D+c*ne+o*be,r[12]=a*z+l*Y+c*te+o*ye,r[1]=f*E+h*I+d*O+p*Pe,r[5]=f*M+h*B+d*K+p*le,r[9]=f*A+h*D+d*ne+p*be,r[13]=f*z+h*Y+d*te+p*ye,r[2]=u*E+_*I+g*O+m*Pe,r[6]=u*M+_*B+g*K+m*le,r[10]=u*A+_*D+g*ne+m*be,r[14]=u*z+_*Y+g*te+m*ye,r[3]=S*E+C*I+v*O+w*Pe,r[7]=S*M+C*B+v*K+w*le,r[11]=S*A+C*D+v*ne+w*be,r[15]=S*z+C*Y+v*te+w*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],f=e[2],h=e[6],d=e[10],p=e[14],u=e[3],_=e[7],g=e[11],m=e[15],S=c*p-o*d,C=l*p-o*h,v=l*d-c*h,w=a*p-o*f,E=a*d-c*f,M=a*h-l*f;return t*(_*S-g*C+m*v)-i*(u*S-g*w+m*E)+s*(u*C-_*w+m*M)-r*(u*v-_*E+g*M)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],f=e[10];return t*(a*f-l*o)-i*(r*f-l*c)+s*(r*o-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8],h=e[9],d=e[10],p=e[11],u=e[12],_=e[13],g=e[14],m=e[15],S=t*l-i*a,C=t*c-s*a,v=t*o-r*a,w=i*c-s*l,E=i*o-r*l,M=s*o-r*c,A=f*_-h*u,z=f*g-d*u,I=f*m-p*u,B=h*g-d*_,D=h*m-p*_,Y=d*m-p*g,O=S*Y-C*D+v*B+w*I-E*z+M*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/O;return e[0]=(l*Y-c*D+o*B)*K,e[1]=(s*D-i*Y-r*B)*K,e[2]=(_*M-g*E+m*w)*K,e[3]=(d*E-h*M-p*w)*K,e[4]=(c*I-a*Y-o*z)*K,e[5]=(t*Y-s*I+r*z)*K,e[6]=(g*v-u*M-m*C)*K,e[7]=(f*M-d*v+p*C)*K,e[8]=(a*D-l*I+o*A)*K,e[9]=(i*I-t*D-r*A)*K,e[10]=(u*E-_*v+m*S)*K,e[11]=(h*v-f*E-p*S)*K,e[12]=(l*z-a*B-c*A)*K,e[13]=(t*B-i*z+s*A)*K,e[14]=(_*C-u*w-g*S)*K,e[15]=(f*w-h*C+d*S)*K,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,f=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,f*l+i,f*c-s*a,0,o*c-s*l,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,f=a+a,h=l+l,d=r*o,p=r*f,u=r*h,_=a*f,g=a*h,m=l*h,S=c*o,C=c*f,v=c*h,w=i.x,E=i.y,M=i.z;return s[0]=(1-(_+m))*w,s[1]=(p+v)*w,s[2]=(u-C)*w,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+m))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(u+C)*M,s[9]=(g-S)*M,s[10]=(1-(d+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length();const l=Hs.set(s[4],s[5],s[6]).length(),c=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);const o=1/a,f=1/l,h=1/c;return ai.elements[0]*=o,ai.elements[1]*=o,ai.elements[2]*=o,ai.elements[4]*=f,ai.elements[5]*=f,ai.elements[6]*=f,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,a,l=xi,c=!1){const o=this.elements,f=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let u,_;if(c)u=r/(a-r),_=a*r/(a-r);else if(l===xi)u=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Jr)u=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=f,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=h,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=_,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=xi,c=!1){const o=this.elements,f=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let u,_;if(c)u=1/(a-r),_=a/(a-r);else if(l===xi)u=-2/(a-r),_=-(a+r)/(a-r);else if(l===Jr)u=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=f,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=h,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=u,o[14]=_,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hs=new ue,ai=new Gt,gh=new ue(0,0,0),xh=new ue(1,1,1),is=new ue,io=new ue,Yn=new ue,kc=new Gt,Nc=new _n;class In{constructor(e=0,t=0,i=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],f=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Uf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vh=0;const Uc=new ue,Gs=new _n,Ui=new Gt,so=new ue,yr=new ue,_h=new ue,yh=new _n,Fc=new ue(1,0,0),Oc=new ue(0,1,0),Bc=new ue(0,0,1),Hc={type:"added"},bh={type:"removed"},Vs={type:"childadded",child:null},Aa={type:"childremoved",child:null};class dn extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new ue,t=new In,i=new _n,s=new ue(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Rt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(Oc,e)}rotateZ(e){return this.rotateOnAxis(Bc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(Oc,e)}translateZ(e){return this.translateOnAxis(Bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(yr,so,this.up):Ui.lookAt(so,yr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bh),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,_h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,yh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let o=0,f=c.length;o<f;o++){const h=c[o];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),o=a(e.textures),f=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),u=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function a(l){const c=[];for(const o in l){const f=l[o];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new ue(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class or extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mh={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),m=this._getHandJoint(o,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,u=.005;o.inputState.pinching&&d>p+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=p-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Mh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Ca(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class St{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=oh(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ca(a,r,e+1/3),this.g=Ca(a,r,e),this.b=Ca(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){const i=Ff[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Nt.workingToColorSpace(Cn.copy(this),e),Math.round(kt(Cn.r*255,0,255))*65536+Math.round(kt(Cn.g*255,0,255))*256+Math.round(kt(Cn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let c,o;const f=(l+a)/2;if(l===a)c=0,o=0;else{const h=a-l;switch(o=f<=.5?h/(a+l):h/(2-a-l),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=o,e.l=f,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Gn){Nt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,s=Cn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(ro);const i=Ma(ss.h,ro.h,t),s=Ma(ss.s,ro.s,t),r=Ma(ss.l,ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new St;St.NAMES=Ff;class mc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new mc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Of extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const li=new ue,Fi=new ue,Pa=new ue,Oi=new ue,Ws=new ue,Xs=new ue,Gc=new ue,La=new ue,Ia=new ue,Da=new ue,za=new on,ka=new on,Na=new on;class mi{constructor(e=new ue,t=new ue,i=new ue){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),Fi.subVectors(i,t),Pa.subVectors(e,t);const a=li.dot(li),l=li.dot(Fi),c=li.dot(Pa),o=Fi.dot(Fi),f=Fi.dot(Pa),h=a*o-l*l;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(o*c-l*f)*d,u=(a*f-l*c)*d;return r.set(1-p-u,u,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(l,Oi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return za.setScalar(0),ka.setScalar(0),Na.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Na.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(za,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),Fi.subVectors(e,t),li.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return mi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,l;Ws.subVectors(s,i),Xs.subVectors(r,i),La.subVectors(e,i);const c=Ws.dot(La),o=Xs.dot(La);if(c<=0&&o<=0)return t.copy(i);Ia.subVectors(e,s);const f=Ws.dot(Ia),h=Xs.dot(Ia);if(f>=0&&h<=f)return t.copy(s);const d=c*h-f*o;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(Ws,a);Da.subVectors(e,r);const p=Ws.dot(Da),u=Xs.dot(Da);if(u>=0&&p<=u)return t.copy(r);const _=p*o-c*u;if(_<=0&&o>=0&&u<=0)return l=o/(o-u),t.copy(i).addScaledVector(Xs,l);const g=f*u-p*h;if(g<=0&&h-f>=0&&p-u>=0)return Gc.subVectors(r,s),l=(h-f)/(h-f+(p-u)),t.copy(s).addScaledVector(Gc,l);const m=1/(g+_+d);return a=_*m,l=d*m,t.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _i{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),ao.subVectors(this.max,br),qs.subVectors(e.a,br),$s.subVectors(e.b,br),Ys.subVectors(e.c,br),rs.subVectors($s,qs),os.subVectors(Ys,$s),_s.subVectors(qs,Ys);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-_s.z,_s.y,rs.z,0,-rs.x,os.z,0,-os.x,_s.z,0,-_s.x,-rs.y,rs.x,0,-os.y,os.x,0,-_s.y,_s.x,0];return!Ua(t,qs,$s,Ys,ao)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,qs,$s,Ys,ao))?!1:(lo.crossVectors(rs,os),t=[lo.x,lo.y,lo.z],Ua(t,qs,$s,Ys,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],ci=new ue,oo=new _i,qs=new ue,$s=new ue,Ys=new ue,rs=new ue,os=new ue,_s=new ue,br=new ue,ao=new ue,lo=new ue,ys=new ue;function Ua(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ys.fromArray(n,r);const l=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),o=t.dot(ys),f=i.dot(ys);if(Math.max(-Math.max(c,o,f),Math.min(c,o,f))>l)return!1}return!0}const un=new ue,co=new dt;let wh=0;class En extends Us{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=th,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?hc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ch(e,this.array)}}class Bf extends En{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hf extends En{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ct extends En{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Sh=new _i,Mr=new ue,Fa=new ue;class ji{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Fa)),this.expandByPoint(Mr.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Eh=0;const Qn=new Gt,Oa=new dn,Ks=new ue,Kn=new _i,wr=new _i,gn=new ue;class fn extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?Hf:Bf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){const i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];wr.setFromBufferAttribute(l),this.morphTargetsRelative?(gn.addVectors(Kn.min,wr.min),Kn.expandByPoint(gn),gn.addVectors(Kn.max,wr.max),Kn.expandByPoint(gn)):(Kn.expandByPoint(wr.min),Kn.expandByPoint(wr.max))}Kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],c=this.morphTargetsRelative;for(let o=0,f=l.count;o<f;o++)gn.fromBufferAttribute(l,o),c&&(Ks.fromBufferAttribute(e,o),gn.add(Ks)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[],o=new Uint8Array(i.count);for(let z=0;z<i.count;z++)l[z]=new ue,c[z]=new ue;const f=new ue,h=new ue,d=new ue,p=new dt,u=new dt,_=new dt,g=new ue,m=new ue;function S(z,I,B){o[z]=o[I]=o[B]=1,f.fromBufferAttribute(i,z),h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,B),p.fromBufferAttribute(r,z),u.fromBufferAttribute(r,I),_.fromBufferAttribute(r,B),h.sub(f),d.sub(f),u.sub(p),_.sub(p);const D=1/(u.x*_.y-_.x*u.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(D),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(D),l[z].add(g),l[I].add(g),l[B].add(g),c[z].add(m),c[I].add(m),c[B].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,I=C.length;z<I;++z){const B=C[z],D=B.start,Y=B.count;for(let O=D,K=D+Y;O<K;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const v=new ue,w=new ue,E=new ue,M=new ue;function A(z){E.fromBufferAttribute(s,z),M.copy(E);const I=l[z];v.copy(I),v.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(M,I);const D=w.dot(c[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,D)}for(let z=0,I=i.count;z<I;++z)o[z]&&A(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new ue,r=new ue,a=new ue,l=new ue,c=new ue,o=new ue,f=new ue,h=new ue;if(e)for(let d=0,p=e.count;d<p;d+=3){const u=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),l.fromBufferAttribute(i,u),c.fromBufferAttribute(i,_),o.fromBufferAttribute(i,g),l.add(f),c.add(f),o.add(f),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(l,c){const o=l.array,f=l.itemSize,h=l.normalized,d=new o.constructor(c.length*f);let p=0,u=0;for(let _=0,g=c.length;_<g;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*f;for(let m=0;m<f;m++)d[u++]=o[p++]}return new En(d,f,h)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],o=e(c,i);t.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const c=[],o=r[l];for(let f=0,h=o.length;f<h;f++){const d=o[f],p=e(d,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const o=i[c];e.data.attributes[c]=o.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const o=this.morphAttributes[c],f=[];for(let h=0,d=o.length;h<d;h++){const p=o[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const o in s){const f=s[o];this.setAttribute(o,f.clone(t))}const r=e.morphAttributes;for(const o in r){const f=[],h=r[o];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(t));this.morphAttributes[o]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,f=a.length;o<f;o++){const h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ba=new ue,Th=new ue,Ah=new Rt;class fs{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ba.subVectors(i,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ba),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ah.getNormalMatrix(e),s=this.coplanarPoint(Ba).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Rh=0;class xr extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=Br,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gf,this.blendDst=xf,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Hi=new ue,Ha=new ue,uo=new ue,fo=new ue;class Ch{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ha.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,a=-this.direction.dot(uo),l=fo.dot(this.direction),c=-fo.dot(uo),o=fo.lengthSq(),f=Math.abs(1-a*a);let h,d,p,u;if(f>0)if(h=a*c-l,d=a*l-c,u=r*f,h>=0)if(d>=-u)if(d<=u){const _=1/f;h*=_,d*=_,p=h*(h+a*d+2*l)+d*(a*h+d+2*c)+o}else d=r,h=Math.max(0,-(a*d+l)),p=-h*h+d*(d+2*c)+o;else d=-r,h=Math.max(0,-(a*d+l)),p=-h*h+d*(d+2*c)+o;else d<=-u?(h=Math.max(0,-(-a*r+l)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+o):d<=u?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+o):(h=Math.max(0,-(a*r+l)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+o);else d=a>0?-r:r,h=Math.max(0,-(a*d+l)),p=-h*h+d*(d+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ha).addScaledVector(uo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);const i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c;const o=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return o>=0?(i=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(i=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,l=this.direction,c=l.x,o=l.y,f=l.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,u=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=i.x-a.x,S=i.y-a.y,C=i.z-a.z,v=Math.abs(c),w=Math.abs(o),E=Math.abs(f);let M,A,z,I,B,D,Y,O,K,ne,te,Pe;if(v>=w&&v>=E?(z=c,D=h,K=u,Pe=m,c>=0?(M=o,A=f,I=d,B=p,Y=_,O=g,ne=S,te=C):(M=f,A=o,I=p,B=d,Y=g,O=_,ne=C,te=S)):w>=E?(z=o,D=d,K=_,Pe=S,o>=0?(M=f,A=c,I=p,B=h,Y=g,O=u,ne=C,te=m):(M=c,A=f,I=h,B=p,Y=u,O=g,ne=m,te=C)):(z=f,D=p,K=g,Pe=C,f>=0?(M=c,A=o,I=h,B=d,Y=u,O=_,ne=m,te=S):(M=o,A=c,I=d,B=h,Y=_,O=u,ne=S,te=m)),z===0)return null;const le=M/z,be=A/z,ye=1/z,ge=I-le*D,Ne=B-be*D,fe=Y-le*K,Ue=O-be*K,Oe=ne-le*Pe,We=te-be*Pe,Xe=Oe*Ue-We*fe,Ze=ge*We-Ne*Oe,ht=fe*Ne-Ue*ge;if(s){if(Xe<0||Ze<0||ht<0)return null}else if((Xe<0||Ze<0||ht<0)&&(Xe>0||Ze>0||ht>0))return null;const $e=Xe+Ze+ht;if($e===0)return null;const pt=ye*(Xe*D+Ze*K+ht*Pe);return($e>0?pt<0:pt>0)?null:this.at(pt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ls extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vc=new Gt,bs=new Ch,ho=new ji,Wc=new ue,po=new ue,mo=new ue,go=new ue,Ga=new ue,xo=new ue,Xc=new ue,vo=new ue;class Pt extends dn{constructor(e=new fn,t=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){xo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){const f=l[c],h=r[c];f!==0&&(Ga.fromBufferAttribute(h,e),a?xo.addScaledVector(Ga,f):xo.addScaledVector(Ga.sub(t),f))}t.add(xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(ho.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ho,Wc)===null||bs.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Vc.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Vc),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,_=d.length;u<_;u++){const g=d[u],m=a[g.materialIndex],S=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,w=C;v<w;v+=3){const E=l.getX(v),M=l.getX(v+1),A=l.getX(v+2);s=_o(this,m,e,i,o,f,h,E,M,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const S=l.getX(g),C=l.getX(g+1),v=l.getX(g+2);s=_o(this,a,e,i,o,f,h,S,C,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,_=d.length;u<_;u++){const g=d[u],m=a[g.materialIndex],S=Math.max(g.start,p.start),C=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,w=C;v<w;v+=3){const E=v,M=v+1,A=v+2;s=_o(this,m,e,i,o,f,h,E,M,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const S=g,C=g+1,v=g+2;s=_o(this,a,e,i,o,f,h,S,C,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Ph(n,e,t,i,s,r,a,l){let c;if(e.side===On?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===zs,l),c===null)return null;vo.copy(l),vo.applyMatrix4(n.matrixWorld);const o=t.ray.origin.distanceTo(vo);return o<t.near||o>t.far?null:{distance:o,point:vo.clone(),object:n}}function _o(n,e,t,i,s,r,a,l,c,o){n.getVertexPosition(l,po),n.getVertexPosition(c,mo),n.getVertexPosition(o,go);const f=Ph(n,e,t,i,po,mo,go,Xc);if(f){const h=new ue;mi.getBarycoord(Xc,po,mo,go,h),s&&(f.uv=mi.getInterpolatedAttribute(s,l,c,o,h,new dt)),r&&(f.uv1=mi.getInterpolatedAttribute(r,l,c,o,h,new dt)),a&&(f.normal=mi.getInterpolatedAttribute(a,l,c,o,h,new ue),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:l,b:c,c:o,normal:new ue,materialIndex:0};mi.getNormal(po,mo,go,d.normal),f.face=d,f.barycoord=h}return f}class Hr extends Dn{constructor(e=null,t=1,i=1,s,r,a,l,c,o=Sn,f=Sn,h,d){super(null,a,l,c,o,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qc extends En{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new Gt,$c=new Gt,yo=[],Yc=new _i,Lh=new Gt,Sr=new Pt,Er=new ji;class fi extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Yc.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Yc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Er.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),$c.multiplyMatrices(i,Js),Sr.matrixWorld=$c,Sr.raycast(e,yo);for(let a=0,l=yo.length;a<l;a++){const c=yo[a];c.instanceId=r,c.object=this,t.push(c)}yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,uc,jn));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<i.length;o++)a+=i[o];const l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ms=new ji,Ih=new dt(.5,.5),bo=new ue;class hr{constructor(e=new fs,t=new fs,i=new fs,s=new fs,r=new fs,a=new fs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],f=r[4],h=r[5],d=r[6],p=r[7],u=r[8],_=r[9],g=r[10],m=r[11],S=r[12],C=r[13],v=r[14],w=r[15];if(s[0].setComponents(o-a,p-f,m-u,w-S).normalize(),s[1].setComponents(o+a,p+f,m+u,w+S).normalize(),s[2].setComponents(o+l,p+h,m+_,w+C).normalize(),s[3].setComponents(o-l,p-h,m-_,w-C).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(o-c,p-d,m-g,w-v).normalize();else if(s[4].setComponents(o-c,p-d,m-g,w-v).normalize(),t===xi)s[5].setComponents(o+c,p+d,m+g,w+v).normalize();else if(t===Jr)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=Ih.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kc=new Gt;class ha{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hr),i[s].setFromProjectionMatrix(Kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ha().copy(this)}}function Va(n,e){return n-e}function Dh(n,e){return n.z-e.z}function zh(n,e){return e.z-n.z}class kh{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const l=r[this.index];a.push(l),this.index++,l.start=e,l.count=t,l.z=i,l.index=s}reset(){this.list.length=0,this.index=0}}const Bn=new Gt,Nh=new St(1,1,1),Uh=new hr,Fh=new ha,Mo=new _i,ws=new ji,Wa=new ue,Jc=new ue,Zc=new ue,Oh=new ue,Xa=new kh,Pn=new Pt,wo=[];function Bh(n,e,t=0){const i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function wi(n,e){if(n.constructor!==e.constructor){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{const t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}class Hh extends Pt{constructor(e,t,i=t*2,s){super(new fn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),i=new Hr(t,e,e,ri,jn);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),i=new Hr(t,e,e,da,yi);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),i=new Hr(t,e,e,ri,jn);i.colorSpace=Nt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){const t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const a=e.getAttribute(r),{array:l,itemSize:c,normalized:o}=a,f=new l.constructor(i*c),h=new En(f,c,o);t.setAttribute(r,h)}if(e.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new En(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Bn),this.getBoundingBoxAt(r,Mo).applyMatrix4(Bn),e.union(Mo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Bn),this.getBoundingSphereAt(r,ws).applyMatrix4(Bn),e.union(ws)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Va),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;Bn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(Nh.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Va),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),l=this._geometryInfo[e];if(s&&a.count>l.reservedIndexCount||t.attributes.position.count>l.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=l.vertexStart,o=l.reservedVertexCount;l.vertexCount=t.getAttribute("position").count;for(const f in i.attributes){const h=t.getAttribute(f),d=i.getAttribute(f);Bh(h,d,c);const p=h.itemSize;for(let u=h.count,_=o;u<_;u++){const g=c+u;for(let m=0;m<p;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(c*p,o*p)}if(s){const f=l.indexStart,h=l.reservedIndexCount;l.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(f+d,c+a.getX(d));for(let d=a.count,p=h;d<p;d++)r.setX(f+d,c);r.needsUpdate=!0,r.addUpdateRange(f,l.reservedIndexCount)}return l.start=s?l.indexStart:l.vertexStart,l.count=s?l.indexCount:l.vertexCount,l.boundingBox=null,t.boundingBox!==null&&(l.boundingBox=t.boundingBox.clone()),l.boundingSphere=null,t.boundingSphere!==null&&(l.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const i=this._geometryInfo,s=i.map((a,l)=>l).sort((a,l)=>i[a].vertexStart-i[l].vertexStart),r=this.geometry;for(let a=0,l=i.length;a<l;a++){const c=s[a],o=i[c];if(o.active!==!1){if(r.index!==null){if(o.indexStart!==t){const{indexStart:f,vertexStart:h,reservedIndexCount:d}=o,p=r.index,u=p.array,_=e-h;for(let g=f;g<f+d;g++)u[g]=u[g]+_;p.array.copyWithin(t,f,f+d),p.addUpdateRange(t,d),p.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){const{vertexStart:f,reservedVertexCount:h}=o,d=r.attributes;for(const p in d){const u=d[p],{array:_,itemSize:g}=u;_.copyWithin(e*g,f*g,(f+h)*g),u.addUpdateRange(e*g,h*g),u.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=r.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new _i,a=i.index,l=i.attributes.position;for(let c=s.start,o=s.start+s.count;c<o;c++){let f=c;a&&(f=a.getX(f)),r.expandByPoint(Wa.fromBufferAttribute(l,f))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new ji;this.getBoundingBoxAt(e,Mo),Mo.getCenter(r.center);const a=i.index,l=i.attributes.position;let c=0;for(let o=s.start,f=s.start+s.count;o<f;o++){let h=o;a&&(h=a.getX(h)),Wa.fromBufferAttribute(l,h),c=Math.max(c,r.center.distanceToSquared(Wa))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){const t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Va);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);wi(this._multiDrawCounts,s),wi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const a=new Int32Array(e),l=new Int32Array(e),c=new Int32Array(e);wi(this._mergedDrawCounts,a),wi(this._mergedDrawStarts,l),wi(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=l,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;const o=this._indirectTexture,f=this._matricesTexture,h=this._colorsTexture;o.dispose(),this._initIndirectTexture(),wi(o.image.data,this._indirectTexture.image.data),f.dispose(),this._initMatricesTexture(),wi(f.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),wi(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const i=[...this._geometryInfo].filter(l=>l.active);if(Math.max(...i.map(l=>l.vertexStart+l.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new fn,this._initializeGeometry(r));const a=this.geometry;r.index&&wi(r.index.array,a.index.array);for(const l in r.attributes)wi(r.attributes[l].array,a.attributes[l].array);this._visibilityChanged=!0}raycast(e,t){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Pn.material=this.material,Pn.geometry.index=a.index,Pn.geometry.attributes=a.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new _i),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new ji);for(let l=0,c=i.length;l<c;l++){if(!i[l].visible||!i[l].active)continue;const o=i[l].geometryIndex,f=s[o];Pn.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(l,Pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(o,Pn.geometry.boundingBox),this.getBoundingSphereAt(o,Pn.geometry.boundingSphere),Pn.raycast(e,wo);for(let h=0,d=wo.length;h<d;h++){const p=wo[h];p.object=this,p.batchId=l,t.push(p)}wo.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let a=r===null?1:r.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,a=t.attributes.position.count>65535?4:2);const c=this._instanceInfo,o=this._multiDrawStarts,f=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,u=this._geometryInfo,_=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,S=e.isArrayCamera?Fh:Uh;_&&(e.isArrayCamera?S.setFromArrayCamera(e):(Bn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),S.setFromProjectionMatrix(Bn,e.coordinateSystem,e.reversedDepth)));let C=0,v=0;if(this.sortObjects){Bn.copy(this.matrixWorld).invert(),Jc.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Bn),Zc.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Bn);for(let M=0,A=c.length;M<A;M++)if(c[M].visible&&c[M].active){const z=c[M].geometryIndex;this.getMatrixAt(M,Bn),this.getBoundingSphereAt(z,ws).applyMatrix4(Bn);let I=!1;if(_&&(I=!S.intersectsSphere(ws)),!I){const B=u[z],D=Oh.subVectors(ws.center,Jc).dot(Zc);Xa.push(B.start,B.count,D,M)}}const w=Xa.list,E=this.customSort;E===null?w.sort(i.transparent?zh:Dh):E.call(this,w,e);for(let M=0,A=w.length;M<A;M++){const z=w[M],I=z.start*a*l,B=z.count*l;s==="merged"?v>0&&h[v-1]===I&&d[v-1]===B?p[v-1]++:(h[v]=I,d[v]=B,p[v]=1,v++):(o[C]=I,f[C]=B),m[C]=z.index,C++}Xa.reset()}else for(let w=0,E=c.length;w<E;w++)if(c[w].visible&&c[w].active){const M=c[w].geometryIndex;let A=!1;if(_&&(this.getMatrixAt(w,Bn),this.getBoundingSphereAt(M,ws).applyMatrix4(Bn),A=!S.intersectsSphere(ws)),!A){const z=u[M],I=z.start*a*l,B=z.count*l;s==="merged"?v>0&&h[v-1]===I&&d[v-1]===B?p[v-1]++:(h[v]=I,d[v]=B,p[v]=1,v++):(o[C]=I,f[C]=B),m[C]=w,C++}}g.needsUpdate=!0,this._multiDrawCount=C,this._mergedDrawCount=v,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}}class Gf extends Dn{constructor(e=[],t=fr,i,s,r,a,l,c,o,f){super(e,t,i,s,r,a,l,c,o,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xo extends Dn{constructor(e,t,i,s,r,a,l,c,o){super(e,t,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pr extends Dn{constructor(e,t,i=yi,s,r,a,l=Sn,c=Sn,o,f=ps,h=1){if(f!==ps&&f!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,l,c,f,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Vf extends pr{constructor(e,t=yi,i=fr,s,r,a=Sn,l=Sn,c,o=ps){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,l,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wf extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $t extends fn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],o=[],f=[],h=[];let d=0,p=0;u("z","y","x",-1,-1,i,t,e,a,r,0),u("z","y","x",1,-1,i,t,-e,a,r,1),u("x","z","y",1,1,e,i,t,s,a,2),u("x","z","y",1,-1,e,i,-t,s,a,3),u("x","y","z",1,-1,e,t,i,s,r,4),u("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(h,2));function u(_,g,m,S,C,v,w,E,M,A,z){const I=v/M,B=w/A,D=v/2,Y=w/2,O=E/2,K=M+1,ne=A+1;let te=0,Pe=0;const le=new ue;for(let be=0;be<ne;be++){const ye=be*B-Y;for(let ge=0;ge<K;ge++){const Ne=ge*I-D;le[_]=Ne*S,le[g]=ye*C,le[m]=O,o.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[m]=E>0?1:-1,f.push(le.x,le.y,le.z),h.push(ge/M),h.push(1-be/A),te+=1}}for(let be=0;be<A;be++)for(let ye=0;ye<M;ye++){const ge=d+ye+K*be,Ne=d+ye+K*(be+1),fe=d+(ye+1)+K*(be+1),Ue=d+(ye+1)+K*be;c.push(ge,Ne,Ue),c.push(Ne,fe,Ue),Pe+=6}l.addGroup(p,Pe,z),p+=Pe,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gc extends fn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],c=[],o=[],f=t/2,h=Math.PI/2*e,d=t,p=2*h+d,u=i*2+r,_=s+1,g=new ue,m=new ue;for(let S=0;S<=u;S++){let C=0,v=0,w=0,E=0;if(S<=i){const z=S/i,I=z*Math.PI/2;v=-f-e*Math.cos(I),w=e*Math.sin(I),E=-e*Math.cos(I),C=z*h}else if(S<=i+r){const z=(S-i)/r;v=-f+z*t,w=e,E=0,C=h+z*d}else{const z=(S-i-r)/i,I=z*Math.PI/2;v=f+e*Math.sin(I),w=e*Math.cos(I),E=e*Math.sin(I),C=h+d+z*h}const M=Math.max(0,Math.min(1,C/p));let A=0;S===0?A=.5/s:S===u&&(A=-.5/s);for(let z=0;z<=s;z++){const I=z/s,B=I*Math.PI*2,D=Math.sin(B),Y=Math.cos(B);m.x=-w*Y,m.y=v,m.z=w*D,l.push(m.x,m.y,m.z),g.set(-w*Y,E,w*D),g.normalize(),c.push(g.x,g.y,g.z),o.push(I+A,M)}if(S>0){const z=(S-1)*_;for(let I=0;I<s;I++){const B=z+I,D=z+I+1,Y=S*_+I,O=S*_+I+1;a.push(B,D,Y),a.push(D,O,Y)}}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ai extends fn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const o=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],d=[],p=[];let u=0;const _=[],g=i/2;let m=0;S(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function S(){const v=new ue,w=new ue;let E=0;const M=(t-e)/i;for(let A=0;A<=r;A++){const z=[],I=A/r,B=I*(t-e)+e;for(let D=0;D<=s;D++){const Y=D/s,O=Y*c+l,K=Math.sin(O),ne=Math.cos(O);w.x=B*K,w.y=-I*i+g,w.z=B*ne,h.push(w.x,w.y,w.z),v.set(K,M,ne).normalize(),d.push(v.x,v.y,v.z),p.push(Y,1-I),z.push(u++)}_.push(z)}for(let A=0;A<s;A++)for(let z=0;z<r;z++){const I=_[z][A],B=_[z+1][A],D=_[z+1][A+1],Y=_[z][A+1];(e>0||z!==0)&&(f.push(I,B,Y),E+=3),(t>0||z!==r-1)&&(f.push(B,D,Y),E+=3)}o.addGroup(m,E,0),m+=E}function C(v){const w=u,E=new dt,M=new ue;let A=0;const z=v===!0?e:t,I=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),u++;const B=u;for(let D=0;D<=s;D++){const O=D/s*c+l,K=Math.cos(O),ne=Math.sin(O);M.x=z*ne,M.y=g*I,M.z=z*K,h.push(M.x,M.y,M.z),d.push(0,I,0),E.x=K*.5+.5,E.y=ne*.5*I+.5,p.push(E.x,E.y),u++}for(let D=0;D<s;D++){const Y=w+D,O=B+D;v===!0?f.push(O,O+1,Y):f.push(O+1,O,Y),A+=3}o.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const f=i[s],d=i[s+1]-f,p=(a-f)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new dt:new ue);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new ue,s=[],r=[],a=[],l=new ue,c=new Gt;for(let p=0;p<=e;p++){const u=p/e;s[p]=this.getTangentAt(u,new ue)}r[0]=new ue,a[0]=new ue;let o=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=o&&(o=f,i.set(1,0,0)),h<=o&&(o=h,i.set(0,1,0)),d<=o&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const u=Math.acos(kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,u))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Xf extends Qi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new dt){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=o-this.aY;c=d*f-p*h+this.aX,o=d*h+p*f+this.aY}return i.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Gh extends Xf{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let n=0,e=0,t=0,i=0;function s(r,a,l,c){n=r,e=l,t=-3*r+3*a-2*l-c,i=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,f,h){let d=(a-r)/o-(l-r)/(o+f)+(l-a)/f,p=(l-a)/f-(c-a)/(f+h)+(c-l)/h;d*=f,p*=f,s(a,l,d,p)},calc:function(r){const a=r*r,l=a*r;return n+e*r+t*a+i*l}}}const jc=new ue,Qc=new ue,qa=new xc,$a=new xc,Ya=new xc;class qf extends Qi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ue){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,f;this.closed||l>0?o=s[(l-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),o=Qc);const h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=jc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(o.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),qa.initNonuniformCatmullRom(o.x,h.x,d.x,f.x,u,_,g),$a.initNonuniformCatmullRom(o.y,h.y,d.y,f.y,u,_,g),Ya.initNonuniformCatmullRom(o.z,h.z,d.z,f.z,u,_,g)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(o.x,h.x,d.x,f.x,this.tension),$a.initCatmullRom(o.y,h.y,d.y,f.y,this.tension),Ya.initCatmullRom(o.z,h.z,d.z,f.z,this.tension));return i.set(qa.calc(c),$a.calc(c),Ya.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eu(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*l+r*n+t}function Vh(n,e){const t=1-n;return t*t*e}function Wh(n,e){return 2*(1-n)*n*e}function Xh(n,e){return n*n*e}function Gr(n,e,t,i){return Vh(n,e)+Wh(n,t)+Xh(n,i)}function qh(n,e){const t=1-n;return t*t*t*e}function $h(n,e){const t=1-n;return 3*t*t*n*e}function Yh(n,e){return 3*(1-n)*n*n*e}function Kh(n,e){return n*n*n*e}function Vr(n,e,t,i,s){return qh(n,e)+$h(n,t)+Yh(n,i)+Kh(n,s)}class Jh extends Qi{constructor(e=new dt,t=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new dt){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Vr(e,s.x,r.x,a.x,l.x),Vr(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends Qi{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Vr(e,s.x,r.x,a.x,l.x),Vr(e,s.y,r.y,a.y,l.y),Vr(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jh extends Qi{constructor(e=new dt,t=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new dt){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new dt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qh extends Qi{constructor(e=new ue,t=new ue){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ue){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ep extends Qi{constructor(e=new dt,t=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new dt){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(e,s.x,r.x,a.x),Gr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $f extends Qi{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(e,s.x,r.x,a.x),Gr(e,s.y,r.y,a.y),Gr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tp extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new dt){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(eu(l,c.x,o.x,f.x,h.x),eu(l,c.y,o.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new dt().fromArray(s))}return this}}var np=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:qf,CubicBezierCurve:Jh,CubicBezierCurve3:Zh,EllipseCurve:Xf,LineCurve:jh,LineCurve3:Qh,QuadraticBezierCurve:ep,QuadraticBezierCurve3:$f,SplineCurve:tp});class qi extends fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),o=l+1,f=c+1,h=e/l,d=t/c,p=[],u=[],_=[],g=[];for(let m=0;m<f;m++){const S=m*d-a;for(let C=0;C<o;C++){const v=C*h-r;u.push(v,-S,0),_.push(0,0,1),g.push(C/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<l;S++){const C=S+o*m,v=S+o*(m+1),w=S+1+o*(m+1),E=S+1+o*m;p.push(C,v,E),p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ds extends fn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let o=0;const f=[],h=new ue,d=new ue,p=[],u=[],_=[],g=[];for(let m=0;m<=i;m++){const S=[],C=m/i,v=a+C*l,w=e*Math.cos(v),E=Math.sqrt(e*e-w*w);let M=0;m===0&&a===0?M=.5/t:m===i&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const z=A/t,I=s+z*r;h.x=-E*Math.cos(I),h.y=w,h.z=E*Math.sin(I),u.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(z+M,1-C),S.push(o++)}f.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const C=f[m][S+1],v=f[m][S],w=f[m+1][S],E=f[m+1][S+1];(m!==0||a>0)&&p.push(C,v,E),(m!==i-1||c<Math.PI)&&p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vc extends fn{constructor(e=new $f(new ue(-1,-1,0),new ue(-1,1,0),new ue(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const l=new ue,c=new ue,o=new dt;let f=new ue;const h=[],d=[],p=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function _(){for(let C=0;C<t;C++)g(C);g(r===!1?t:0),S(),m()}function g(C){f=e.getPointAt(C/t,f);const v=a.normals[C],w=a.binormals[C];for(let E=0;E<=s;E++){const M=E/s*Math.PI*2,A=Math.sin(M),z=-Math.cos(M);c.x=z*v.x+A*w.x,c.y=z*v.y+A*w.y,c.z=z*v.z+A*w.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=f.x+i*c.x,l.y=f.y+i*c.y,l.z=f.z+i*c.z,h.push(l.x,l.y,l.z)}}function m(){for(let C=1;C<=t;C++)for(let v=1;v<=s;v++){const w=(s+1)*(C-1)+(v-1),E=(s+1)*C+(v-1),M=(s+1)*C+v,A=(s+1)*(C-1)+v;u.push(w,E,A),u.push(E,M,A)}}function S(){for(let C=0;C<=t;C++)for(let v=0;v<=s;v++)o.x=C/t,o.y=v/s,p.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vc(new np[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function mr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(tu(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tu(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=mr(n[t]);for(const s in i)e[s]=i[s]}return e}function tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ip(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const sp={clone:mr,merge:Nn};var rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v4":this.uniforms[i].value=new on().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ap extends ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mn extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lp extends xr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cp extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class up extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _c extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class fp extends _c{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ka=new Gt,nu=new ue,iu=new ue;class Kf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(Ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const So=new ue,Eo=new _n,Si=new ue;class Jf extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(So,Eo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,Eo,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(So,Eo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,Eo,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const as=new ue,su=new dt,ru=new dt;class Jn extends Jf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,su,ru),t.subVectors(ru,su)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dp extends Kf{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=oa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class hp extends _c{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class pp extends Kf{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Zf extends _c{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class jf extends Jf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zs=-90,js=1;class Xl extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Zs,js,e,t);s.layers=this.layers,this.add(s);const r=new Jn(Zs,js,e,t);r.layers=this.layers,this.add(r);const a=new Jn(Zs,js,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Zs,js,e,t);l.layers=this.layers,this.add(l);const c=new Jn(Zs,js,e,t);c.layers=this.layers,this.add(c);const o=new Jn(Zs,js,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(const o of t)this.remove(o);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,o,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,d,p),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class mp extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ou(n,e,t,i){const s=gp(i);switch(t){case Pf:return n*e;case uc:return n*e/s.components*s.byteLength;case da:return n*e/s.components*s.byteLength;case ks:return n*e*2/s.components*s.byteLength;case fc:return n*e*2/s.components*s.byteLength;case Lf:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case dc:return n*e*4/s.components*s.byteLength;case Bo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:case vl:return Math.max(n,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(e,8)/2;case _l:case yl:case Ml:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case ea:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Bl:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ta:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gp(n){switch(n){case Vn:case Tf:return{byteLength:1,components:1};case Kr:case Af:case bi:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case yi:case ac:case jn:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);function Qf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function xp(n){const e=new WeakMap;function t(l,c){const o=l.array,f=l.usage,h=o.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,o,f),l.onUploadCallback();let p;if(o instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=n.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=n.SHORT;else if(o instanceof Uint32Array)p=n.UNSIGNED_INT;else if(o instanceof Int32Array)p=n.INT;else if(o instanceof Int8Array)p=n.BYTE;else if(o instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,o){const f=c.array,h=c.updateRanges;if(n.bindBuffer(o,l),h.length===0)n.bufferSubData(o,0,f);else{h.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<h.length;p++){const u=h[d],_=h[p];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,u=h.length;p<u;p++){const _=h[p];n.bufferSubData(o,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`uniform sampler2D dfgLUT;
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:vp,alphahash_pars_fragment:_p,alphamap_fragment:yp,alphamap_pars_fragment:bp,alphatest_fragment:Mp,alphatest_pars_fragment:wp,aomap_fragment:Sp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:$p,colorspace_pars_fragment:Yp,envmap_fragment:Kp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Zp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:c0,envmap_vertex:Qp,fog_vertex:e0,fog_pars_vertex:t0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:h0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:v0,lightprobes_pars_fragment:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:w0,map_fragment:S0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:I0,morphtarget_pars_vertex:D0,morphtarget_vertex:z0,normal_fragment_begin:k0,normal_fragment_maps:N0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:$0,project_vertex:Y0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:um,transmission_fragment:fm,transmission_pars_fragment:dm,uv_pars_fragment:hm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:vm,backgroundCube_vert:_m,backgroundCube_frag:ym,cube_vert:bm,cube_frag:Mm,depth_vert:wm,depth_frag:Sm,distance_vert:Em,distance_frag:Tm,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Im,meshlambert_vert:Dm,meshlambert_frag:zm,meshmatcap_vert:km,meshmatcap_frag:Nm,meshnormal_vert:Um,meshnormal_frag:Fm,meshphong_vert:Om,meshphong_frag:Bm,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:$m,shadow_frag:Ym,sprite_vert:Km,sprite_frag:Jm},nt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ci={basic:{uniforms:Nn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Nn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Nn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Nn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Nn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new St(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Nn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Nn([nt.points,nt.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Nn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Nn([nt.common,nt.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Nn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Nn([nt.sprite,nt.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Nn([nt.common,nt.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Nn([nt.lights,nt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ci.physical={uniforms:Nn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const To={r:0,b:0,g:0},Zm=new Gt,ed=new Rt;ed.set(-1,0,0,0,1,0,0,0,1);function jm(n,e,t,i,s,r){const a=new St(0);let l=s===!0?0:1,c,o,f=null,h=0,d=null;function p(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){const v=S.backgroundBlurriness>0;C=e.get(C,v)}return C}function u(S){let C=!1;const v=p(S);v===null?g(a,l):v&&v.isColor&&(g(v,1),C=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,C){const v=p(C);v&&v.isCubeTexture?(o===void 0&&(o=new Pt(new $t(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:mr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(C.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(ed),o.material.toneMapped=Nt.getTransfer(v.colorSpace)!==Yt,(f!==v||h!==v.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,f=v,h=v.version,d=n.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Pt(new qi(2,2),new ms({name:"BackgroundMaterial",uniforms:mr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(v.colorSpace)!==Yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,C){S.getRGB(To,Yf(n)),t.buffers.color.setClear(To.r,To.g,To.b,C,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,C=1){a.set(S),l=C,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,g(a,l)},render:u,addToRenderList:_,dispose:m}}function Qm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function l(B,D,Y,O,K){let ne=!1;const te=h(B,O,Y,D);r!==te&&(r=te,o(r.object)),ne=p(B,O,Y,K),ne&&u(B,O,Y,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,v(B,D,Y,O),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function o(B){return n.bindVertexArray(B)}function f(B){return n.deleteVertexArray(B)}function h(B,D,Y,O){const K=O.wireframe===!0;let ne=i[D.id];ne===void 0&&(ne={},i[D.id]=ne);const te=B.isInstancedMesh===!0?B.id:0;let Pe=ne[te];Pe===void 0&&(Pe={},ne[te]=Pe);let le=Pe[Y.id];le===void 0&&(le={},Pe[Y.id]=le);let be=le[K];return be===void 0&&(be=d(c()),le[K]=be),be}function d(B){const D=[],Y=[],O=[];for(let K=0;K<t;K++)D[K]=0,Y[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:O,object:B,attributes:{},index:null}}function p(B,D,Y,O){const K=r.attributes,ne=D.attributes;let te=0;const Pe=Y.getAttributes();for(const le in Pe)if(Pe[le].location>=0){const ye=K[le];let ge=ne[le];if(ge===void 0&&(le==="instanceMatrix"&&B.instanceMatrix&&(ge=B.instanceMatrix),le==="instanceColor"&&B.instanceColor&&(ge=B.instanceColor)),ye===void 0||ye.attribute!==ge||ge&&ye.data!==ge.data)return!0;te++}return r.attributesNum!==te||r.index!==O}function u(B,D,Y,O){const K={},ne=D.attributes;let te=0;const Pe=Y.getAttributes();for(const le in Pe)if(Pe[le].location>=0){let ye=ne[le];ye===void 0&&(le==="instanceMatrix"&&B.instanceMatrix&&(ye=B.instanceMatrix),le==="instanceColor"&&B.instanceColor&&(ye=B.instanceColor));const ge={};ge.attribute=ye,ye&&ye.data&&(ge.data=ye.data),K[le]=ge,te++}r.attributes=K,r.attributesNum=te,r.index=O}function _(){const B=r.newAttributes;for(let D=0,Y=B.length;D<Y;D++)B[D]=0}function g(B){m(B,0)}function m(B,D){const Y=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;Y[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),K[B]!==D&&(n.vertexAttribDivisor(B,D),K[B]=D)}function S(){const B=r.newAttributes,D=r.enabledAttributes;for(let Y=0,O=D.length;Y<O;Y++)D[Y]!==B[Y]&&(n.disableVertexAttribArray(Y),D[Y]=0)}function C(B,D,Y,O,K,ne,te){te===!0?n.vertexAttribIPointer(B,D,Y,K,ne):n.vertexAttribPointer(B,D,Y,O,K,ne)}function v(B,D,Y,O){_();const K=O.attributes,ne=Y.getAttributes(),te=D.defaultAttributeValues;for(const Pe in ne){const le=ne[Pe];if(le.location>=0){let be=K[Pe];if(be===void 0&&(Pe==="instanceMatrix"&&B.instanceMatrix&&(be=B.instanceMatrix),Pe==="instanceColor"&&B.instanceColor&&(be=B.instanceColor)),be!==void 0){const ye=be.normalized,ge=be.itemSize,Ne=e.get(be);if(Ne===void 0)continue;const fe=Ne.buffer,Ue=Ne.type,Oe=Ne.bytesPerElement,We=Ue===n.INT||Ue===n.UNSIGNED_INT||be.gpuType===ac;if(be.isInterleavedBufferAttribute){const Xe=be.data,Ze=Xe.isInterleavedBuffer===!0?Xe.stride:Xe.itemSize,ht=be.offset;if(Xe.isInstancedInterleavedBuffer||Xe.isInstancedBufferAttribute){for(let $e=0;$e<le.locationSize;$e++)m(le.location+$e,Xe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Xe.meshPerAttribute*Xe.count)}else for(let $e=0;$e<le.locationSize;$e++)g(le.location+$e);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let $e=0;$e<le.locationSize;$e++)C(le.location+$e,ge/le.locationSize,Ue,ye,Ze*Oe,(ht+ge/le.locationSize*$e)*Oe,We)}else{if(be.isInstancedBufferAttribute){for(let Xe=0;Xe<le.locationSize;Xe++)m(le.location+Xe,be.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Xe=0;Xe<le.locationSize;Xe++)g(le.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Xe=0;Xe<le.locationSize;Xe++)C(le.location+Xe,ge/le.locationSize,Ue,ye,ge*Oe,ge/le.locationSize*Xe*Oe,We)}}else if(te!==void 0){const ye=te[Pe];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(le.location,ye);break;case 3:n.vertexAttrib3fv(le.location,ye);break;case 4:n.vertexAttrib4fv(le.location,ye);break;default:n.vertexAttrib1fv(le.location,ye)}}}}S()}function w(){z();for(const B in i){const D=i[B];for(const Y in D){const O=D[Y];for(const K in O){const ne=O[K];for(const te in ne)f(ne[te].object),delete ne[te];delete O[K]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;const D=i[B.id];for(const Y in D){const O=D[Y];for(const K in O){const ne=O[K];for(const te in ne)f(ne[te].object),delete ne[te];delete O[K]}}delete i[B.id]}function M(B){for(const D in i){const Y=i[D];for(const O in Y){const K=Y[O];if(K[B.id]===void 0)continue;const ne=K[B.id];for(const te in ne)f(ne[te].object),delete ne[te];delete K[B.id]}}}function A(B){for(const D in i){const Y=i[D],O=B.isInstancedMesh===!0?B.id:0,K=Y[O];if(K!==void 0){for(const ne in K){const te=K[ne];for(const Pe in te)f(te[Pe].object),delete te[Pe];delete K[ne]}delete Y[O],Object.keys(Y).length===0&&delete i[D]}}}function z(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:z,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function eg(n,e,t){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),t.update(o,i,1)}function a(c,o,f){f!==0&&(n.drawArraysInstanced(i,c,o,f),t.update(o,i,f))}function l(c,o,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,f);let d=0;for(let p=0;p<f;p++)d+=o[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function tg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==ri&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){const A=M===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Vn&&M!==jn&&!A&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const f=c(o);f!==o&&(wt("WebGLRenderer:",o,"not supported, using",f,"instead."),o=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:v,maxSamples:w,samples:E}}function ng(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new fs,l=new Rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,p){const u=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||u===null||u.length===0||r&&!g)r?f(null):o();else{const S=r?0:i,C=S*4;let v=m.clippingState||null;c.value=v,v=f(u,d,C,p);for(let w=0;w!==C;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,p,u){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,u!==!0||g===null){const m=p+_*4,S=d.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,v=p;C!==_;++C,v+=4)a.copy(h[C]).applyMatrix4(S,l),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class yc extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Gf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new ms({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:cr});r.uniforms.tEquirect.value=t;const a=new Pt(s,r),l=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Wn),new Xl(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const au=256,ig=3,sg=20,td=256,nd=16,rg=3,og=new ue,ag=new St;class Zr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new Pt(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:l=og}=r,c=this._renderer;this._setSize(a);const o=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(ag));const g=new Xl(i,s,f);return g.position.copy(l),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=u,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(au,ah(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===$r?this._setSize(e.image.length===0?au:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=lu(e,!1,!1),i=Math.log2(e)-ig;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=cg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nd);for(let a=0;a<=i;a++){const l=Zr.lodToRoughness(a,i);if(a>i-rg)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(td*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ug());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function lu(n,e,t){return new yc(n,{minFilter:Ji,generateMipmaps:e,type:bi,colorSpace:ia,depthBuffer:t})}function Qr(n,e,t){return new ms({name:n,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:On,blending:cr,depthTest:!1,depthWrite:!1})}function lg(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function cg(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function ug(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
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
	`)}function cu(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===xa||p===va)if(e.has(d)){const u=e.get(d).texture;return l(u,d.mapping)}else{const u=d.image;if(u&&u.height>0){const _=new yc(u.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",o),l(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,u=p===xa||p===va,_=p===fr||p===$r;if(u||_){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Zr(n)),g=u?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return u&&S&&S.height>0||_&&S&&c(S)?(i===null&&(i=new Zr(n)),g=u?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function l(d,p){return p===xa?d.mapping=fr:p===va&&(d.mapping=$r),d}function c(d){let p=0;const u=6;for(let _=0;_<u;_++)d[_]!==void 0&&p++;return p===u}function o(d){const p=d.target;p.removeEventListener("dispose",o);const u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function f(d){const p=d.target;p.removeEventListener("dispose",f);const u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function dg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Wo("WebGLRenderer: "+i+" extension not supported."),s}}}function hg(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);const _=r.get(u);_&&(e.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function f(u){const _=u.attributes;for(const g in _)e.update(_[g],n.ARRAY_BUFFER)}function h(u){const _=u.index,g=u.attributes.position;let m=0;if(g===void 0)return;const S=_!==null?_.array.length:g.array.length/3-1,C=g.count>=65535?Hf:Bf,v=new C(Math.ceil(S/3)*6,1),w=v.array;if(_!==null){const M=_.array;m=_.version;for(let A=0,z=0;A<S;A+=3){const I=M[A+0],B=M[A+1],D=M[A+2];w[z++]=I,w[z++]=B,w[z++]=B,w[z++]=D,w[z++]=D,w[z++]=I}}else{m=g.version;for(let M=0,A=0;M<S;M+=3){const z=M+0,I=M+1,B=M+2;w[A++]=z,w[A++]=I,w[A++]=I,w[A++]=B,w[A++]=B,w[A++]=z}}v.version=m;const E=r.get(u);E&&e.remove(E),r.set(u,v)}function d(u){const _=r.get(u);if(_){const g=u.index;g!==null&&_.version<g.version&&h(u)}else h(u);return r.get(u)}function p(){for(const u in s){const _=s[u].deref();_!==void 0&&c(_)}}return{get:o,update:f,getWireframeAttribute:d,dispose:p}}function pg(n,e,t){let i;function s(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function o(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),t.update(d,i,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let _=0;for(let g=0;g<p;g++)_+=d[g];t.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=f}function mg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gg(n,e,t){const i=new WeakMap,s=new on;function r(a,l,c){const o=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(l);if(d===void 0||d.count!==h){let z=function(){M.dispose(),i.delete(l),l.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();const p=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let C=0;p===!0&&(C=1),u===!0&&(C=2),_===!0&&(C=3);let v=l.attributes.position.count*C,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*w*4*h),M=new Nf(E,v,w,h);M.type=jn,M.needsUpdate=!0;const A=C*4;for(let I=0;I<h;I++){const B=g[I],D=m[I],Y=S[I],O=v*w*4*I;for(let K=0;K<B.count;K++){const ne=K*A;p===!0&&(s.fromBufferAttribute(B,K),E[O+ne+0]=s.x,E[O+ne+1]=s.y,E[O+ne+2]=s.z,E[O+ne+3]=0),u===!0&&(s.fromBufferAttribute(D,K),E[O+ne+4]=s.x,E[O+ne+5]=s.y,E[O+ne+6]=s.z,E[O+ne+7]=0),_===!0&&(s.fromBufferAttribute(Y,K),E[O+ne+8]=s.x,E[O+ne+9]=s.y,E[O+ne+10]=s.z,E[O+ne+11]=Y.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new dt(v,w)},i.set(l,d),l.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<o.length;_++)p+=o[_];const u=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function xg(n,e,t,i,s){let r=new WeakMap;function a(o){const f=s.render.frame,h=o.geometry,d=e.get(o,h);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==f&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,f))),o.isSkinnedMesh){const p=o.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return d}function l(){r=new WeakMap}function c(o){const f=o.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}const vg={[vf]:"LINEAR_TONE_MAPPING",[_f]:"REINHARD_TONE_MAPPING",[yf]:"CINEON_TONE_MAPPING",[bf]:"ACES_FILMIC_TONE_MAPPING",[wf]:"AGX_TONE_MAPPING",[Sf]:"NEUTRAL_TONE_MAPPING",[Mf]:"CUSTOM_TONE_MAPPING"};function _g(n,e,t,i,s,r){const a=new Xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,o=null;const f=new fn;f.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ct([0,2,0,0,2,0],2));const h=new ap({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(f,h),p=new jf(-1,1,1,-1,0,1);let u=null,_=null,g=!1,m,S=null,C=[],v=!1;this.setSize=function(w,E){a.setSize(w,E),l!==null&&l.setSize(w,E),c!==null&&c.setSize(w,E);for(let M=0;M<C.length;M++){const A=C[M];A.setSize&&A.setSize(w,E)}},this.setEffects=function(w){C=w,v=C.length>0&&C[0].isRenderPass===!0;const E=a.width,M=a.height;C.length>0&&l===null&&(l=new Xn(E,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}),c=new Xn(E,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&C.some(z=>z.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&o===null&&(o=new pr(E,M),r===!0&&(o.format=hs,o.type=dr)),a.dispose(),a.depthTexture=A?o:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let z=0;z<C.length;z++){const I=C[z];I.setSize&&I.setSize(E,M),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(w,E){if(g||w.toneMapping===Di&&C.length===0)return!1;if(S=E,E!==null){const M=E.width,A=E.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(w,E){w.toneMapping=m,g=!0;let M=a,A=l;for(let z=0;z<C.length;z++){const I=C[z];I.enabled!==!1&&(I.render(w,A,M,E),I.needsSwap!==!1&&(M=A,A=A===l?c:l))}if(u!==w.outputColorSpace||_!==w.toneMapping){u=w.outputColorSpace,_=w.toneMapping,h.defines={},Nt.getTransfer(u)===Yt&&(h.defines.SRGB_TRANSFER="");const z=vg[_];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(S),w.render(d,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}const id=new Dn,sd=new pr(1,1),rd=new Vf(1),od=new Nf,ad=new mh,ld=new Gf,fu=[],du=[],hu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=du[e];t===void 0&&(t=new Int32Array(e),du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Sg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;mu.set(i),n.uniformMatrix2fv(this.addr,!1,mu),mn(t,i)}}function Eg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;pu.set(i),n.uniformMatrix3fv(this.addr,!1,pu),mn(t,i)}}function Tg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),mn(t,i)}}function Ag(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Lg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function ma(n){return n.version===0&&(n.compareFunction=zf,n.needsUpdate=!0),n}function kg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(sd):r=id,t.setTexture2D(e||r,s)}function Ng(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ad,s)}function Ug(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(rd):r=ld,t.setTextureCube(e||r,s)}function Fg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||od,s)}function Og(n){switch(n){case 5126:return yg;case 35664:return bg;case 35665:return Mg;case 35666:return wg;case 35674:return Sg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Ig;case 36295:return Dg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function Bg(n,e){n.uniform1fv(this.addr,e)}function Hg(n,e){const t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gg(n,e){const t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vg(n,e){const t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function Wg(n,e){const t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xg(n,e){const t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qg(n,e){const t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $g(n,e){n.uniform1iv(this.addr,e)}function Yg(n,e){n.uniform2iv(this.addr,e)}function Kg(n,e){n.uniform3iv(this.addr,e)}function Jg(n,e){n.uniform4iv(this.addr,e)}function Zg(n,e){n.uniform1uiv(this.addr,e)}function jg(n,e){n.uniform2uiv(this.addr,e)}function Qg(n,e){n.uniform3uiv(this.addr,e)}function ex(n,e){n.uniform4uiv(this.addr,e)}function tx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ma(sd):a=id;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function nx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function ix(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ma(rd):a=ld;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function sx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||od,r[a])}function rx(n){switch(n){case 5126:return Bg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return $g;case 35667:case 35671:return Yg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Zg;case 36294:return jg;case 36295:return Qg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ox{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Og(t.type)}}class ax{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}}class lx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function gu(n,e){n.seq.push(e),n.map[e.id]=e}function cx(n,e,t){const i=n.name,s=i.length;for(Ja.lastIndex=0;;){const r=Ja.exec(i),a=Ja.lastIndex;let l=r[1];const c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){gu(t,o===void 0?new ox(l,n,e):new ax(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new lx(l),gu(t,h)),t=h}}}class qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);cx(l,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function xu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ux=37297;let fx=0;function dx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const vu=new Rt;function hx(n){Nt._getMatrix(vu,Nt.workingColorSpace,n);const e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _u(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(e),l)}else return r}function px(n,e){const t=hx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const mx={[vf]:"Linear",[_f]:"Reinhard",[yf]:"Cineon",[bf]:"ACESFilmic",[wf]:"AgX",[Sf]:"Neutral",[Mf]:"Custom"};function gx(n,e){const t=mx[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ao=new ue;function xx(){Nt.getLuminanceCoefficients(Ao);const n=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function _x(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Nr(n){return n!==""}function yu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(n){return n.replace(bx,Mx)}function Mx(n,e){const t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ql(t)}const wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(wx,Sx)}function Sx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Ex={[Or]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function Tx(n){return Ex[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ax={[$r]:"ENVMAP_MODE_REFRACTION"};function Rx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cx={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Px(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[n.combine]||"ENVMAP_BLENDING_NONE"}function Lx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=Tx(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Rx(t),h=Px(t),d=vx(t),p=_x(r),u=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`)):(_=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),g=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Di?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,px("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),a=ql(a),a=yu(a,t),a=bu(a,t),l=ql(l),l=yu(l,t),l=bu(l,t),a=Mu(a),l=Mu(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+_+a,C=m+g+l,v=xu(s,s.VERTEX_SHADER,S),w=xu(s,s.FRAGMENT_SHADER,C);s.attachShader(u,v),s.attachShader(u,w),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function E(I){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(u)||"",D=s.getShaderInfoLog(v)||"",Y=s.getShaderInfoLog(w)||"",O=B.trim(),K=D.trim(),ne=Y.trim();let te=!0,Pe=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,v,w);else{const le=_u(s,v,"vertex"),be=_u(s,w,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+le+`
`+be)}else O!==""?wt("WebGLProgram: Program Info Log:",O):(K===""||ne==="")&&(Pe=!1);Pe&&(I.diagnostics={runnable:te,programLog:O,vertexShader:{log:K,prefix:_},fragmentShader:{log:ne,prefix:g}})}s.deleteShader(v),s.deleteShader(w),M=new qo(s,u),A=yx(s,u)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(u,ux)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=w,this}let Ix=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zx(e),t.set(e,i)),i}}class zx{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}}function kx(n){return n===ks||n===ea||n===ta}function Nx(n,e,t,i,s,r){const a=new Uf,l=new Dx,c=new Set,o=[],f=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function u(M,A,z,I,B,D){const Y=I.fog,O=B.geometry,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,te=e.get(M.envMap||K,ne),Pe=d[M.type];let le=i.precision;M.precision!==null&&(le=i.getMaxPrecision(M.precision),le!==M.precision&&wt("WebGLProgram.getParameters:",M.precision,"not supported, using",le,"instead."));const be=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=be!==void 0?be.length:0;let ge=0;O.morphAttributes.position!==void 0&&(ge=1),O.morphAttributes.normal!==void 0&&(ge=2),O.morphAttributes.color!==void 0&&(ge=3);let Ne,fe,Ue,Oe;if(Pe){const Le=Ci[Pe];Ne=Le.vertexShader,fe=Le.fragmentShader}else{Ne=M.vertexShader,fe=M.fragmentShader;const Le=l.getVertexShaderStage(M),at=l.getFragmentShaderStage(M);l.update(M,Le,at),Ue=Le.id,Oe=at.id}const We=n.getRenderTarget(),Xe=n.state.buffers.depth.getReversed(),Ze=B.isInstancedMesh===!0,ht=B.isBatchedMesh===!0,$e=!!M.map,pt=!!M.matcap,it=!!te,ot=it&&te.isPMREMTexture===!0,vt=!!M.aoMap,It=!!M.lightMap,Dt=!!M.bumpMap&&M.wireframe===!1,Mt=!!M.normalMap,Jt=!!M.displacementMap,Be=!!M.emissiveMap,Ke=!!M.metalnessMap,lt=!!M.roughnessMap,ut=M.anisotropy>0,ie=M.clearcoat>0,zt=M.diffuseRoughness>0,ft=M.dispersion>0,ct=M.retroreflectivity>0,qe=M.iridescence>0,yt=M.sheen>0,W=M.transmission>0,j=ut&&!!M.anisotropyMap,L=ie&&!!M.clearcoatMap,R=ie&&!!M.clearcoatNormalMap,J=ie&&!!M.clearcoatRoughnessMap,we=zt&&!!M.diffuseRoughnessMap,de=qe&&!!M.iridescenceMap,Ce=qe&&!!M.iridescenceThicknessMap,ze=yt&&!!M.sheenColorMap,Se=yt&&!!M.sheenRoughnessMap,T=!!M.specularMap,k=!!M.specularColorMap,P=!!M.specularIntensityMap,Z=W&&!!M.transmissionMap,V=W&&!!M.thicknessMap,xe=!!M.gradientMap,pe=!!M.alphaMap,Q=M.alphaTest>0,Te=!!M.alphaHash,Ye=!!M.extensions;let ke=Di;M.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ke=n.toneMapping);const He=ot?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,Ge={shaderID:Pe,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:fe,defines:M.defines,customVertexShaderID:Ue,customFragmentShaderID:Oe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:le,batching:ht,batchingColor:ht&&B._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&B.instanceColor!==null,instancingMorph:Ze&&B.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:pt,envMap:it,envMapMode:it&&te.mapping,envMapPMREM:ot,envMapMaxLod:ot?He.length-1:null,envMapSize:ot?He[0].width:null,aoMap:vt,lightMap:It,bumpMap:Dt,normalMap:Mt,displacementMap:Jt,emissiveMap:Be,normalMapObjectSpace:Mt&&M.normalMapType===Yd,normalMapTangentSpace:Mt&&M.normalMapType===na,packedNormalMap:Mt&&M.normalMapType===na&&kx(M.normalMap.format),metalnessMap:Ke,roughnessMap:lt,anisotropy:ut,anisotropyMap:j,clearcoat:ie,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:zt,diffuseRoughnessMap:we,dispersion:ft,retroreflection:ct,iridescence:qe,iridescenceMap:de,iridescenceThicknessMap:Ce,sheen:yt,sheenColorMap:ze,sheenRoughnessMap:Se,specularMap:T,specularColorMap:k,specularIntensityMap:P,transmission:W,transmissionMap:Z,thicknessMap:V,gradientMap:xe,opaque:M.transparent===!1&&M.blending===Br&&M.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:Te,combine:M.combine,mapUv:$e&&p(M.map.channel),aoMapUv:vt&&p(M.aoMap.channel),lightMapUv:It&&p(M.lightMap.channel),bumpMapUv:Dt&&p(M.bumpMap.channel),normalMapUv:Mt&&p(M.normalMap.channel),displacementMapUv:Jt&&p(M.displacementMap.channel),emissiveMapUv:Be&&p(M.emissiveMap.channel),metalnessMapUv:Ke&&p(M.metalnessMap.channel),roughnessMapUv:lt&&p(M.roughnessMap.channel),anisotropyMapUv:j&&p(M.anisotropyMap.channel),clearcoatMapUv:L&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(M.sheenRoughnessMap.channel),specularMapUv:T&&p(M.specularMap.channel),specularColorMapUv:k&&p(M.specularColorMap.channel),specularIntensityMapUv:P&&p(M.specularIntensityMap.channel),transmissionMapUv:Z&&p(M.transmissionMap.channel),thicknessMapUv:V&&p(M.thicknessMap.channel),alphaMapUv:pe&&p(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Mt||ut),vertexNormals:!!O.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&($e||pe),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||O.attributes.normal===void 0&&Mt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Xe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ge,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&Nt.getTransfer(M.map.colorSpace)===Yt,decodeVideoTextureEmissive:Be&&M.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(M.emissiveMap.colorSpace)===Yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wi,flipSided:M.side===On,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function _(M){const A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(const z in M.defines)A.push(z),A.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(g(A,M),m(A,M),A.push(n.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function g(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapPMREM),M.push(A.envMapMaxLod),M.push(A.envMapSize),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.diffuseRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.numLightProbeGrids),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function m(M,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function S(M){const A=d[M.type];let z;if(A){const I=Ci[A];z=sp.clone(I.uniforms)}else z=M.uniforms;return z}function C(M,A){let z=f.get(A);return z!==void 0?++z.usedTimes:(z=new Lx(n,A,M,s),o.push(z),f.set(A,z)),z}function v(M){if(--M.usedTimes===0){const A=o.indexOf(M);o[A]=o[o.length-1],o.pop(),f.delete(M.cacheKey),M.destroy()}}function w(M){l.remove(M)}function E(){l.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:S,acquireProgram:C,releaseProgram:v,releaseShaderCache:w,programs:o,dispose:E}}function Ux(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Su(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Eu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,u,_,g,m){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:p,material:u,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=u,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=g,S.group=m),e++,S}function c(d,p,u,_,g,m,S){S.reversedDepth===!0&&(g=-g);const C=l(d,p,u,_,g,m);u.transmission>0?i.push(C):u.transparent===!0?s.push(C):t.push(C)}function o(d,p,u,_,g,m){const S=l(d,p,u,_,g,m);u.transmission>0?i.unshift(S):u.transparent===!0?s.unshift(S):t.unshift(S)}function f(d,p){t.length>1&&t.sort(d||Fx),i.length>1&&i.sort(p||Su),s.length>1&&s.sort(p||Su)}function h(){for(let d=e,p=n.length;d<p;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:h,sort:f}}function Ox(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Eu,n.set(i,[a])):s>=r.length?(a=new Eu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ue,color:new St};break;case"SpotLight":t={position:new ue,direction:new ue,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return n[e.id]=t,t}}}function Hx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Gx=0;function Vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wx(n){const e=new Bx,t=Hx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new ue);const s=new ue,r=new Gt,a=new Gt;function l(o){let f=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,u=0,_=0,g=0,m=0,S=0,C=0,v=0,w=0,E=0,M=0,A=0,z=0,I=0;o.sort(Vx);for(let D=0,Y=o.length;D<Y;D++){const O=o[D],K=O.color,ne=O.intensity,te=O.distance;let Pe=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ks?Pe=O.shadow.map.texture:Pe=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=K.r*ne,h+=K.g*ne,d+=K.b*ne;else if(O.isLightProbe){for(let le=0;le<9;le++)i.probe[le].addScaledVector(O.sh.coefficients[le],ne);I++}else if(O.isSunLight){const le=e.get(O);if(le.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const be=O.shadow,ye=t.get(O);ye.shadowIntensity=be.intensity,ye.shadowBias=be.bias,ye.shadowNormalBias=be.normalBias,ye.shadowRadius=be.radius,ye.shadowMapSize.copy(be.mapSize).multiply(be.getFrameExtents()),i.sunShadow[u]=ye,i.sunShadowMap[u]=Pe;const ge=be.getViewportCount();for(let Ne=0;Ne<ge;Ne++)i.sunShadowMatrix[_+Ne]=be.getMatrix(Ne),i.sunShadowCascade[_+Ne]=be._cascadeData[Ne];_+=ge,u++}i.sun[p]=le,p++}else if(O.isDirectionalLight){const le=e.get(O);if(le.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const be=O.shadow,ye=t.get(O);ye.shadowIntensity=be.intensity,ye.shadowBias=be.bias,ye.shadowNormalBias=be.normalBias,ye.shadowRadius=be.radius,ye.shadowMapSize=be.mapSize,i.directionalShadow[g]=ye,i.directionalShadowMap[g]=Pe,i.directionalShadowMatrix[g]=O.shadow.matrix,w++}i.directional[g]=le,g++}else if(O.isSpotLight){const le=e.get(O);le.position.setFromMatrixPosition(O.matrixWorld),le.color.copy(K).multiplyScalar(ne),le.distance=te,le.coneCos=Math.cos(O.angle),le.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),le.decay=O.decay,i.spot[S]=le;const be=O.shadow;if(O.map&&(i.spotLightMap[A]=O.map,A++,be.updateMatrices(O),O.castShadow&&z++),i.spotLightMatrix[S]=be.matrix,O.castShadow){const ye=t.get(O);ye.shadowIntensity=be.intensity,ye.shadowBias=be.bias,ye.shadowNormalBias=be.normalBias,ye.shadowRadius=be.radius,ye.shadowMapSize=be.mapSize,i.spotShadow[S]=ye,i.spotShadowMap[S]=Pe,M++}S++}else if(O.isRectAreaLight){const le=e.get(O);le.color.copy(K).multiplyScalar(ne),le.halfWidth.set(O.width*.5,0,0),le.halfHeight.set(0,O.height*.5,0),i.rectArea[C]=le,C++}else if(O.isPointLight){const le=e.get(O);if(le.color.copy(O.color).multiplyScalar(O.intensity),le.distance=O.distance,le.decay=O.decay,O.castShadow){const be=O.shadow,ye=t.get(O);ye.shadowIntensity=be.intensity,ye.shadowBias=be.bias,ye.shadowNormalBias=be.normalBias,ye.shadowRadius=be.radius,ye.shadowMapSize=be.mapSize,ye.shadowCameraNear=be.camera.near,ye.shadowCameraFar=be.camera.far,i.pointShadow[m]=ye,i.pointShadowMap[m]=Pe,i.pointShadowMatrix[m]=O.shadow.matrix,E++}i.point[m]=le,m++}else if(O.isHemisphereLight){const le=e.get(O);le.skyColor.copy(O.color).multiplyScalar(ne),le.groundColor.copy(O.groundColor).multiplyScalar(ne),i.hemi[v]=le,v++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=nt.LTC_FLOAT_1,i.rectAreaLTC2=nt.LTC_FLOAT_2):(i.rectAreaLTC1=nt.LTC_HALF_1,i.rectAreaLTC2=nt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const B=i.hash;(B.sunLength!==p||B.directionalLength!==g||B.pointLength!==m||B.spotLength!==S||B.rectAreaLength!==C||B.hemiLength!==v||B.numSunShadows!==u||B.numDirectionalShadows!==w||B.numPointShadows!==E||B.numSpotShadows!==M||B.numSpotMaps!==A||B.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=C,i.point.length=m,i.hemi.length=v,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+A-z,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,B.sunLength=p,B.directionalLength=g,B.pointLength=m,B.spotLength=S,B.rectAreaLength=C,B.hemiLength=v,B.numSunShadows=u,B.numDirectionalShadows=w,B.numPointShadows=E,B.numSpotShadows=M,B.numSpotMaps=A,B.numLightProbes=I,i.version=Gx++)}function c(o,f){let h=0,d=0,p=0,u=0,_=0,g=0;const m=f.matrixWorldInverse;for(let S=0,C=o.length;S<C;S++){const v=o[S];if(v.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),h++}else if(v.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(v.isSpotLight){const w=i.spot[u];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Tu(n){const e=new Wx(n),t=[],i=[],s=[];function r(h){f.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function o(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Xx(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new Tu(n),e.set(s,[l])):r>=a.length?(l=new Tu(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Yx=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],Kx=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],Au=new Gt,Tr=new ue,Za=new ue;function Jx(n,e,t){let i=new hr;const s=new dt,r=new dt,a=new on,l=new cp,c=new up,o={},f=t.maxTextureSize,h={[zs]:On,[On]:zs,[Wi]:Wi},d=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:qx,fragmentShader:$x}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const u=new fn;u.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pt(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(E,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ed&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);const z=n.getRenderTarget(),I=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),D=n.state;D.setBlending(cr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const Y=m!==this.type;Y&&M.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(K=>K.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,K=E.length;O<K;O++){const ne=E[O],te=ne.shadow;if(te===void 0){wt("WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);const Pe=te.getFrameExtents();s.multiply(Pe),r.copy(te.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Pe.x),s.x=r.x*Pe.x,te.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Pe.y),s.y=r.y*Pe.y,te.mapSize.y=r.y));const le=n.state.buffers.depth.getReversed();if(te.camera._reversedDepth=le,te.map===null||Y===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===kr){if(ne.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new Xn(s.x,s.y,{format:ks,type:bi,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),te.map.texture.name=ne.name+".shadowMap",te.map.depthTexture=new pr(s.x,s.y,jn),te.map.depthTexture.name=ne.name+".shadowMapDepth",te.map.depthTexture.format=ps,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Sn,te.map.depthTexture.magFilter=Sn}else ne.isPointLight?(te.map=new yc(s.x),te.map.depthTexture=new Vf(s.x,yi)):(te.map=new Xn(s.x,s.y),te.map.depthTexture=new pr(s.x,s.y,yi)),te.map.depthTexture.name=ne.name+".shadowMap",te.map.depthTexture.format=ps,this.type===Or?(te.map.depthTexture.compareFunction=le?Df:If,te.map.depthTexture.minFilter=Wn,te.map.depthTexture.magFilter=Wn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Sn,te.map.depthTexture.magFilter=Sn);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==s.x||te.map.height!==s.y)&&te.map.setSize(s.x,s.y);const be=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();ne.isPointLight!==!0&&te.updateMatrices(ne,A);const ye=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:A.layers;for(let ge=0;ge<be;ge++){const Ne=te.getCamera(ge);if(ne.isPointLight){const fe=te.camera,Ue=te.matrix,Oe=ne.distance||fe.far;Oe!==fe.far&&(fe.far=Oe,fe.updateProjectionMatrix()),Tr.setFromMatrixPosition(ne.matrixWorld),fe.position.copy(Tr),Za.copy(fe.position),Za.add(Yx[ge]),fe.up.copy(Kx[ge]),fe.lookAt(Za),fe.updateMatrixWorld(),Ue.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Au.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),te._frustum.setFromProjectionMatrix(Au,fe.coordinateSystem,fe.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)n.setRenderTarget(te.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(te.map),n.clear());const fe=te.getViewport(ge);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),D.viewport(a)}i=te.getFrustum(ge),v(M,A,Ne,ne,ye,this.type)}te.isPointLightShadow!==!0&&this.type===kr&&S(te,A),te.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(z,I,B)};function S(E,M){const A=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xn(s.x,s.y,{format:ks,type:bi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,A,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,A,p,_,null)}function C(E,M,A,z){let I=null;const B=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)I=B;else if(I=A.isPointLight===!0?c:l,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const D=I.uuid,Y=M.uuid;let O=o[D];O===void 0&&(O={},o[D]=O);let K=O[Y];K===void 0&&(K=I.clone(),O[Y]=K,M.addEventListener("dispose",w)),I=K}if(I.visible=M.visible,I.wireframe=M.wireframe,z===kr?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:h[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const D=n.properties.get(I);D.light=A}return I}function v(E,M,A,z,I,B){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===kr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=e.update(E),K=E.material;if(Array.isArray(K)){const ne=O.groups;for(let te=0,Pe=ne.length;te<Pe;te++){const le=ne[te],be=K[le.materialIndex];if(be&&be.visible){const ye=C(E,be,z,B);E.onBeforeShadow(n,E,M,A,O,ye,le),n.renderBufferDirect(A,null,O,ye,E,le),E.onAfterShadow(n,E,M,A,O,ye,le)}}}else if(K.visible){const ne=C(E,K,z,B);E.onBeforeShadow(n,E,M,A,O,ne,null),n.renderBufferDirect(A,null,O,ne,E,null),E.onAfterShadow(n,E,M,A,O,ne,null)}}const Y=E.children;for(let O=0,K=Y.length;O<K;O++)v(Y[O],M,A,z,I,B)}function w(E){E.target.removeEventListener("dispose",w);for(const A in o){const z=o[A],I=E.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function Zx(n,e){function t(){let P=!1;const Z=new on;let V=null;const xe=new on(0,0,0,0);return{setMask:function(pe){V!==pe&&!P&&(n.colorMask(pe,pe,pe,pe),V=pe)},setLocked:function(pe){P=pe},setClear:function(pe,Q,Te,Ye,ke){ke===!0&&(pe*=Ye,Q*=Ye,Te*=Ye),Z.set(pe,Q,Te,Ye),xe.equals(Z)===!1&&(n.clearColor(pe,Q,Te,Ye),xe.copy(Z))},reset:function(){P=!1,V=null,xe.set(-1,0,0,0)}}}function i(){let P=!1,Z=!1,V=null,xe=null,pe=null;return{setReversed:function(Q){if(Z!==Q){const Te=e.get("EXT_clip_control");Q?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),Z=Q;const Ye=pe;pe=null,this.setClear(Ye)}},getReversed:function(){return Z},setTest:function(Q){Q?Xe(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(Q){V!==Q&&!P&&(n.depthMask(Q),V=Q)},setFunc:function(Q){if(Z&&(Q=rh[Q]),xe!==Q){switch(Q){case al:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case qr:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Q}},setLocked:function(Q){P=Q},setClear:function(Q){pe!==Q&&(pe=Q,Z&&(Q=1-Q),n.clearDepth(Q))},reset:function(){P=!1,V=null,xe=null,pe=null,Z=!1}}}function s(){let P=!1,Z=null,V=null,xe=null,pe=null,Q=null,Te=null,Ye=null,ke=null;return{setTest:function(He){P||(He?Xe(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(He){Z!==He&&!P&&(n.stencilMask(He),Z=He)},setFunc:function(He,Ge,Le){(V!==He||xe!==Ge||pe!==Le)&&(n.stencilFunc(He,Ge,Le),V=He,xe=Ge,pe=Le)},setOp:function(He,Ge,Le){(Q!==He||Te!==Ge||Ye!==Le)&&(n.stencilOp(He,Ge,Le),Q=He,Te=Ge,Ye=Le)},setLocked:function(He){P=He},setClear:function(He){ke!==He&&(n.clearStencil(He),ke=He)},reset:function(){P=!1,Z=null,V=null,xe=null,pe=null,Q=null,Te=null,Ye=null,ke=null}}}const r=new t,a=new i,l=new s;let c={};const o=new WeakMap;let f={},h={},d={},p=new WeakMap,u=[],_=null,g=!1,m=null,S=null,C=null,v=null,w=null,E=null,M=null,A=new St(0,0,0),z=0,I=!1,B=null,D=null,Y=null,O=null,K=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,Pe=0;const le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(Pe=parseFloat(/^WebGL (\d)/.exec(le)[1]),te=Pe>=1):le.indexOf("OpenGL ES")!==-1&&(Pe=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),te=Pe>=2);let be=null,ye={};const ge=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),fe=new on().fromArray(ge),Ue=new on().fromArray(Ne);function Oe(P,Z,V,xe){const pe=new Uint8Array(4),Q=n.createTexture();n.bindTexture(P,Q),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<V;Te++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(Z+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return Q}const We={};We[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Xe(n.DEPTH_TEST),a.setFunc(qr),Dt(!1),Mt(Ec),Xe(n.CULL_FACE),vt(cr);function Xe(P){f[P]!==!0&&(n.enable(P),f[P]=!0)}function Ze(P){f[P]!==!1&&(n.disable(P),f[P]=!1)}function ht(P,Z){return d[P]!==Z?(n.bindFramebuffer(P,Z),d[P]=Z,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Z),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function $e(P,Z){let V=u,xe=!1;if(P){V=p.get(Z),V===void 0&&(V=[],p.set(Z,V));const pe=P.textures;if(V.length!==pe.length||V[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Te=pe.length;Q<Te;Q++)V[Q]=n.COLOR_ATTACHMENT0+Q;V.length=pe.length,xe=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,xe=!0);xe&&n.drawBuffers(V)}function pt(P){return _!==P?(n.useProgram(P),_=P,!0):!1}const it={[sr]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Rd]:n.FUNC_REVERSE_SUBTRACT};it[Cd]=n.MIN,it[Pd]=n.MAX;const ot={[Ld]:n.ZERO,[Id]:n.ONE,[Dd]:n.SRC_COLOR,[gf]:n.SRC_ALPHA,[Od]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[kd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[xf]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Nd]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[Hd]:n.ONE_MINUS_CONSTANT_COLOR,[Gd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(P,Z,V,xe,pe,Q,Te,Ye,ke,He){if(P===cr){g===!0&&(Ze(n.BLEND),g=!1);return}if(g===!1&&(Xe(n.BLEND),g=!0),P!==Td){if(P!==m||He!==I){if((S!==sr||w!==sr)&&(n.blendEquation(n.FUNC_ADD),S=sr,w=sr),He)switch(P){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Vt("WebGLState: Invalid blending: ",P);break}else switch(P){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ac:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",P);break}C=null,v=null,E=null,M=null,A.set(0,0,0),z=0,m=P,I=He}return}pe=pe||Z,Q=Q||V,Te=Te||xe,(Z!==S||pe!==w)&&(n.blendEquationSeparate(it[Z],it[pe]),S=Z,w=pe),(V!==C||xe!==v||Q!==E||Te!==M)&&(n.blendFuncSeparate(ot[V],ot[xe],ot[Q],ot[Te]),C=V,v=xe,E=Q,M=Te),(Ye.equals(A)===!1||ke!==z)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ke),A.copy(Ye),z=ke),m=P,I=!1}function It(P,Z){P.side===Wi?Ze(n.CULL_FACE):Xe(n.CULL_FACE);let V=P.side===On;Z&&(V=!V),Dt(V),P.blending===Br&&P.transparent===!1?vt(cr):vt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const xe=P.stencilWrite;l.setTest(xe),xe&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Be(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(P){B!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),B=P)}function Mt(P){P!==wd?(Xe(n.CULL_FACE),P!==D&&(P===Ec?n.cullFace(n.BACK):P===Sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),D=P}function Jt(P){P!==Y&&(te&&n.lineWidth(P),Y=P)}function Be(P,Z,V){P?(Xe(n.POLYGON_OFFSET_FILL),(O!==Z||K!==V)&&(O=Z,K=V,a.getReversed()&&(Z=-Z,V=-V),n.polygonOffset(Z,V))):Ze(n.POLYGON_OFFSET_FILL)}function Ke(P){P?Xe(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function lt(P){P===void 0&&(P=n.TEXTURE0+ne-1),be!==P&&(n.activeTexture(P),be=P)}function ut(P,Z,V){V===void 0&&(be===null?V=n.TEXTURE0+ne-1:V=be);let xe=ye[V];xe===void 0&&(xe={type:void 0,texture:void 0},ye[V]=xe),(xe.type!==P||xe.texture!==Z)&&(be!==V&&(n.activeTexture(V),be=V),n.bindTexture(P,Z||We[P]),xe.type=P,xe.texture=Z)}function ie(){const P=ye[be];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ct(){try{n.texSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function qe(){try{n.texSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function W(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function j(){try{n.texStorage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function L(){try{n.texStorage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function R(){try{n.texImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function J(){try{n.texImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function we(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function de(P,Z){h[P]!==Z&&(n.pixelStorei(P,Z),h[P]=Z)}function Ce(P){fe.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),fe.copy(P))}function ze(P){Ue.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Ue.copy(P))}function Se(P,Z){let V=o.get(Z);V===void 0&&(V=new WeakMap,o.set(Z,V));let xe=V.get(P);xe===void 0&&(xe=n.getUniformBlockIndex(Z,P.name),n.uniformBlockBinding(Z,xe,xe),V.set(P,xe))}function T(P,Z,V){const pe=o.get(Z).get(P);c[pe]!==V&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,V),c[pe]=V)}function k(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},be=null,ye={},d={},c={},p=new WeakMap,u=[],_=null,g=!1,m=null,S=null,C=null,v=null,w=null,E=null,M=null,A=new St(0,0,0),z=0,I=!1,B=null,D=null,Y=null,O=null,K=null,fe.set(0,0,n.canvas.width,n.canvas.height),Ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Xe,disable:Ze,bindFramebuffer:ht,drawBuffers:$e,useProgram:pt,setBlending:vt,setMaterial:It,setFlipSided:Dt,setCullFace:Mt,setLineWidth:Jt,setPolygonOffset:Be,setScissorTest:Ke,activeTexture:lt,bindTexture:ut,unbindTexture:ie,compressedTexImage2D:zt,compressedTexImage3D:ft,texImage2D:R,texImage3D:J,pixelStorei:de,getParameter:we,updateUBOMapping:Se,uniformBlockBinding:T,texStorage2D:j,texStorage3D:L,texSubImage2D:ct,texSubImage3D:qe,compressedTexSubImage2D:yt,compressedTexSubImage3D:W,scissor:Ce,viewport:ze,reset:k}}function jx(n,e,t,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new dt,f=new WeakMap,h=new Set;let d;const p=new WeakMap,u=new Set,_=new FinalizationRegistry(L=>u.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return g?new OffscreenCanvas(L,R):ra("canvas")}function S(L,R,J){let we=1;const de=j(L);if((de.width>J||de.height>J)&&(we=J/Math.max(de.width,de.height)),we<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ce=Math.floor(we*de.width),ze=Math.floor(we*de.height);d===void 0&&(d=m(Ce,ze));const Se=R?m(Ce,ze):d;return Se.width=Ce,Se.height=ze,Se.getContext("2d").drawImage(L,0,0,Ce,ze),wt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ce+"x"+ze+")."),Se}else return"data"in L&&wt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function C(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,R,J,we,de,Ce=!1){if(L!==null){if(n[L]!==void 0)return n[L];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ze;we&&(ze=e.get("EXT_texture_norm16"),ze||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Se=R;if(R===n.RED&&(J===n.FLOAT&&(Se=n.R32F),J===n.HALF_FLOAT&&(Se=n.R16F),J===n.UNSIGNED_BYTE&&(Se=n.R8),J===n.UNSIGNED_SHORT&&ze&&(Se=ze.R16_EXT),J===n.SHORT&&ze&&(Se=ze.R16_SNORM_EXT)),R===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(Se=n.R8UI),J===n.UNSIGNED_SHORT&&(Se=n.R16UI),J===n.UNSIGNED_INT&&(Se=n.R32UI),J===n.BYTE&&(Se=n.R8I),J===n.SHORT&&(Se=n.R16I),J===n.INT&&(Se=n.R32I)),R===n.RG&&(J===n.FLOAT&&(Se=n.RG32F),J===n.HALF_FLOAT&&(Se=n.RG16F),J===n.UNSIGNED_BYTE&&(Se=n.RG8),J===n.UNSIGNED_SHORT&&ze&&(Se=ze.RG16_EXT),J===n.SHORT&&ze&&(Se=ze.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(Se=n.RG8UI),J===n.UNSIGNED_SHORT&&(Se=n.RG16UI),J===n.UNSIGNED_INT&&(Se=n.RG32UI),J===n.BYTE&&(Se=n.RG8I),J===n.SHORT&&(Se=n.RG16I),J===n.INT&&(Se=n.RG32I)),R===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(Se=n.RGB8UI),J===n.UNSIGNED_SHORT&&(Se=n.RGB16UI),J===n.UNSIGNED_INT&&(Se=n.RGB32UI),J===n.BYTE&&(Se=n.RGB8I),J===n.SHORT&&(Se=n.RGB16I),J===n.INT&&(Se=n.RGB32I)),R===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(Se=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(Se=n.RGBA16UI),J===n.UNSIGNED_INT&&(Se=n.RGBA32UI),J===n.BYTE&&(Se=n.RGBA8I),J===n.SHORT&&(Se=n.RGBA16I),J===n.INT&&(Se=n.RGBA32I)),R===n.RGB&&(J===n.UNSIGNED_SHORT&&ze&&(Se=ze.RGB16_EXT),J===n.SHORT&&ze&&(Se=ze.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(Se=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(Se=n.R11F_G11F_B10F)),R===n.RGBA){const T=Ce?sa:Nt.getTransfer(de);J===n.FLOAT&&(Se=n.RGBA32F),J===n.HALF_FLOAT&&(Se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(Se=T===Yt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&ze&&(Se=ze.RGBA16_EXT),J===n.SHORT&&ze&&(Se=ze.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(Se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(Se=n.RGB5_A1)}return(Se===n.R16F||Se===n.R32F||Se===n.RG16F||Se===n.RG32F||Se===n.RGBA16F||Se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function M(L,R){let J;return L?R===null||R===yi||R===dr?J=n.DEPTH24_STENCIL8:R===jn?J=n.DEPTH32F_STENCIL8:R===Kr&&(J=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===yi||R===dr?J=n.DEPTH_COMPONENT24:R===jn?J=n.DEPTH_COMPONENT32F:R===Kr&&(J=n.DEPTH_COMPONENT16),J}function A(L,R){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Wn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function z(L){const R=new WeakRef(L);i.get(L).__ref=R,u.add(R),_.register(L,R,R)}function I(L){const R=i.get(L).__ref;R!==void 0&&(u.delete(R),_.unregister(R))}function B(L){Y(L.target)}function D(L){O(L.target)}function Y(L){L.removeEventListener("dispose",B),I(L),ne(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&h.delete(L)}function O(L){L.removeEventListener("dispose",D),I(L),Pe(L)}function K(){for(const L of u){const R=L.deref();R!==void 0&&(R.isRenderTarget===!0?O(R):Y(R))}u.clear(),h.clear()}function ne(L){const R=i.get(L);if(R.__webglInit===void 0)return;const J=L.source,we=p.get(J);if(we){const de=we[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&te(L),Object.keys(we).length===0&&p.delete(J)}i.remove(L)}function te(L){const R=i.get(L);n.deleteTexture(R.__webglTexture);const J=L.source,we=p.get(J);delete we[R.__cacheKey],a.memory.textures--}function Pe(L){const R=i.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();const J=L.depthTexture;if(J&&J.renderTarget===L&&Y(J),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let Ce=0;Ce<R.__webglFramebuffer[de].length;Ce++)n.deleteFramebuffer(R.__webglFramebuffer[de][Ce]);else n.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)n.deleteFramebuffer(R.__webglFramebuffer[de]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const we=L.textures;for(let de=0,Ce=we.length;de<Ce;de++){const ze=i.get(we[de]);ze.__webglTexture&&(n.deleteTexture(ze.__webglTexture),a.memory.textures--),i.remove(we[de])}i.remove(L)}let le=0;function be(){le=0}function ye(){return le}function ge(L){le=L}function Ne(){const L=le;return L>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),le+=1,L}function fe(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function Ue(L,R){const J=i.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){const we=L.image;if(we===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(J,L,R);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+R)}function Oe(L,R){const J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){It(J,L,R);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+R)}function We(L,R){const J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){It(J,L,R);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+R)}function Xe(L,R){const J=i.get(L);if(L.version>0&&J.__version!==L.version){Dt(J,L,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+R)}const Ze={[Yr]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[pl]:n.MIRRORED_REPEAT},ht={[Sn]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},$e={[Jd]:n.NEVER,[zf]:n.ALWAYS,[Zd]:n.LESS,[If]:n.LEQUAL,[jd]:n.EQUAL,[Df]:n.GEQUAL,[Qd]:n.GREATER,[eh]:n.NOTEQUAL};function pt(L,R){if(R.type===jn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Wn||R.magFilter===_a||R.magFilter===no||R.magFilter===Ji||R.minFilter===Wn||R.minFilter===_a||R.minFilter===no||R.minFilter===Ji)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ze[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ze[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ze[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ht[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ht[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$e[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Sn||R.minFilter!==no&&R.minFilter!==Ji||R.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function it(L,R){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",B),z(R));const we=R.source;let de=p.get(we);de===void 0&&(de={},p.set(we,de));const Ce=fe(R);if(Ce!==L.__cacheKey){de[Ce]===void 0&&(de[Ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),de[Ce].usedTimes++;const ze=de[L.__cacheKey];ze!==void 0&&(de[L.__cacheKey].usedTimes--,ze.usedTimes===0&&te(R)),L.__cacheKey=Ce,L.__webglTexture=de[Ce].texture}return J}function ot(L,R,J){return Math.floor(Math.floor(L/J)/R)}function vt(L,R,J,we){const Ce=L.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,J,we,R.data);else{Ce.sort((P,Z)=>P.start-Z.start);let ze=0;for(let P=1;P<Ce.length;P++){const Z=Ce[ze],V=Ce[P],xe=Z.start+Z.count,pe=ot(V.start,R.width,4),Q=ot(Z.start,R.width,4);V.start<=xe+1&&pe===Q&&ot(V.start+V.count-1,R.width,4)===pe?Z.count=Math.max(Z.count,V.start+V.count-Z.start):(++ze,Ce[ze]=V)}Ce.length=ze+1;const Se=t.getParameter(n.UNPACK_ROW_LENGTH),T=t.getParameter(n.UNPACK_SKIP_PIXELS),k=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let P=0,Z=Ce.length;P<Z;P++){const V=Ce[P],xe=Math.floor(V.start/4),pe=Math.ceil(V.count/4),Q=xe%R.width,Te=Math.floor(xe/R.width),Ye=pe,ke=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Q,Te,Ye,ke,J,we,R.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,T),t.pixelStorei(n.UNPACK_SKIP_ROWS,k)}}function It(L,R,J){let we=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(we=n.TEXTURE_3D);const de=it(L,R),Ce=R.source;t.bindTexture(we,L.__webglTexture,n.TEXTURE0+J);const ze=i.get(Ce);if(Ce.version!==ze.__version||de===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ke=Nt.getPrimaries(Nt.workingColorSpace),He=R.colorSpace===Xi?null:Nt.getPrimaries(R.colorSpace),Ge=R.colorSpace===Xi||ke===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let T=S(R.image,!1,s.maxTextureSize);T=W(R,T);const k=r.convert(R.format,R.colorSpace),P=r.convert(R.type);let Z=E(R.internalFormat,k,P,R.normalized,R.colorSpace,R.isVideoTexture);pt(we,R);let V;const xe=R.mipmaps,pe=R.isVideoTexture!==!0,Q=ze.__version===void 0||de===!0,Te=Ce.dataReady,Ye=A(R,T);if(R.isDepthTexture)Z=M(R.format===hs,R.type),Q&&(pe?t.texStorage2D(n.TEXTURE_2D,1,Z,T.width,T.height):t.texImage2D(n.TEXTURE_2D,0,Z,T.width,T.height,0,k,P,null));else if(R.isDataTexture)if(xe.length>0){pe&&Q&&t.texStorage2D(n.TEXTURE_2D,Ye,Z,xe[0].width,xe[0].height);for(let ke=0,He=xe.length;ke<He;ke++)V=xe[ke],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ke,0,0,V.width,V.height,k,P,V.data):t.texImage2D(n.TEXTURE_2D,ke,Z,V.width,V.height,0,k,P,V.data);R.generateMipmaps=!1}else pe?(Q&&t.texStorage2D(n.TEXTURE_2D,Ye,Z,T.width,T.height),Te&&vt(R,T,k,P)):t.texImage2D(n.TEXTURE_2D,0,Z,T.width,T.height,0,k,P,T.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pe&&Q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Z,xe[0].width,xe[0].height,T.depth);for(let ke=0,He=xe.length;ke<He;ke++)if(V=xe[ke],R.format!==ri)if(k!==null)if(pe){if(Te)if(R.layerUpdates.size>0){const Ge=ou(V.width,V.height,R.format,R.type);for(const Le of R.layerUpdates){const at=V.data.subarray(Le*Ge/V.data.BYTES_PER_ELEMENT,(Le+1)*Ge/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ke,0,0,Le,V.width,V.height,1,k,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ke,0,0,0,V.width,V.height,T.depth,k,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ke,Z,V.width,V.height,T.depth,0,V.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ke,0,0,0,V.width,V.height,T.depth,k,P,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ke,Z,V.width,V.height,T.depth,0,k,P,V.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{pe&&Q&&t.texStorage2D(n.TEXTURE_2D,Ye,Z,xe[0].width,xe[0].height);for(let ke=0,He=xe.length;ke<He;ke++)V=xe[ke],R.format!==ri?k!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ke,0,0,V.width,V.height,k,V.data):t.compressedTexImage2D(n.TEXTURE_2D,ke,Z,V.width,V.height,0,V.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ke,0,0,V.width,V.height,k,P,V.data):t.texImage2D(n.TEXTURE_2D,ke,Z,V.width,V.height,0,k,P,V.data)}else if(R.isDataArrayTexture)if(pe){if(Q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Z,T.width,T.height,T.depth),Te)if(R.layerUpdates.size>0){const ke=ou(T.width,T.height,R.format,R.type);for(const He of R.layerUpdates){const Ge=T.data.subarray(He*ke/T.data.BYTES_PER_ELEMENT,(He+1)*ke/T.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,T.width,T.height,1,k,P,Ge)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,k,P,T.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,T.width,T.height,T.depth,0,k,P,T.data);else if(R.isData3DTexture)pe?(Q&&t.texStorage3D(n.TEXTURE_3D,Ye,Z,T.width,T.height,T.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,k,P,T.data)):t.texImage3D(n.TEXTURE_3D,0,Z,T.width,T.height,T.depth,0,k,P,T.data);else if(R.isFramebufferTexture){if(Q)if(pe)t.texStorage2D(n.TEXTURE_2D,Ye,Z,T.width,T.height);else{let ke=T.width,He=T.height;for(let Ge=0;Ge<Ye;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Z,ke,He,0,k,P,null),ke>>=1,He>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){const ke=n.canvas;if(ke.hasAttribute("layoutsubtree")||ke.setAttribute("layoutsubtree","true"),T.parentNode!==ke){ke.appendChild(T),h.add(R),ke.onpaint=He=>{const Ge=He.changedElements;for(const Le of h)Ge.includes(Le.image)&&(Le.needsUpdate=!0)},ke.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,T);else{const Ge=n.RGBA,Le=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,Le,at,T)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(pe&&Q){const ke=j(xe[0]);t.texStorage2D(n.TEXTURE_2D,Ye,Z,ke.width,ke.height)}for(let ke=0,He=xe.length;ke<He;ke++)V=xe[ke],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ke,0,0,k,P,V):t.texImage2D(n.TEXTURE_2D,ke,Z,k,P,V);R.generateMipmaps=!1}else if(pe){if(Q){const ke=j(T);t.texStorage2D(n.TEXTURE_2D,Ye,Z,ke.width,ke.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,k,P,T)}else t.texImage2D(n.TEXTURE_2D,0,Z,k,P,T);C(R)&&R.mipmapsAutoUpdate===!0&&v(we),ze.__version=Ce.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Dt(L,R,J){if(R.image.length!==6)return;const we=it(L,R),de=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+J);const Ce=i.get(de);if(de.version!==Ce.__version||we===!0){t.activeTexture(n.TEXTURE0+J);const ze=Nt.getPrimaries(Nt.workingColorSpace),Se=R.colorSpace===Xi?null:Nt.getPrimaries(R.colorSpace),T=R.colorSpace===Xi||ze===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);const k=R.isCompressedTexture||R.image[0].isCompressedTexture,P=R.image[0]&&R.image[0].isDataTexture,Z=[];for(let Le=0;Le<6;Le++)!k&&!P?Z[Le]=S(R.image[Le],!0,s.maxCubemapSize):Z[Le]=P?R.image[Le].image:R.image[Le],Z[Le]=W(R,Z[Le]);const V=Z[0],xe=r.convert(R.format,R.colorSpace),pe=r.convert(R.type);let Q=E(R.internalFormat,xe,pe,R.normalized,R.colorSpace);const Te=R.isVideoTexture!==!0,Ye=Ce.__version===void 0||we===!0,ke=de.dataReady;let He=A(R,V);pt(n.TEXTURE_CUBE_MAP,R);let Ge;if(R.isDepthTexture){if(Q=M(R.format===hs,R.type),Ye)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Q,V.width,V.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Q,V.width,V.height,0,xe,pe,null)}else if(k){Te&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Q,V.width,V.height);for(let Le=0;Le<6;Le++){Ge=Z[Le].mipmaps;for(let at=0;at<Ge.length;at++){const rt=Ge[at];R.format!==ri?xe!==null?Te?ke&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,0,0,rt.width,rt.height,xe,rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,Q,rt.width,rt.height,0,rt.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ke&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,0,0,rt.width,rt.height,xe,pe,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,Q,rt.width,rt.height,0,xe,pe,rt.data)}}}else{if(Ge=R.mipmaps,Te&&Ye){Ge.length>0&&He++;const Le=j(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Q,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(P){Te?ke&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Z[Le].width,Z[Le].height,xe,pe,Z[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Q,Z[Le].width,Z[Le].height,0,xe,pe,Z[Le].data);for(let at=0;at<Ge.length;at++){const Bt=Ge[at].image[Le].image;Te?ke&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,0,0,Bt.width,Bt.height,xe,pe,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,Q,Bt.width,Bt.height,0,xe,pe,Bt.data)}}else{Te?ke&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,xe,pe,Z[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Q,xe,pe,Z[Le]);for(let at=0;at<Ge.length;at++){const rt=Ge[at];Te?ke&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,0,0,xe,pe,rt.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,Q,xe,pe,rt.image[Le])}}}C(R)&&R.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ce.__version=de.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Mt(L,R,J,we,de,Ce){const ze=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),T=E(J.internalFormat,ze,Se,J.normalized,J.colorSpace),k=i.get(R),P=i.get(J);if(P.__renderTarget=R,!k.__hasExternalTextures){const Z=Math.max(1,R.width>>Ce),V=Math.max(1,R.height>>Ce);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Ce,T,Z,V,R.depth,0,ze,Se,null):t.texImage2D(de,Ce,T,Z,V,0,ze,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),qe(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,de,P.__webglTexture,0,ct(R)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,de,P.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(L,R,J){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){const we=R.depthTexture,de=we&&we.isDepthTexture?we.type:null,Ce=M(R.stencilBuffer,de),ze=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;qe(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(R),Ce,R.width,R.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(R),Ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,L)}else{const we=R.textures;for(let de=0;de<we.length;de++){const Ce=we[de],ze=r.convert(Ce.format,Ce.colorSpace),Se=r.convert(Ce.type),T=E(Ce.internalFormat,ze,Se,Ce.normalized,Ce.colorSpace);qe(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(R),T,R.width,R.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(R),T,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,T,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(L,R,J){const we=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const de=i.get(R.depthTexture);de.__renderTarget=R;const Ce=we?R.depthTexture.image[0]:R.depthTexture.image;(!de.__webglTexture||Ce.width!==R.width||Ce.height!==R.height)&&(Ce.width=R.width,Ce.height=R.height,R.depthTexture.needsUpdate=!0),we?Xe(R.depthTexture,0):Ue(R.depthTexture,0);const ze=de.__webglTexture,Se=ct(R),T=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,k=R.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ps)qe(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,T,ze,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,k,T,ze,0);else if(R.depthTexture.format===hs)qe(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,T,ze,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,k,T,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){const R=i.get(L),J=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const we=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),we){const de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,we.removeEventListener("dispose",de)};we.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=we}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let we=0;we<6;we++)Be(R.__webglFramebuffer[we],L,we);else L.texture.mipmaps.length>0?Be(R.__webglFramebuffer[0],L,0):Be(R.__webglFramebuffer,L,0);else if(J){R.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[we]),R.__webglDepthbuffer[we]===void 0)R.__webglDepthbuffer[we]=n.createRenderbuffer(),Jt(R.__webglDepthbuffer[we],L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ce)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Jt(R.__webglDepthbuffer,L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(L,R,J){const we=i.get(L);R!==void 0&&Mt(we.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ke(L)}function ut(L){const R=L.texture,J=i.get(L),we=i.get(R);L.addEventListener("dispose",D),z(L);const de=L.textures,Ce=L.isWebGLCubeRenderTarget===!0,ze=de.length>1;if(ze||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=R.version,a.memory.textures++),Ce){J.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(R.mipmaps.length>0){J.__webglFramebuffer[Se]=[];for(let T=0;T<R.mipmaps.length;T++)J.__webglFramebuffer[Se][T]=n.createFramebuffer()}else J.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let Se=0;Se<R.mipmaps.length;Se++)J.__webglFramebuffer[Se]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(ze)for(let Se=0,T=de.length;Se<T;Se++){const k=i.get(de[Se]);k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&qe(L)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){const T=de[Se];J.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Se]);const k=r.convert(T.format,T.colorSpace),P=r.convert(T.type),Z=E(T.internalFormat,k,P,T.normalized,T.colorSpace,L.isXRRenderTarget===!0),V=ct(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,Z,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,J.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),pt(n.TEXTURE_CUBE_MAP,R);for(let Se=0;Se<6;Se++)if(R.mipmaps.length>0)for(let T=0;T<R.mipmaps.length;T++)Mt(J.__webglFramebuffer[Se][T],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,T);else Mt(J.__webglFramebuffer[Se],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);C(R)?v(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let Se=0,T=de.length;Se<T;Se++){const k=de[Se],P=i.get(k);let Z=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,P.__webglTexture),pt(Z,k),Mt(J.__webglFramebuffer,L,k,n.COLOR_ATTACHMENT0+Se,Z,0),C(k)&&v(Z)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,we.__webglTexture),pt(Se,R),R.mipmaps.length>0)for(let T=0;T<R.mipmaps.length;T++)Mt(J.__webglFramebuffer[T],L,R,n.COLOR_ATTACHMENT0,Se,T);else Mt(J.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,Se,0);C(R)?v(Se):R.mipmaps.length>0&&n.texParameteri(Se,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ke(L)}function ie(L){const R=L.textures;for(let J=0,we=R.length;J<we;J++){const de=R[J];if(C(de)&&de.mipmapsAutoUpdate===!0){const Ce=w(L),ze=i.get(de).__webglTexture;t.bindTexture(Ce,ze),v(Ce),t.unbindTexture()}}}const zt=[];function ft(L){if(L.samples>0){if(qe(L)===!1){const R=L.textures,J=L.width,we=L.height;let de=n.COLOR_BUFFER_BIT;const Ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(L),Se=R.length>1;if(Se)for(let k=0;k<R.length;k++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let k=0;k<R.length;k++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[k]);const P=i.get(R[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,J,we,0,0,J,we,de,n.NEAREST),c===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+k),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&zt.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let k=0;k<R.length;k++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,ze.__webglColorRenderbuffer[k]);const P=i.get(R[k]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ct(L){return Math.min(s.maxSamples,L.samples)}function qe(L){const R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function yt(L){const R=a.render.frame;f.get(L)!==R&&(f.set(L,R),L.update())}function W(L,R){const J=L.colorSpace,we=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==ia&&J!==Xi&&(Nt.getTransfer(J)===Yt?(we!==ri||de!==Vn)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",J)),R}function j(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(o.width=L.naturalWidth||L.width,o.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(o.width=L.displayWidth,o.height=L.displayHeight):(o.width=L.width,o.height=L.height),o}this.allocateTextureUnit=Ne,this.resetTextureUnits=be,this.getTextureUnits=ye,this.setTextureUnits=ge,this.setTexture2D=Ue,this.setTexture2DArray=Oe,this.setTexture3D=We,this.setTextureCube=Xe,this.rebindTextures=lt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=qe,this.dispose=K}function Qx(n,e){function t(i,s=Xi){let r;const a=Nt.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tf)return n.BYTE;if(i===Af)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===ac)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===ri)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===uc)return n.RED;if(i===da)return n.RED_INTEGER;if(i===ks)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===dc)return n.RGBA_INTEGER;if(i===Bo||i===Ho||i===Go||i===Vo)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===bl||i===Ml||i===wl||i===ea||i===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Il||i===Dl||i===zl||i===kl||i===Nl||i===Ul||i===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Bl||i===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Vl||i===ta||i===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`;class nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ms({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iv extends Us{constructor(e,t){super();const i=this;let s=null,r=1,a=null,l="local-floor",c=1,o=null,f=null,h=null,d=null,p=null,u=null;const _=typeof XRWebGLBinding<"u",g=new nv,m={},S=t.getContextAttributes();let C=null,v=null;const w=[],E=[],M=new dt;let A=null,z=null;const I=new Jn;I.viewport=new on;const B=new Jn;B.viewport=new on;const D=[I,B],Y=new mp;let O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let Ue=w[fe];return Ue===void 0&&(Ue=new Ra,w[fe]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(fe){let Ue=w[fe];return Ue===void 0&&(Ue=new Ra,w[fe]=Ue),Ue.getGripSpace()},this.getHand=function(fe){let Ue=w[fe];return Ue===void 0&&(Ue=new Ra,w[fe]=Ue),Ue.getHandSpace()};function ne(fe){const Ue=E.indexOf(fe.inputSource);if(Ue===-1)return;const Oe=w[Ue];Oe!==void 0&&(Oe.update(fe.inputSource,fe.frame,o||a),Oe.dispatchEvent({type:fe.type,data:fe.inputSource}))}function te(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",Pe);for(let fe=0;fe<w.length;fe++){const Ue=E[fe];Ue!==null&&(E[fe]=null,w[fe].disconnect(Ue))}O=null,K=null,g.reset();for(const fe in m)delete m[fe];if(e.setRenderTarget(C),p=null,d=null,h=null,s=null,v=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),z!==null){const fe=z.camera;fe.fov=z.fov,fe.zoom=z.zoom,fe.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){l=fe,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(fe){o=fe},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",te),s.addEventListener("inputsourceschange",Pe),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,We=null,Xe=null;S.depth&&(Xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=S.stencil?hs:ps,We=S.stencil?dr:yi);const Ze={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Xn(d.textureWidth,d.textureHeight,{format:ri,type:Vn,depthTexture:new pr(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Xn(p.framebufferWidth,p.framebufferHeight,{format:ri,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Pe(fe){for(let Ue=0;Ue<fe.removed.length;Ue++){const Oe=fe.removed[Ue],We=E.indexOf(Oe);We>=0&&(E[We]=null,w[We].disconnect(Oe))}for(let Ue=0;Ue<fe.added.length;Ue++){const Oe=fe.added[Ue];let We=E.indexOf(Oe);if(We===-1){for(let Ze=0;Ze<w.length;Ze++)if(Ze>=E.length){E.push(Oe),We=Ze;break}else if(E[Ze]===null){E[Ze]=Oe,We=Ze;break}if(We===-1)break}const Xe=w[We];Xe&&Xe.connect(Oe)}}function le(fe,Ue){Ue===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(Ue.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let Ue=fe.near,Oe=fe.far;g.texture!==null&&(g.depthNear>0&&(Ue=g.depthNear),g.depthFar>0&&(Oe=g.depthFar)),Y.near=B.near=I.near=Ue,Y.far=B.far=I.far=Oe,(O!==Y.near||K!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),O=Y.near,K=Y.far),Y.layers.mask=fe.layers.mask|6,I.layers.mask=Y.layers.mask&-5,B.layers.mask=Y.layers.mask&-3;const We=fe.parent,Xe=Y.cameras;le(Y,We);for(let Ze=0;Ze<Xe.length;Ze++)le(Xe[Ze],We);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&fe.isPerspectiveCamera&&(z={camera:fe,fov:fe.fov,zoom:fe.zoom}),be(fe,Y,We)};function be(fe,Ue,Oe){Oe===null?fe.matrix.copy(Ue.matrixWorld):(fe.matrix.copy(Oe.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Ue.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Ue.projectionMatrix),fe.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=oa*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(fe){c=fe,d!==null&&(d.fixedFoveation=fe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=fe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(fe){return m[fe]};let ye=null;function ge(fe,Ue){if(f=Ue.getViewerPose(o||a),u=Ue,f!==null){const Oe=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let We=!1;Oe.length!==Y.cameras.length&&(Y.cameras.length=0,We=!0);for(let $e=0;$e<Oe.length;$e++){const pt=Oe[$e];let it=null;if(p!==null)it=p.getViewport(pt);else{const vt=h.getViewSubImage(d,pt);it=vt.viewport,$e===0&&(e.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(v))}let ot=D[$e];ot===void 0&&(ot=new Jn,ot.layers.enable($e),ot.viewport=new on,D[$e]=ot),ot.matrix.fromArray(pt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(pt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(it.x,it.y,it.width,it.height),$e===0&&(Y.matrix.copy(ot.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),We===!0&&Y.cameras.push(ot)}const Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const $e=h.getDepthInformation(Oe[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(Xe&&Xe.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let $e=0;$e<Oe.length;$e++){const pt=Oe[$e].camera;if(pt){let it=m[pt];it||(it=new Wf,m[pt]=it);const ot=h.getCameraImage(pt);it.sourceTexture=ot}}}}for(let Oe=0;Oe<w.length;Oe++){const We=E[Oe],Xe=w[Oe];We!==null&&Xe!==void 0&&Xe.update(We,Ue,o||a)}ye&&ye(fe,Ue),Ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ue}),u=null}const Ne=new Qf;Ne.setAnimationLoop(ge),this.setAnimationLoop=function(fe){ye=fe},this.dispose=function(){}}}const sv=new Gt,cd=new Rt;cd.set(-1,0,0,0,1,0,0,0,1);function rv(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,C,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,S,C):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===On&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===On&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),C=S.envMap,v=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(v)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ov(n,e,t,i){let s={},r={};function a(S,C){const v=C.program;i.uniformBlockBinding(S,v,s[S.id])}function l(S,C){let v=s[S.id];v===void 0&&(u(S),v=c(S),s[S.id]=v,S.addEventListener("dispose",g));const w=C.program;i.updateUBOMapping(S,w);const E=e.render.frame;r[S.id]!==E&&(o(S),r[S.id]=E)}function c(S){const C=n.createBuffer(),v=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function o(S){const C=s[S.id],v=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,M=v.length;E<M;E++){const A=v[E];if(Array.isArray(A))for(let z=0,I=A.length;z<I;z++)f(A[z],E,z,w);else f(A,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,C,v,w){if(d(S,C,v,w)===!0){const E=S.__offset,M=S.value;if(Array.isArray(M)){let A=0;for(let z=0;z<M.length;z++){const I=M[z],B=_(I,!0);h(I,S.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function h(S,C,v){typeof S=="number"||typeof S=="boolean"?C[v]=S:S.isMatrix3?(C[v]=S.elements[0],C[v+1]=S.elements[1],C[v+2]=S.elements[2],C[v+3]=0,C[v+4]=S.elements[3],C[v+5]=S.elements[4],C[v+6]=S.elements[5],C[v+7]=0,C[v+8]=S.elements[6],C[v+9]=S.elements[7],C[v+10]=S.elements[8],C[v+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-v),v):S.toArray(C,v)}function d(S,C,v,w){const E=S.value,M=C+"_"+v;if(Array.isArray(E)){w[M]===void 0&&(w[M]=[]);const A=w[M];let z=!1;for(let I=0;I<E.length;I++)p(E[I],A,I)===!0&&(z=!0);return z}return p(E,w,M)}function p(S,C,v){if(C[v]===void 0)return typeof S=="number"||typeof S=="boolean"?C[v]=S:ArrayBuffer.isView(S)?C[v]=S.slice():C[v]=S.clone(),!0;{const w=C[v];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return C[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function u(S){const C=S.uniforms;let v=0;const w=16;for(let M=0,A=C.length;M<A;M++){const z=Array.isArray(C[M])?C[M]:[C[M]];for(let I=0,B=z.length;I<B;I++){const D=z[I],Y=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(C[M])||Array.isArray(D.value);let K=v;for(let te=0,Pe=Y.length;te<Pe;te++){const le=Y[te],be=_(le,O),ye=v%w,ge=ye%be.boundary,Ne=ye+ge;v+=ge,Ne!==0&&w-Ne<be.storage&&(v+=w-Ne),te===0&&(K=v),v+=be.storage}const ne=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new ne((v-K)/Float32Array.BYTES_PER_ELEMENT),D.__offset=K}}const E=v%w;return E>0&&(v+=w-E),S.__size=v,S.__cache={},this}function _(S,C){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){const C=S.target;C.removeEventListener("dispose",g),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:m}}const av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function lv(){return Ei===null&&(Ei=new Hr(av,16,16,ks,bi),Ei.name="DFG_LUT",Ei.minFilter=Wn,Ei.magFilter=Wn,Ei.wrapS=Ki,Ei.wrapT=Ki,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class cv{constructor(e={}){const{canvas:t=ih(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Vn}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const _=p,g=new Set([dc,fc,da]),m=new Set([Vn,yi,Kr,dr,lc,cc]),S=new Uint32Array(4),C=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const M=[],A=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let B=!1,D=null,Y=null,O=null,K=null;this._outputColorSpace=Gn;let ne=0,te=0,Pe=null,le=-1,be=null;const ye=new on,ge=new on;let Ne=null;const fe=new St(0);let Ue=0,Oe=t.width,We=t.height,Xe=1,Ze=null,ht=null;const $e=new on(0,0,Oe,We),pt=new on(0,0,Oe,We);let it=!1;const ot=new hr,vt=new ha;let It=!1,Dt=!1;const Mt=new Gt,Jt=new ue,Be=new on,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function ut(){return Pe===null?Xe:1}let ie=i;function zt(U,ae){return t.getContext(U,ae)}let ft,ct,qe,yt,W,j,L,R,J,we,de,Ce,ze,Se,T,k,P,Z,V,xe,pe,Q,Te;try{const U={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rc}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Le,!1),ie===null){const ae="webgl2";if(ie=zt(ae,U),ie===null)throw zt(ae)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(U){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Vt("WebGLRenderer: "+U.message),U}function Ye(){ft=new dg(ie),ft.init(),pe=new Qx(ie,ft),ct=new tg(ie,ft,e,pe),qe=new Zx(ie,ft),ct.reversedDepthBuffer&&d&&qe.buffers.depth.setReversed(!0),Y=ie.createFramebuffer(),O=ie.createFramebuffer(),K=ie.createFramebuffer(),yt=new mg(ie),W=new Ux,j=new jx(ie,ft,qe,W,ct,pe,yt),L=new fg(I),R=new xp(ie),Q=new Qm(ie,R),J=new hg(ie,R,yt,Q),we=new xg(ie,J,R,Q,yt),Z=new gg(ie,ct,j),T=new ng(W),de=new Nx(I,L,ft,ct,Q,T),Ce=new rv(I,W),ze=new Ox,Se=new Xx(ft),P=new jm(I,L,qe,we,u,c),k=new Jx(I,we,ct),Te=new ov(ie,yt,ct,qe),V=new eg(ie,ft,yt),xe=new pg(ie,ft,yt),yt.programs=de.programs,I.capabilities=ct,I.extensions=ft,I.properties=W,I.renderLists=ze,I.shadowMap=k,I.state=qe,I.info=yt}_!==Vn&&(z=new _g(_,t.width,t.height,l,s,r));const ke=new iv(I,ie);this.xr=ke,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const U=ft.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=ft.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Xe},this.setPixelRatio=function(U){U!==void 0&&(Xe=U,this.setSize(Oe,We,!1))},this.getSize=function(U){return U.set(Oe,We)},this.setSize=function(U,ae,Re=!0){if(ke.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=U,We=ae,t.width=Math.floor(U*Xe),t.height=Math.floor(ae*Xe),Re===!0&&(t.style.width=U+"px",t.style.height=ae+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,U,ae)},this.getDrawingBufferSize=function(U){return U.set(Oe*Xe,We*Xe).floor()},this.setDrawingBufferSize=function(U,ae,Re){Oe=U,We=ae,Xe=Re,t.width=Math.floor(U*Re),t.height=Math.floor(ae*Re),this.setViewport(0,0,U,ae)},this.setEffects=function(U){if(_===Vn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let ae=0;ae<U.length;ae++)if(U[ae].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(ye)},this.getViewport=function(U){return U.copy($e)},this.setViewport=function(U,ae,Re,Ee){U.isVector4?$e.set(U.x,U.y,U.z,U.w):$e.set(U,ae,Re,Ee),qe.viewport(ye.copy($e).multiplyScalar(ut()).round())},this.getScissor=function(U){return U.copy(pt)},this.setScissor=function(U,ae,Re,Ee){U.isVector4?pt.set(U.x,U.y,U.z,U.w):pt.set(U,ae,Re,Ee),qe.scissor(ge.copy(pt).multiplyScalar(ut()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(U){qe.setScissorTest(it=U)},this.setOpaqueSort=function(U){Ze=U},this.setTransparentSort=function(U){ht=U},this.getClearColor=function(U){return U.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(U=!0,ae=!0,Re=!0){let Ee=0;if(U){let Ae=!1;if(Pe!==null){const je=Pe.texture.format;Ae=g.has(je)}if(Ae){const je=Pe.texture.type,x=m.has(je),b=P.getClearColor(),N=P.getClearAlpha(),H=b.r,q=b.g,_e=b.b;x?(S[0]=H,S[1]=q,S[2]=_e,S[3]=N,ie.clearBufferuiv(ie.COLOR,0,S)):(C[0]=H,C[1]=q,C[2]=_e,C[3]=N,ie.clearBufferiv(ie.COLOR,0,C))}else Ee|=ie.COLOR_BUFFER_BIT}ae&&(Ee|=ie.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Re&&(Ee|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ee!==0&&ie.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),D=U},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),P.dispose(),ze.dispose(),Se.dispose(),j.dispose(),W.dispose(),L.dispose(),we.dispose(),J.dispose(),Q.dispose(),Te.dispose(),de.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",Kt),ke.removeEventListener("sessionend",bt),mt.stop()};function He(U){U.preventDefault(),Lc("WebGLRenderer: Context Lost."),B=!0}function Ge(){Lc("WebGLRenderer: Context Restored."),B=!1;const U=yt.autoReset,ae=k.enabled,Re=k.autoUpdate,Ee=k.needsUpdate,Ae=k.type;Ye(),yt.autoReset=U,k.enabled=ae,k.autoUpdate=Re,k.needsUpdate=Ee,k.type=Ae}function Le(U){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function at(U){const ae=U.target;ae.removeEventListener("dispose",at),rt(ae)}function rt(U){Bt(U),W.remove(U)}function Bt(U){const ae=W.get(U).programs;ae!==void 0&&(ae.forEach(function(Re){de.releaseProgram(Re)}),U.isShaderMaterial&&de.releaseShaderCache(U))}this.renderBufferDirect=function(U,ae,Re,Ee,Ae,je){ae===null&&(ae=Ke);const x=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,b=vs(U,ae,Re,Ee,Ae);qe.setMaterial(Ee,x);let N=Re.index,H=1;if(Ee.wireframe===!0){if(N=J.getWireframeAttribute(Re),N===void 0)return;H=2}const q=Re.drawRange,_e=Re.attributes.position;let $=q.start*H,G=(q.start+q.count)*H;je!==null&&($=Math.max($,je.start*H),G=Math.min(G,(je.start+je.count)*H)),N!==null?($=Math.max($,0),G=Math.min(G,N.count)):_e!=null&&($=Math.max($,0),G=Math.min(G,_e.count));const Me=G-$;if(Me<0||Me===1/0)return;Q.setup(Ae,Ee,b,Re,N);let oe,Ve=V;if(N!==null&&(oe=R.get(N),Ve=xe,Ve.setIndex(oe)),Ae.isMesh)Ee.wireframe===!0?(qe.setLineWidth(Ee.wireframeLinewidth*ut()),Ve.setMode(ie.LINES)):Ve.setMode(ie.TRIANGLES);else if(Ae.isLine){let Je=Ee.linewidth;Je===void 0&&(Je=1),qe.setLineWidth(Je*ut()),Ae.isLineSegments?Ve.setMode(ie.LINES):Ae.isLineLoop?Ve.setMode(ie.LINE_LOOP):Ve.setMode(ie.LINE_STRIP)}else Ae.isPoints?Ve.setMode(ie.POINTS):Ae.isSprite&&Ve.setMode(ie.TRIANGLES);if(Ae.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{const Je=Ae._multiDrawStarts,Fe=Ae._multiDrawCounts,y=Ae._multiDrawCount,F=N?R.get(N).bytesPerElement:1,X=W.get(Ee).currentProgram.getUniforms();for(let se=0;se<y;se++)X.setValue(ie,"_gl_DrawID",se),Ve.render(Je[se]/F,Fe[se])}else if(Ae.isInstancedMesh)Ve.renderInstances($,Me,Ae.count);else if(Re.isInstancedBufferGeometry){const Je=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,Fe=Math.min(Re.instanceCount,Je);Ve.renderInstances($,Me,Fe)}else Ve.render($,Me)};function en(U,ae,Re,Ee){D!==null&&U.isNodeMaterial&&D.setObject(Ee,U),It===!0&&T.setState(U,Re,!1),U.transparent===!0&&U.side===Wi&&U.forceSinglePass===!1?(U.side=On,U.needsUpdate=!0,bn(U,ae,Ee),U.side=zs,U.needsUpdate=!0,bn(U,ae,Ee),U.side=Wi):bn(U,ae,Ee)}this.compile=function(U,ae,Re=null){Re===null&&(Re=U),D!==null&&D.renderStart(U,ae,Re),E=Se.get(Re),E.init(ae),A.push(E),Re.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(ae.layers)&&(E.pushLight(Ae),Ae.castShadow&&E.pushShadow(Ae))}),U!==Re&&U.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(ae.layers)&&(E.pushLight(Ae),Ae.castShadow&&E.pushShadow(Ae))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,It=T.init(this.clippingPlanes,Dt),It===!0&&T.setGlobalState(this.clippingPlanes,ae),D!==null&&k.render(E.state.shadowsArray,Re,ae);const Ee=new Set;return U.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;const je=Ae.material;if(je)if(Array.isArray(je))for(let x=0;x<je.length;x++){const b=je[x];en(b,Re,ae,Ae),Ee.add(b)}else en(je,Re,ae,Ae),Ee.add(je)}),E=A.pop(),D!==null&&D.renderEnd(),Ee},this.compileAsync=function(U,ae,Re=null){const Ee=this.compile(U,ae,Re);return new Promise(Ae=>{function je(){if(Ee.forEach(function(x){const N=W.get(x).currentProgram;(N===void 0||N.isReady())&&Ee.delete(x)}),Ee.size===0){Ae(U);return}setTimeout(je,10)}ft.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let Ht=null;function tt(U){Ht&&Ht(U)}function Kt(){mt.stop()}function bt(){mt.start()}const mt=new Qf;mt.setAnimationLoop(tt),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(U){Ht=U,ke.setAnimationLoop(U),U===null?mt.stop():mt.start()},ke.addEventListener("sessionstart",Kt),ke.addEventListener("sessionend",bt),this.render=function(U,ae){if(ae!==void 0&&ae.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;D!==null&&D.renderStart(U,ae);const Re=ke.enabled===!0&&ke.isPresenting===!0,Ee=z!==null&&(Pe===null||Re)&&z.begin(I,Pe);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(ae),ae=ke.getCamera()),U.isScene===!0&&U.onBeforeRender(I,U,ae,Pe),E=Se.get(U,A.length),E.init(ae),E.state.textureUnits=j.getTextureUnits(),A.push(E),Mt.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ae.isArrayCamera?vt.setFromArrayCamera(ae):ot.setFromProjectionMatrix(Mt,xi,ae.reversedDepth),Dt=this.localClippingEnabled,It=T.init(this.clippingPlanes,Dt),w=ze.get(U,M.length),w.init(),M.push(w),this.info.render.frame++,ke.enabled===!0&&ke.isPresenting===!0){const x=I.xr.getDepthSensingMesh();x!==null&&Xt(x,ae,-1/0,I.sortObjects)}Xt(U,ae,0,I.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),I.sortObjects===!0&&w.sort(Ze,ht),lt=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,lt&&P.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),It===!0&&T.beginShadows();const Ae=E.state.shadowsArray;if(k.render(Ae,U,ae),It===!0&&T.endShadows(),(Ee&&z.hasRenderPass())===!1){const x=w.opaque,b=w.transmissive;if(E.setupLights(),ae.isArrayCamera){const N=ae.cameras;if(b.length>0)for(let H=0,q=N.length;H<q;H++){const _e=N[H];rn(x,b,U,_e)}lt&&P.render(U);for(let H=0,q=N.length;H<q;H++){const _e=N[H];qt(w,U,_e,_e.viewport)}}else b.length>0&&rn(x,b,U,ae),lt&&P.render(U),qt(w,U,ae)}Pe!==null&&te===0&&(j.updateMultisampleRenderTarget(Pe),j.updateRenderTargetMipmap(Pe)),Ee&&z.end(I),U.isScene===!0&&U.onAfterRender(I,U,ae),Q.resetDefaultState(),le=-1,be=null,A.pop(),A.length>0?(E=A[A.length-1],j.setTextureUnits(E.state.textureUnits),It===!0&&T.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,D!==null&&D.renderEnd()};function Xt(U,ae,Re,Ee){if(U.visible===!1)return;if(U.layers.test(ae.layers)){if(U.isGroup)Re=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ae);else if(U.isLight)E.pushLight(U),U.castShadow&&E.pushShadow(U);else if(U.isSprite){const x=ae.isArrayCamera?vt:ot;if(!U.frustumCulled||U.intersectsFrustum(x)){Ee&&Be.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Mt);const b=we.update(U),N=U.material;N.visible&&w.push(U,b,N,Re,Be.z,null,ae)}}else if(U.isMesh||U.isLine||U.isPoints){const x=ae.isArrayCamera?vt:ot;if(!U.frustumCulled||U.intersectsFrustum(x)){const b=we.update(U),N=U.material;if(Ee&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Be.copy(U.boundingSphere.center)):(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)),Be.applyMatrix4(U.matrixWorld).applyMatrix4(Mt)),Array.isArray(N)){const H=b.groups;for(let q=0,_e=H.length;q<_e;q++){const $=H[q],G=N[$.materialIndex];G&&G.visible&&w.push(U,b,G,Re,Be.z,$,ae)}}else N.visible&&w.push(U,b,N,Re,Be.z,null,ae)}}}const je=U.children;for(let x=0,b=je.length;x<b;x++)Xt(je[x],ae,Re,Ee)}function qt(U,ae,Re,Ee){const{opaque:Ae,transmissive:je,transparent:x}=U;E.setupLightsView(Re),It===!0&&T.setGlobalState(I.clippingPlanes,Re),Ee&&qe.viewport(ye.copy(Ee)),Ae.length>0&&yn(Ae,ae,Re),je.length>0&&yn(je,ae,Re),x.length>0&&yn(x,ae,Re),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function rn(U,ae,Re,Ee){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Ee.id]===void 0){const $=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Ee.id]=new Xn(1,1,{generateMipmaps:!0,type:$?bi:Vn,minFilter:Ji,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const je=E.state.transmissionRenderTarget[Ee.id],x=Ee.viewport||ye;je.setSize(x.z*I.transmissionResolutionScale,x.w*I.transmissionResolutionScale);const b=I.getRenderTarget(),N=I.getActiveCubeFace(),H=I.getActiveMipmapLevel();I.setRenderTarget(je),I.getClearColor(fe),Ue=I.getClearAlpha(),Ue<1&&I.setClearColor(16777215,.5),I.clear(),lt&&P.render(Re);const q=I.toneMapping;I.toneMapping=Di;const _e=Ee.viewport;if(Ee.viewport!==void 0&&(Ee.viewport=void 0),E.setupLightsView(Ee),It===!0&&T.setGlobalState(I.clippingPlanes,Ee),yn(U,Re,Ee),j.updateMultisampleRenderTarget(je),j.updateRenderTargetMipmap(je),ft.has("WEBGL_multisampled_render_to_texture")===!1){let $=!1;for(let G=0,Me=ae.length;G<Me;G++){const oe=ae[G],{object:Ve,geometry:Je,material:Fe,group:y}=oe;if(Fe.side===Wi&&Ve.layers.test(Ee.layers)){const F=Fe.side;Fe.side=On,Fe.needsUpdate=!0,gs(Ve,Re,Ee,Je,Fe,y),Fe.side=F,Fe.needsUpdate=!0,$=!0}}$===!0&&(j.updateMultisampleRenderTarget(je),j.updateRenderTargetMipmap(je))}I.setRenderTarget(b,N,H),I.setClearColor(fe,Ue),_e!==void 0&&(Ee.viewport=_e),I.toneMapping=q}function yn(U,ae,Re){const Ee=ae.isScene===!0?ae.overrideMaterial:null;for(let Ae=0,je=U.length;Ae<je;Ae++){const x=U[Ae],{object:b,geometry:N,group:H}=x;let q=x.material;q.allowOverride===!0&&Ee!==null&&(q=Ee),b.layers.test(Re.layers)&&gs(b,ae,Re,N,q,H)}}function gs(U,ae,Re,Ee,Ae,je){D!==null&&Ae.isNodeMaterial&&D.setObject(U,Ae),U.onBeforeRender(I,ae,Re,Ee,Ae,je),U.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Ae.onBeforeRender(I,ae,Re,Ee,U,je),Ae.transparent===!0&&Ae.side===Wi&&Ae.forceSinglePass===!1?(Ae.side=On,Ae.needsUpdate=!0,I.renderBufferDirect(Re,ae,Ee,Ae,U,je),Ae.side=zs,Ae.needsUpdate=!0,I.renderBufferDirect(Re,ae,Ee,Ae,U,je),Ae.side=Wi):I.renderBufferDirect(Re,ae,Ee,Ae,U,je),U.onAfterRender(I,ae,Re,Ee,Ae,je)}function xs(U){let ae=0;for(const Re of U)Re.texture!==null&&ae++;return ae}function bn(U,ae,Re){ae.isScene!==!0&&(ae=Ke);const Ee=W.get(U),Ae=E.state.lights,je=E.state.shadowsArray,x=Ae.state.version,b=de.getParameters(U,Ae.state,je,ae,Re,E.state.lightProbeGridArray),N=de.getProgramCacheKey(b);let H=Ee.programs;Ee.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?ae.environment:null,Ee.fog=ae.fog;const q=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Ee.envMap=L.get(U.envMap||Ee.environment,q),Ee.envMapRotation=Ee.environment!==null&&U.envMap===null?ae.environmentRotation:U.envMapRotation,H===void 0&&(U.addEventListener("dispose",at),H=new Map,Ee.programs=H,Ee.programVariants=new Map);let _e=H.get(N);if(_e!==void 0){if(Ee.currentProgram===_e&&Ee.lightsStateVersion===x)return Fs(U,b),_e}else b.uniforms=de.getUniforms(U),D!==null&&U.isNodeMaterial&&D.build(U,Re,b),U.onBeforeCompile(b,I),_e=de.acquireProgram(b,N),H.set(N,_e),Ee.uniforms=b.uniforms;const $=Ee.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&($.clippingPlanes=T.uniform),Fs(U,b),Ee.needsLights=es(U),Ee.lightsStateVersion=x,Ee.needsLights&&($.ambientLightColor.value=Ae.state.ambient,$.lightProbe.value=Ae.state.probe,$.sunLights.value=Ae.state.sun,$.sunLightShadows.value=Ae.state.sunShadow,$.directionalLights.value=Ae.state.directional,$.directionalLightShadows.value=Ae.state.directionalShadow,$.spotLights.value=Ae.state.spot,$.spotLightShadows.value=Ae.state.spotShadow,$.rectAreaLights.value=Ae.state.rectArea,$.ltc_1.value=Ae.state.rectAreaLTC1,$.ltc_2.value=Ae.state.rectAreaLTC2,$.pointLights.value=Ae.state.point,$.pointLightShadows.value=Ae.state.pointShadow,$.hemisphereLights.value=Ae.state.hemi,$.sunShadowMatrix.value=Ae.state.sunShadowMatrix,$.sunShadowCascade.value=Ae.state.sunShadowCascade,$.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,$.spotLightMatrix.value=Ae.state.spotLightMatrix,$.spotLightMap.value=Ae.state.spotLightMap,$.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Ee.numLightProbeGrids=xs(E.state.lightProbeGridArray),Ee.currentProgram=_e,Ee.uniformsList=null,_e}function qn(U,ae,Re,Ee,Ae){const je=W.get(U),x=je.currentProgram.id+","+Ee+","+Ae;let b=je.programVariants.get(x);return b===void 0?(b=bn(U,ae,Re),je.programVariants.set(x,b)):(je.currentProgram=b,je.uniformsList=null,je.outputColorSpace=Ee,je.toneMapping=Ae),b}function ki(U){if(U.uniformsList===null){const ae=U.currentProgram.getUniforms();U.uniformsList=qo.seqWithValue(ae.seq,U.uniforms)}return U.uniformsList}function Fs(U,ae){const Re=W.get(U);Re.outputColorSpace=ae.outputColorSpace,Re.batching=ae.batching,Re.batchingColor=ae.batchingColor,Re.instancing=ae.instancing,Re.instancingColor=ae.instancingColor,Re.instancingMorph=ae.instancingMorph,Re.skinning=ae.skinning,Re.morphTargets=ae.morphTargets,Re.morphNormals=ae.morphNormals,Re.morphColors=ae.morphColors,Re.morphTargetsCount=ae.morphTargetsCount,Re.numClippingPlanes=ae.numClippingPlanes,Re.numIntersection=ae.numClipIntersection,Re.vertexAlphas=ae.vertexAlphas,Re.vertexTangents=ae.vertexTangents,Re.toneMapping=ae.toneMapping}function vs(U,ae,Re,Ee,Ae){ae.isScene!==!0&&(ae=Ke),j.resetTextureUnits();const je=ae.fog,x=Ee.isMeshStandardMaterial||Ee.isMeshLambertMaterial||Ee.isMeshPhongMaterial?ae.environment:null,b=Pe===null?I.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Nt.workingColorSpace,N=Ee.isMeshStandardMaterial||Ee.isMeshLambertMaterial&&!Ee.envMap||Ee.isMeshPhongMaterial&&!Ee.envMap,H=L.get(Ee.envMap||x,N),q=Ee.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,_e=!!Re.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),$=!!Re.morphAttributes.position,G=!!Re.morphAttributes.normal,Me=!!Re.morphAttributes.color;let oe=Di;Ee.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(oe=I.toneMapping);const Ve=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,Je=Ve!==void 0?Ve.length:0,Fe=W.get(Ee),y=E.state.lights;if(It===!0&&(Dt===!0||U!==be)){const ee=U===be&&Ee.id===le;T.setState(Ee,U,ee)}let F=!1,X=!1;Ee.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==y.state.version||Ae.isBatchedMesh&&Fe.batching===!1||!Ae.isBatchedMesh&&Fe.batching===!0||Ae.isBatchedMesh&&Fe.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&Fe.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&Fe.instancing===!1||!Ae.isInstancedMesh&&Fe.instancing===!0||Ae.isSkinnedMesh&&Fe.skinning===!1||!Ae.isSkinnedMesh&&Fe.skinning===!0||Ae.isInstancedMesh&&Fe.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&Fe.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&Fe.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&Fe.instancingMorph===!1&&Ae.morphTexture!==null||Fe.envMap!==H||Ee.fog===!0&&Fe.fog!==je||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==T.numPlanes||Fe.numIntersection!==T.numIntersection)||Fe.vertexAlphas!==q||Fe.vertexTangents!==_e||Fe.morphTargets!==$||Fe.morphNormals!==G||Fe.morphColors!==Me||Fe.morphTargetsCount!==Je||Fe.numLightProbeGrids!==xs(E.state.lightProbeGridArray)?F=!0:(Fe.outputColorSpace!==b||Fe.toneMapping!==oe)&&(X=!0):(F=!0,Fe.__version=Ee.version);let se=Fe.currentProgram;(F===!0||X===!0)&&(se=X===!0?qn(Ee,ae,Ae,b,oe):bn(Ee,ae,Ae),D&&Ee.isNodeMaterial&&D.onUpdateProgram(Ee,se,Fe));let he=!1,re=!1,ve=!1;const me=se.getUniforms(),Ie=Fe.uniforms;if(qe.useProgram(se.program)&&(he=!0,re=!0,ve=!0),Ee.id!==le&&(le=Ee.id,re=!0),he||be!==U){qe.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),me.setValue(ie,"projectionMatrix",U.projectionMatrix),me.setValue(ie,"viewMatrix",U.matrixWorldInverse);const De=me.map.cameraPosition;De!==void 0&&De.setValue(ie,Jt.setFromMatrixPosition(U.matrixWorld)),ct.logarithmicDepthBuffer&&me.setValue(ie,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)&&me.setValue(ie,"isOrthographic",U.isOrthographicCamera===!0),be!==U&&(be=U,re=!0,ve=!0)}if(Fe.needsLights&&(y.state.sunShadowMap.length>0&&me.setValue(ie,"sunShadowMap",y.state.sunShadowMap,j),y.state.directionalShadowMap.length>0&&me.setValue(ie,"directionalShadowMap",y.state.directionalShadowMap,j),y.state.spotShadowMap.length>0&&me.setValue(ie,"spotShadowMap",y.state.spotShadowMap,j),y.state.pointShadowMap.length>0&&me.setValue(ie,"pointShadowMap",y.state.pointShadowMap,j)),Ae.isSkinnedMesh){me.setOptional(ie,Ae,"bindMatrix"),me.setOptional(ie,Ae,"bindMatrixInverse");const ee=Ae.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),me.setValue(ie,"boneTexture",ee.boneTexture,j))}Ae.isBatchedMesh&&(me.setOptional(ie,Ae,"batchingTexture"),me.setValue(ie,"batchingTexture",Ae._matricesTexture,j),me.setOptional(ie,Ae,"batchingIdTexture"),me.setValue(ie,"batchingIdTexture",Ae._indirectTexture,j),me.setOptional(ie,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&me.setValue(ie,"batchingColorTexture",Ae._colorsTexture,j));const ce=Re.morphAttributes;if((ce.position!==void 0||ce.normal!==void 0||ce.color!==void 0)&&Z.update(Ae,Re,se),(re||Fe.receiveShadow!==Ae.receiveShadow)&&(Fe.receiveShadow=Ae.receiveShadow,me.setValue(ie,"receiveShadow",Ae.receiveShadow)),(Ee.isMeshStandardMaterial||Ee.isMeshLambertMaterial||Ee.isMeshPhongMaterial)&&Ee.envMap===null&&ae.environment!==null&&(Ie.envMapIntensity.value=ae.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=lv()),re){if(me.setValue(ie,"toneMappingExposure",I.toneMappingExposure),Fe.needsLights&&Os(Ie,ve),je&&Ee.fog===!0&&Ce.refreshFogUniforms(Ie,je),Ce.refreshMaterialUniforms(Ie,Ee,Xe,We,E.state.transmissionRenderTarget[U.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const ee=v;let De=0;for(const Qe of E.state.lightProbeGridArray)Qe.texture!==null&&(ee.textures[De]=Qe.texture,ee.min[De]=Qe.boundingBox.min,ee.max[De]=Qe.boundingBox.max,ee.resolution[De]=Qe.resolution,De++);for(const Qe in ee)ee[Qe].length=De;Ie.probesSH.value=ee.textures,Ie.probesMin.value=ee.min,Ie.probesMax.value=ee.max,Ie.probesResolution.value=ee.resolution}qo.upload(ie,ki(Fe),Ie,j)}if(Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0&&(qo.upload(ie,ki(Fe),Ie,j),Ee.uniformsNeedUpdate=!1),Ee.isSpriteMaterial&&me.setValue(ie,"center",Ae.center),me.setValue(ie,"modelViewMatrix",Ae.modelViewMatrix),me.setValue(ie,"normalMatrix",Ae.normalMatrix),me.setValue(ie,"modelMatrix",Ae.matrixWorld),Ee.uniformsGroups!==void 0){const ee=Ee.uniformsGroups;for(let De=0,Qe=ee.length;De<Qe;De++){const et=ee[De];Te.update(et,se),Te.bind(et,se)}}return se}function Os(U,ae){U.ambientLightColor.needsUpdate=ae,U.lightProbe.needsUpdate=ae,U.sunLights.needsUpdate=ae,U.sunLightShadows.needsUpdate=ae,U.directionalLights.needsUpdate=ae,U.directionalLightShadows.needsUpdate=ae,U.pointLights.needsUpdate=ae,U.pointLightShadows.needsUpdate=ae,U.spotLights.needsUpdate=ae,U.spotLightShadows.needsUpdate=ae,U.rectAreaLights.needsUpdate=ae,U.hemisphereLights.needsUpdate=ae}function es(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return Pe},this.setRenderTargetTextures=function(U,ae,Re){const Ee=W.get(U);Ee.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Ee.__autoAllocateDepthBuffer===!1&&(Ee.__useRenderToTexture=!1),W.get(U.texture).__webglTexture=ae,W.get(U.depthTexture).__webglTexture=Ee.__autoAllocateDepthBuffer?void 0:Re,Ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ae){const Re=W.get(U);Re.__webglFramebuffer=ae,Re.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(U,ae=0,Re=0){Pe=U,ne=ae,te=Re;let Ee=null,Ae=!1,je=!1;if(U){const b=W.get(U);if(b.__useDefaultFramebuffer!==void 0){qe.bindFramebuffer(ie.FRAMEBUFFER,b.__webglFramebuffer),ye.copy(U.viewport),ge.copy(U.scissor),Ne=U.scissorTest,qe.viewport(ye),qe.scissor(ge),qe.setScissorTest(Ne),le=-1;return}else if(b.__webglFramebuffer===void 0)j.setupRenderTarget(U);else if(b.__hasExternalTextures)j.rebindTextures(U,W.get(U.texture).__webglTexture,W.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const q=U.depthTexture;if(b.__boundDepthTexture!==q){if(q!==null&&W.has(q)&&(U.width!==q.image.width||U.height!==q.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(U)}}const N=U.texture;(N.isData3DTexture||N.isDataArrayTexture||N.isCompressedArrayTexture)&&(je=!0);const H=W.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(H[ae])?Ee=H[ae][Re]:Ee=H[ae],Ae=!0):U.samples>0&&j.useMultisampledRTT(U)===!1?Ee=W.get(U).__webglMultisampledFramebuffer:Array.isArray(H)?Ee=H[Re]:Ee=H,ye.copy(U.viewport),ge.copy(U.scissor),Ne=U.scissorTest}else ye.copy($e).multiplyScalar(Xe).floor(),ge.copy(pt).multiplyScalar(Xe).floor(),Ne=it;if(Re!==0&&(Ee=Y),qe.bindFramebuffer(ie.FRAMEBUFFER,Ee)&&qe.drawBuffers(U,Ee),qe.viewport(ye),qe.scissor(ge),qe.setScissorTest(Ne),Ae){const b=W.get(U.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+ae,b.__webglTexture,Re)}else if(je){const b=ae;for(let N=0;N<U.textures.length;N++){const H=W.get(U.textures[N]);ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0+N,H.__webglTexture,Re,b)}}else if(U!==null&&Re!==0){const b=W.get(U.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,b.__webglTexture,Re)}le=-1};function Mi(U){const ae=W.get(U);return(ae.__readFormat!==U.format||ae.__readType!==U.type)&&(ae.__readFormat=U.format,ae.__readType=U.type,ae.__formatReadable=ct.textureFormatReadable(U.format),ae.__typeReadable=ct.textureTypeReadable(U.type)),ae}this.readRenderTargetPixels=function(U,ae,Re,Ee,Ae,je,x,b=0){if(!(U&&U.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let N=W.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&x!==void 0&&(N=N[x],Array.isArray(N)&&(N=N[0])),N){qe.bindFramebuffer(ie.FRAMEBUFFER,N);try{const H=U.textures[b],q=H.format,_e=H.type;U.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+b);const $=Mi(H);if($.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=U.width-Ee&&Re>=0&&Re<=U.height-Ae&&ie.readPixels(ae,Re,Ee,Ae,pe.convert(q),pe.convert(_e),je)}finally{const H=Pe!==null?W.get(Pe).__webglFramebuffer:null;qe.bindFramebuffer(ie.FRAMEBUFFER,H)}}},this.readRenderTargetPixelsAsync=async function(U,ae,Re,Ee,Ae,je,x,b=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=W.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&x!==void 0&&(N=N[x],Array.isArray(N)&&(N=N[0])),N)if(ae>=0&&ae<=U.width-Ee&&Re>=0&&Re<=U.height-Ae){qe.bindFramebuffer(ie.FRAMEBUFFER,N);const H=U.textures[b],q=H.format,_e=H.type;U.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+b);const $=Mi(H);if($.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const G=ie.createBuffer();ie.bindBuffer(ie.PIXEL_PACK_BUFFER,G),ie.bufferData(ie.PIXEL_PACK_BUFFER,je.byteLength,ie.STREAM_READ),ie.readPixels(ae,Re,Ee,Ae,pe.convert(q),pe.convert(_e),0),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null);const Me=Pe!==null?W.get(Pe).__webglFramebuffer:null;qe.bindFramebuffer(ie.FRAMEBUFFER,Me);const oe=ie.fenceSync(ie.SYNC_GPU_COMMANDS_COMPLETE,0);return ie.flush(),await sh(ie,oe,4),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,G),ie.getBufferSubData(ie.PIXEL_PACK_BUFFER,0,je),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null),ie.deleteBuffer(G),ie.deleteSync(oe),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ae=null,Re=0){const Ee=Math.pow(2,-Re),Ae=Math.floor(U.image.width*Ee),je=Math.floor(U.image.height*Ee),x=ae!==null?ae.x:0,b=ae!==null?ae.y:0;j.setTexture2D(U,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,Re,0,0,x,b,Ae,je),qe.unbindTexture()},this.copyTextureToTexture=function(U,ae,Re=null,Ee=null,Ae=0,je=0){let x,b,N,H,q,_e,$,G,Me;const oe=U.isCompressedTexture?U.mipmaps[je]:U.image;if(Re!==null)x=Re.max.x-Re.min.x,b=Re.max.y-Re.min.y,N=Re.isBox3?Re.max.z-Re.min.z:1,H=Re.min.x,q=Re.min.y,_e=Re.isBox3?Re.min.z:0;else{const me=Math.pow(2,-Ae);x=Math.floor(oe.width*me),b=Math.floor(oe.height*me),U.isDataArrayTexture?N=oe.depth:U.isData3DTexture?N=Math.floor(oe.depth*me):N=1,H=0,q=0,_e=0}Ee!==null?($=Ee.x,G=Ee.y,Me=Ee.z):($=0,G=0,Me=0);const Ve=pe.convert(ae.format),Je=pe.convert(ae.type);let Fe;ae.isData3DTexture?(j.setTexture3D(ae,0),Fe=ie.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(j.setTexture2DArray(ae,0),Fe=ie.TEXTURE_2D_ARRAY):(j.setTexture2D(ae,0),Fe=ie.TEXTURE_2D),qe.activeTexture(ie.TEXTURE0),qe.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,ae.flipY),qe.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),qe.pixelStorei(ie.UNPACK_ALIGNMENT,ae.unpackAlignment);const y=qe.getParameter(ie.UNPACK_ROW_LENGTH),F=qe.getParameter(ie.UNPACK_IMAGE_HEIGHT),X=qe.getParameter(ie.UNPACK_SKIP_PIXELS),se=qe.getParameter(ie.UNPACK_SKIP_ROWS),he=qe.getParameter(ie.UNPACK_SKIP_IMAGES);qe.pixelStorei(ie.UNPACK_ROW_LENGTH,oe.width),qe.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,oe.height),qe.pixelStorei(ie.UNPACK_SKIP_PIXELS,H),qe.pixelStorei(ie.UNPACK_SKIP_ROWS,q),qe.pixelStorei(ie.UNPACK_SKIP_IMAGES,_e);const re=U.isDataArrayTexture||U.isData3DTexture,ve=ae.isDataArrayTexture||ae.isData3DTexture;if(U.isDepthTexture){const me=W.get(U),Ie=W.get(ae),ce=W.get(me.__renderTarget),ee=W.get(Ie.__renderTarget);qe.bindFramebuffer(ie.READ_FRAMEBUFFER,ce.__webglFramebuffer),qe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let De=0;De<N;De++)re&&(ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,W.get(U).__webglTexture,Ae,_e+De),ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,W.get(ae).__webglTexture,je,Me+De)),ie.blitFramebuffer(H,q,H+x,q+b,$,G,$+x,G+b,ie.DEPTH_BUFFER_BIT,ie.NEAREST);qe.bindFramebuffer(ie.READ_FRAMEBUFFER,null),qe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||U.isRenderTargetTexture||W.has(U)){const me=W.get(U),Ie=W.get(ae);qe.bindFramebuffer(ie.READ_FRAMEBUFFER,O),qe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,K);for(let ce=0;ce<N;ce++)re?ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,me.__webglTexture,Ae,_e+ce):ie.framebufferTexture2D(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,me.__webglTexture,Ae),ve?ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ie.__webglTexture,je,Me+ce):ie.framebufferTexture2D(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,Ie.__webglTexture,je),Ae!==0?ie.blitFramebuffer(H,q,H+x,q+b,$,G,$+x,G+b,ie.COLOR_BUFFER_BIT,ie.NEAREST):ve?ie.copyTexSubImage3D(Fe,je,$,G,Me+ce,H,q,x,b):ie.copyTexSubImage2D(Fe,je,$,G,H,q,x,b);qe.bindFramebuffer(ie.READ_FRAMEBUFFER,null),qe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else ve?U.isDataTexture||U.isData3DTexture?ie.texSubImage3D(Fe,je,$,G,Me,x,b,N,Ve,Je,oe.data):ae.isCompressedArrayTexture?ie.compressedTexSubImage3D(Fe,je,$,G,Me,x,b,N,Ve,oe.data):ie.texSubImage3D(Fe,je,$,G,Me,x,b,N,Ve,Je,oe):U.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,je,$,G,x,b,Ve,Je,oe.data):U.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,je,$,G,oe.width,oe.height,Ve,oe.data):ie.texSubImage2D(ie.TEXTURE_2D,je,$,G,x,b,Ve,Je,oe);qe.pixelStorei(ie.UNPACK_ROW_LENGTH,y),qe.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,F),qe.pixelStorei(ie.UNPACK_SKIP_PIXELS,X),qe.pixelStorei(ie.UNPACK_SKIP_ROWS,se),qe.pixelStorei(ie.UNPACK_SKIP_IMAGES,he),je===0&&ae.generateMipmaps===!0&&ae.mipmapsAutoUpdate===!0&&ie.generateMipmap(Fe),qe.unbindTexture()},this.initRenderTarget=function(U){W.get(U).__webglFramebuffer===void 0&&j.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?j.setTextureCube(U,0):U.isData3DTexture?j.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?j.setTexture2DArray(U,0):j.setTexture2D(U,0),qe.unbindTexture()},this.resetState=function(){ne=0,te=0,Pe=null,qe.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}class uv extends Of{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new $t;e.deleteAttribute("uv");const t=new Mn({side:On}),i=new Mn,s=new Zf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Pt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new fi(e,i,6),l=new dn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const c=new Pt(e,Qs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const o=new Pt(e,Qs(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);const f=new Pt(e,Qs(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const h=new Pt(e,Qs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new Pt(e,Qs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const p=new Pt(e,Qs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Qs(n){return new lp({color:0,emissive:16777215,emissiveIntensity:n})}function fv(n){let e=n>>>0||2654435769;return function(){e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function er(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function dv(n,e,t){const i=new Float32Array(t*t);for(let a=0;a<i.length;a++)i[a]=n();const s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=l/e*t,o=a/e*t,f=Math.floor(c),h=Math.floor(o),d=r(c-f),p=r(o-h),u=i[h%t*t+f%t],_=i[h%t*t+(f+1)%t],g=i[(h+1)%t*t+f%t],m=i[(h+1)%t*t+(f+1)%t];s[a*e+l]=(u*(1-d)+_*d)*(1-p)+(g*(1-d)+m*d)*p}return s}function Ru(n,e,t=4,i=5){const s=new Float32Array(e*e);let r=.5,a=0;for(let l=0;l<i;l++){const c=dv(n,e,t<<l);for(let o=0;o<s.length;o++)s[o]+=c[o]*r;a+=r,r*=.5}for(let l=0;l<s.length;l++)s[l]/=a;return s}function ja(n,e,t=!0){return n.colorSpace=e?Gn:Xi,t&&(n.wrapS=n.wrapT=Yr),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=Ji,n.needsUpdate=!0,n}function Ar(n,e,t,{bump:i=2,grime:s=.35}={}){const r=fv(n),a=er(e),l=er(e),c=er(e),o=er(e),f=a.getContext("2d"),h=l.getContext("2d"),d=c.getContext("2d"),p=o.getContext("2d");h.fillStyle="#808080",h.fillRect(0,0,e,e),t(f,h,d,p,e,r);const u=f.getImageData(0,0,e,e),_=h.getImageData(0,0,e,e),g=d.getImageData(0,0,e,e),m=p.getImageData(0,0,e,e),S=Ru(r,e,4,6),C=Ru(r,e,32,3),v=new Float32Array(e*e);for(let I=0;I<e*e;I++){const B=1-s*Math.max(0,S[I]*1.6-.45);u.data[I*4]*=B,u.data[I*4+1]*=B,u.data[I*4+2]*=B*.98,v[I]=_.data[I*4]/255+(C[I]-.5)*.06,g.data[I*4]=Math.max(0,Math.min(255,g.data[I*4]+(S[I]-.5)*90+(C[I]-.5)*40))}f.putImageData(u,0,0);const w=new Uint8ClampedArray(e*e*4),E=new Uint8ClampedArray(e*e*4),M=(I,B)=>v[(B+e)%e*e+(I+e)%e];for(let I=0;I<e;I++)for(let B=0;B<e;B++){const D=(M(B+1,I)-M(B-1,I))*i*e/512*4,Y=(M(B,I+1)-M(B,I-1))*i*e/512*4,O=1/Math.hypot(D,Y,1),K=(I*e+B)*4;w[K]=(-D*O*.5+.5)*255,w[K+1]=(Y*O*.5+.5)*255,w[K+2]=(O*.5+.5)*255,w[K+3]=255,E[K]=255,E[K+1]=g.data[K],E[K+2]=m.data[K],E[K+3]=255}const A=er(e),z=er(e);return A.getContext("2d").putImageData(new ImageData(w,e,e),0,0),z.getContext("2d").putImageData(new ImageData(E,e,e),0,0),{map:ja(new Xo(a),!0),normalMap:ja(new Xo(A),!1),orm:ja(new Xo(z),!1)}}const Qt=n=>{const e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function Ns(n,e,t,i,s,r=.2,a=1){n.strokeStyle=s,n.lineCap="round";for(let l=0;l<i;l++){const c=e()*t,o=e()*t,f=e()*Math.PI,h=(.02+e()*r)*t;n.lineWidth=a*(.4+e()),n.globalAlpha=.15+e()*.5,n.beginPath(),n.moveTo(c,o),n.lineTo(c+Math.cos(f)*h,o+Math.sin(f)*h),n.stroke()}n.globalAlpha=1}function $l(n,e,t,i,s){for(let r=0;r<i;r++){const a=e()*t,l=e()*t*.6,c=(.15+e()*.5)*t,o=2+e()*10,f=n.createLinearGradient(0,l,0,l+c);f.addColorStop(0,s),f.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.12+e()*.25,n.fillStyle=f,n.fillRect(a,l,o,c)}n.globalAlpha=1}function hv(n,e,t,i,s,r){n.fillStyle="#8f9690",n.fillRect(0,0,s,s),t.fillStyle=Qt(.62),t.fillRect(0,0,s,s),i.fillStyle=Qt(.25),i.fillRect(0,0,s,s);const a=s/2;for(let l=0;l<2;l++)for(let c=0;c<2;c++){const o=c*a,f=l*a,h=.88+r()*.2;n.fillStyle=`rgb(${132*h|0},${141*h|0},${136*h|0})`,n.fillRect(o+3,f+3,a-6,a-6);const d=a*.12;e.fillStyle=Qt(.56),e.fillRect(o+d,f+d,a-2*d,a-2*d),e.strokeStyle=Qt(.36),e.lineWidth=3,e.strokeRect(o+d,f+d,a-2*d,a-2*d),n.strokeStyle="rgba(30,34,36,0.5)",n.lineWidth=2,n.strokeRect(o+d,f+d,a-2*d,a-2*d),e.strokeStyle=Qt(.12),e.lineWidth=5,e.strokeRect(o,f,a,a),n.strokeStyle="#1a1d1f",n.lineWidth=4,n.strokeRect(o,f,a,a),t.strokeStyle=Qt(.9),t.lineWidth=6,t.strokeRect(o,f,a,a);for(let p=0;p<6;p++)for(const[u,_]of[[o+d*.5+(a-d)*p/6+6,f+d*.5],[o+d*.5+(a-d)*p/6+6,f+a-d*.5],[o+d*.5,f+d*.5+(a-d)*p/6+6],[o+a-d*.5,f+d*.5+(a-d)*p/6+6]])e.fillStyle=Qt(.85),e.beginPath(),e.arc(u,_,3.2,0,7),e.fill(),n.fillStyle="rgba(200,205,200,0.5)",n.beginPath(),n.arc(u-.6,_-.6,2.2,0,7),n.fill(),i.fillStyle=Qt(.9),i.beginPath(),i.arc(u,_,3.2,0,7),i.fill()}for(let l=0;l<260;l++){const c=r()<.5,o=Math.round(r()*2)*a+(r()-.5)*22,f=r()*s,h=1+r()*5,d=c?o:f,p=c?f:o;n.fillStyle=`rgba(${70+r()*40|0},${72+r()*30|0},${70+r()*30|0},0.9)`,n.beginPath(),n.ellipse(d,p,h,h*(.4+r()),r()*3,0,7),n.fill(),i.fillStyle=Qt(1),i.beginPath(),i.arc(d,p,h,0,7),i.fill(),t.fillStyle=Qt(.35),t.beginPath(),t.arc(d,p,h,0,7),t.fill()}$l(n,r,s,46,"rgba(40,30,22,0.9)"),$l(t,r,s,30,"rgba(255,255,255,0.8)"),Ns(n,r,s,150,"#cfd3cf",.12,1),Ns(e,r,s,80,"#606060",.12,1.4)}function pv(n,e,t,i,s,r){n.fillStyle="#3a3d40",n.fillRect(0,0,s,s),t.fillStyle=Qt(.5),t.fillRect(0,0,s,s),i.fillStyle=Qt(.85),i.fillRect(0,0,s,s);const a=s/2;for(let o=0;o<2;o++)for(let f=0;f<2;f++){const h=f*a,d=o*a,p=.8+r()*.35;n.fillStyle=`rgb(${58*p|0},${61*p|0},${64*p|0})`,n.fillRect(h+2,d+2,a-4,a-4);const u=a/14;for(let _=0;_<14;_++)for(let g=0;g<14;g++){const m=h+(_+.5)*u,S=d+(g+.5)*u,C=(_+g)%2?.785:-.785;e.fillStyle=Qt(.78),e.beginPath(),e.ellipse(m,S,u*.36,u*.11,C,0,7),e.fill(),n.fillStyle="rgba(120,124,128,0.35)",n.beginPath(),n.ellipse(m-.5,S-.5,u*.34,u*.09,C,0,7),n.fill(),t.fillStyle=Qt(.3),t.beginPath(),t.ellipse(m,S,u*.34,u*.1,C,0,7),t.fill()}e.strokeStyle=Qt(.1),e.lineWidth=6,e.strokeRect(h,d,a,a),n.strokeStyle="#0c0d0e",n.lineWidth=5,n.strokeRect(h,d,a,a);for(const[_,g]of[[h+14,d+14],[h+a-14,d+14],[h+14,d+a-14],[h+a-14,d+a-14]])e.fillStyle=Qt(.25),e.beginPath(),e.arc(_,g,5,0,7),e.fill(),n.fillStyle="#17181a",n.beginPath(),n.arc(_,g,5,0,7),n.fill()}const l=n.createLinearGradient(0,0,s,0);l.addColorStop(.2,"rgba(150,155,160,0)"),l.addColorStop(.5,"rgba(150,155,160,0.16)"),l.addColorStop(.8,"rgba(150,155,160,0)"),n.fillStyle=l,n.fillRect(0,0,s,s);const c=t.createLinearGradient(0,0,s,0);c.addColorStop(.2,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.35)"),c.addColorStop(.8,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(0,0,s,s),Ns(n,r,s,260,"#8d9196",.2,1.2),Ns(t,r,s,200,"#202020",.2,2);for(let o=0;o<26;o++){const f=r()*s,h=r()*s,d=6+r()*34,p=n.createRadialGradient(f,h,0,f,h,d);p.addColorStop(0,"rgba(8,8,10,0.55)"),p.addColorStop(1,"rgba(8,8,10,0)"),n.fillStyle=p,n.fillRect(f-d,h-d,2*d,2*d);const u=t.createRadialGradient(f,h,0,f,h,d);u.addColorStop(0,"rgba(0,0,0,0.6)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(f-d,h-d,2*d,2*d)}}function mv(n,e,t,i,s,r){n.fillStyle="#6c7074",n.fillRect(0,0,s,s),t.fillStyle=Qt(.42),t.fillRect(0,0,s,s),i.fillStyle=Qt(1),i.fillRect(0,0,s,s);for(let a=0;a<1400;a++){const l=r()*s,c=r()*s,o=20+r()*160,f=90+r()*70|0;n.strokeStyle=`rgba(${f},${f+3},${f+6},0.25)`,n.lineWidth=1,n.beginPath(),n.moveTo(c,l),n.lineTo(c+o,l+(r()-.5)*2),n.stroke()}for(let a=0;a<60;a++){const l=r()*s,c=r()*s,o=8+r()*46,f=n.createRadialGradient(l,c,0,l,c,o);f.addColorStop(0,r()<.5?"rgba(92,52,28,0.5)":"rgba(20,20,24,0.5)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-o,c-o,2*o,2*o);const h=t.createRadialGradient(l,c,0,l,c,o);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(l-o,c-o,2*o,2*o)}Ns(n,r,s,200,"#c2c6ca",.15,1),Ns(e,r,s,120,"#555",.15,1.5)}function gv(n,e,t,i,s,r){n.fillStyle="#e4e4e0",n.fillRect(0,0,s,s),t.fillStyle=Qt(.55),t.fillRect(0,0,s,s),i.fillStyle=Qt(.1),i.fillRect(0,0,s,s);for(let a=0;a<300;a++){const l=r()*s,c=r()*s,o=.8+r()*r()*r()*9;n.fillStyle=`rgba(${100+r()*50|0},${100+r()*45|0},${104+r()*40|0},0.8)`,n.beginPath(),n.ellipse(l,c,o,o*(.3+r()*.8),r()*3,0,7),n.fill(),i.fillStyle=Qt(.5),i.beginPath(),i.arc(l,c,o,0,7),i.fill(),e.fillStyle=Qt(.42),e.beginPath(),e.arc(l,c,o,0,7),e.fill(),t.fillStyle=Qt(.3),t.beginPath(),t.arc(l,c,o,0,7),t.fill()}$l(n,r,s,30,"rgba(50,38,28,0.8)"),Ns(n,r,s,200,"#70706c",.1,1)}function xv(n,e,t,i,s,r){n.fillStyle="#d8d6d0",n.fillRect(0,0,s,s),t.fillStyle=Qt(.92),t.fillRect(0,0,s,s),i.fillStyle=Qt(0),i.fillRect(0,0,s,s);for(let a=0;a<s;a+=4)e.fillStyle=Qt(.44),e.fillRect(0,a,s,2);for(let a=0;a<s;a+=4)e.fillStyle="rgba(160,160,160,0.5)",e.fillRect(a,0,2,s);for(let a=0;a<40;a++){const l=r()*s,c=6+r()*20,o=e.createLinearGradient(0,l,0,l+c);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.5)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,l,s,c),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,l+c*.6,s,c*.5)}for(let a=0;a<50;a++){const l=r()*s,c=r()*s,o=10+r()*50,f=n.createRadialGradient(l,c,0,l,c,o);f.addColorStop(0,"rgba(40,34,28,0.3)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-o,c-o,2*o,2*o)}}let Ro=null;function ud(){return Ro||(Ro={panel:Ar(11,1024,hv,{bump:2.4}),floor:Ar(23,1024,pv,{bump:3,grime:.45}),metal:Ar(37,512,mv,{bump:1.2}),paint:Ar(41,512,gv,{bump:1.6}),cloth:Ar(53,256,xv,{bump:2.2,grime:.2})},Ro)}const Cu={neonViolet:14242287,turquoise:8702925},$o=6,vv={uWake:{value:0},uTime:{value:0},uUzQ:{value:2},uUzOff:{value:0},uAO:{value:.5},uWakeA:{value:new St(Cu.turquoise)},uWakeB:{value:new St(Cu.neonViolet)}},_v=`
attribute vec3 aFlat; attribute vec3 aFlatN;
varying vec3 vFlat; varying vec3 vFlatN;
`,yv=`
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
`,bv=`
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
`,Mv=`
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= uzAO;
reflectedLight.indirectSpecular *= uzAO;
`;function wv(n){Object.assign(n.uniforms,vv,this.userData.room),n.vertexShader=_v+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlat = aFlat; vFlatN = aFlatN;`),n.fragmentShader=yv+n.fragmentShader.replace("#include <normal_fragment_maps>",bv).replace("#include <aomap_fragment>",Mv)}function Sv(n,e){return{uFrost:{value:Array.from({length:$o},()=>new on(0,-100,0,.001))},uRoomMin:{value:new ue(...n)},uRoomMax:{value:new ue(...e)}}}function Rr(n,e,{color:t=16777215,rough:i=1,metal:s=1,normal:r=1}={}){const a=ud()[n],l=new Mn({map:a.map,normalMap:a.normalMap,roughnessMap:a.orm,metalnessMap:a.orm,color:t,roughness:i,metalness:s,vertexColors:!0});return l.normalScale.set(r,r),l.userData.room=e,l.onBeforeCompile=wv,l.customProgramCacheKey=()=>"uzor2",l}const aa={wall:["panel",16777215],wallDark:["panel",6120555],ceil:["panel",4014663],floor:["floor",16777215],steel:["metal",16777215],steelDark:["metal",4869458],bronze:["metal",12092746],copper:["metal",13662538],weld:["metal",15133938],orange:["paint",13132830],yellow:["paint",13214247],teal:["paint",3112838],white:["paint",14276559],paper:["paint",6118229],red:["paint",9316898],rubber:["cloth",1776671],cloth:["cloth",7305827],clothBlue:["cloth",3952491],clothWarm:["cloth",10123861]};function Gi(n,e=1,t=null){const i=new Ls({color:new St(n).multiplyScalar(e),map:t,toneMapped:!1});return i.userData.unlit=!0,i.userData.noShadow=!0,i}function Ev(n){return{panel:Rr("panel",n),floor:Rr("floor",n,{rough:.85}),metal:Rr("metal",n),paint:Rr("paint",n),cloth:Rr("cloth",n)}}const ni={max:.45,thin:.012,vol:.035,gap:.014,touch:.006,item:.6},Ur=n=>[n.x1-n.x0,n.y1-n.y0,n.z1-n.z0],Tv=n=>{const[e,t,i]=Ur(n);return Math.max(e,t,i)<=ni.max&&t>=ni.thin&&Math.min(e,i)>=ni.thin&&e*t*i<=ni.vol};function Av(n,{floors:e=[0]}={}){const i=new Map,s=(m,S)=>m+","+S,r=(m,S)=>{if(!(m.x1-m.x0>60||m.z1-m.z0>200))for(let C=Math.floor((m.x0-.01)/.5);C<=Math.floor((m.x1+.01)/.5);C++)for(let v=Math.floor((m.z0-.01)/.5);v<=Math.floor((m.z1+.01)/.5);v++)S(s(C,v))},a=[];n.forEach((m,S)=>{m._n=S,m._small=Tv(m),m.x1-m.x0>60||m.z1-m.z0>200?a.push(m):r(m,C=>(i.get(C)||i.set(C,[]).get(C)).push(m))});const l=m=>{const S=new Set(a);return r(m,C=>{for(const v of i.get(C)||[])S.add(v)}),S.delete(m),S},c=[],o=new Set;for(const m of n){if(!m._small||m.fix||m.loose||m.soft===!1)continue;const S=(m.x0+m.x1)/2,C=(m.y0+m.y1)/2,v=(m.z0+m.z1)/2,w=(m.x1-m.x0)*(m.z1-m.z0);let E=e.some(z=>Math.abs(m.y0-z)<=ni.gap),M=!1,A=!1;for(const z of l(m)){const I=(z.x1-z.x0)*(z.z1-z.z0),B=S>=z.x0-.005&&S<=z.x1+.005&&v>=z.z0-.005&&v<=z.z1+.005;if(B&&!z._small&&C>z.y0&&C<z.y1-.004){M=!0;break}B&&!E&&Math.abs(m.y0-z.y1)<=ni.gap&&(!z._small||I>=w*2.5)&&(E=!0),Math.abs(z.y0-m.y1)<=ni.gap&&I>w*1.5&&z.x0<m.x1&&z.x1>m.x0&&z.z0<m.z1&&z.z1>m.z0&&(A=!0)}M||A||(c.push(m),E&&o.add(m))}const f=new Map(c.map(m=>[m,m])),h=new Map(c.map(m=>[m,{x0:m.x0,x1:m.x1,y0:m.y0,y1:m.y1,z0:m.z0,z1:m.z1}])),d=m=>{for(;f.get(m)!==m;)f.set(m,f.get(f.get(m))),m=f.get(m);return m},p=new Set(c),u=ni.touch;for(const m of c)for(const S of l(m)){if(!p.has(S)||S._n<m._n||m.x0>S.x1+u||S.x0>m.x1+u||m.y0>S.y1+u||S.y0>m.y1+u||m.z0>S.z1+u||S.z0>m.z1+u||m.solo&&S.solo&&o.has(m)&&o.has(S))continue;const C=d(m),v=d(S);if(C===v)continue;const w=h.get(C),E=h.get(v),M={x0:Math.min(w.x0,E.x0),x1:Math.max(w.x1,E.x1),y0:Math.min(w.y0,E.y0),y1:Math.max(w.y1,E.y1),z0:Math.min(w.z0,E.z0),z1:Math.max(w.z1,E.z1)};Math.max(...Ur(M))>ni.item||(f.set(v,C),h.set(C,M))}const _=new Map;for(const m of c){const S=d(m);(_.get(S)||_.set(S,[]).get(S)).push(m)}const g=[];for(const m of _.values()){if(!m.some(E=>o.has(E)))continue;const S=h.get(d(m[0])),C=new Set(m);let v=!1;const w=[];for(const E of m)for(const M of l(E))if(!(C.has(M)||p.has(M)||M.fix||M.loose||Math.max(...Ur(M))>ni.max)&&!(E.x0>M.x1+u||M.x0>E.x1+u||E.y0>M.y1+u||M.y0>E.y1+u||E.z0>M.z1+u||M.z0>E.z1+u)){if(M.soft===!1){v=!0;break}M.y0>=S.y0+.008&&!M._small&&Math.max(Math.max(S.x1,M.x1)-Math.min(S.x0,M.x0),Math.max(S.z1,M.z1)-Math.min(S.z0,M.z0))<=ni.item&&(C.add(M),w.push(M))}if(!v){for(const E of w)S.x0=Math.min(S.x0,E.x0),S.x1=Math.max(S.x1,E.x1),S.y1=Math.max(S.y1,E.y1),S.z0=Math.min(S.z0,E.z0),S.z1=Math.max(S.z1,E.z1);g.push({parts:[...m,...w].map(E=>E._n),box:S})}}for(let m=g.length-1;m>=0;m--){const S=g[m].box;if(Math.max(...Ur(S))>.07)continue;const C=(S.x0+S.x1)/2,v=(S.z0+S.z1)/2,w=g.find(E=>E!==g[m]&&Math.max(...Ur(E.box))>.07&&C>E.box.x0&&C<E.box.x1&&v>E.box.z0&&v<E.box.z1&&S.y0>=E.box.y0+.015&&S.y0<=E.box.y1+ni.gap+.01);w&&(w.parts.push(...g[m].parts),w.box.y1=Math.max(w.box.y1,S.y1),g.splice(m,1))}return g.sort((m,S)=>m.parts[0]-S.parts[0]),g}function Rv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,c=new fn;c.morphTargetsRelative=l;let o=0;for(let f=0;f<n.length;++f){const h=n[f];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,u,f),o+=u}}if(t){let f=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let u=0;u<p.count;++u)h.push(p.getX(u)+f);f+=n[d].attributes.position.count}c.setIndex(h)}for(const f in r){const h=Pu(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in a){const h=a[f][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<h;++d){const p=[];for(let _=0;_<a[f].length;++_)p.push(a[f][_][d]);const u=Pu(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(u)}}}return c}function Pu(n){let e,t,i,s=-1,r=0;for(let o=0;o<n.length;++o){const f=n[o];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),l=new En(a,t,i);let c=0;for(let o=0;o<n.length;++o){const f=n[o];if(f.isInterleavedBufferAttribute){const h=c/t;for(let d=0,p=f.count;d<p;d++)for(let u=0;u<t;u++){const _=f.getComponent(d,u);l.setComponent(d+h,u,_)}}else a.set(f.array,c);c+=f.count*t}return s!==void 0&&(l.gpuType=s),l}const Cr=new ue;function ei(n,e,t,i,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Cr.copy(e),Cr[i]=0,Cr.normalize();const o=.5*a/(a+l),f=1-Cr.angleTo(n)/c;return Math.sign(Cr[t])===1?f*o:l/(a+l)+o+o*(1-f)}class bc extends $t{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new ue,o=new ue,f=new ue(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,u=h.length/6,_=new ue,g=.5/a;for(let m=0,S=0;m<h.length;m+=3,S+=2)switch(c.fromArray(h,m),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[m+0]=f.x*Math.sign(c.x)+o.x*r,h[m+1]=f.y*Math.sign(c.y)+o.y*r,h[m+2]=f.z*Math.sign(c.z)+o.z*r,d[m+0]=o.x,d[m+1]=o.y,d[m+2]=o.z,Math.floor(m/u)){case 0:_.set(1,0,0),p[S+0]=ei(_,o,"z","y",r,i),p[S+1]=1-ei(_,o,"y","z",r,t);break;case 1:_.set(-1,0,0),p[S+0]=1-ei(_,o,"z","y",r,i),p[S+1]=1-ei(_,o,"y","z",r,t);break;case 2:_.set(0,1,0),p[S+0]=1-ei(_,o,"x","z",r,e),p[S+1]=ei(_,o,"z","x",r,i);break;case 3:_.set(0,-1,0),p[S+0]=1-ei(_,o,"x","z",r,e),p[S+1]=1-ei(_,o,"z","x",r,i);break;case 4:_.set(0,0,1),p[S+0]=1-ei(_,o,"x","y",r,e),p[S+1]=1-ei(_,o,"y","x",r,t);break;case 5:_.set(0,0,-1),p[S+0]=ei(_,o,"x","y",r,e),p[S+1]=1-ei(_,o,"y","x",r,t);break}}static fromJSON(e){return new bc(e.width,e.height,e.depth,e.segments,e.radius)}}const Wr=42,Co=new St,Cv=new ue(1,0,0);function fd(n){const e=n.z/Wr,t=Wr-n.y;return n.set(n.x,Wr-t*Math.cos(e),t*Math.sin(e))}function Cs(n,e=new _n){return e.setFromAxisAngle(Cv,-n/Wr)}function Zn(n,e,t,i=new ue){return fd(i.set(n,e,t))}function Pv(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new ue;for(let a=0;a<e.count;a++){const l=e.getX(a),c=e.getY(a),o=e.getZ(a);i[a*3]=l,i[a*3+1]=c,i[a*3+2]=o;const f=t.getX(a),h=t.getY(a),d=t.getZ(a);s[a*3]=f,s[a*3+1]=h,s[a*3+2]=d,fd(r.set(l,c,o)),e.setXYZ(a,r.x,r.y,r.z);const p=o/Wr,u=Math.cos(p),_=Math.sin(p);t.setXYZ(a,f,h*u+d*_,-h*_+d*u)}return n.setAttribute("aFlat",new En(i,3)),n.setAttribute("aFlatN",new En(s,3)),n.computeBoundingSphere(),n.computeBoundingBox(),n}new Gt;const Lv=new In,Iv=new ue,Dv=new ue(1,1,1),Lu=[],zv={floors:[0]};function kv(n,e){const t=[],i=(f,h,d,p,u,_)=>{h-f>1e-4&&p-d>1e-4&&_-u>1e-4&&t.push({x0:f,x1:h,y0:d,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}class ii{constructor({record:e=!1}={}){this.bins=new Map,this.record=e,this.fix="",this.solo=!1,this.parts=[]}fixed(e,t){const i=this.fix;this.fix=e||"закреплено";try{t()}finally{this.fix=i}return this}note(e,t){if(!this.record)return;t.computeBoundingBox();const i=t.boundingBox,s=aa[e],r={mat:e,fix:this.fix,solo:this.solo,soft:!!s,at:ii.trace?ii.trace():"",x0:i.min.x,x1:i.max.x,y0:i.min.y,y1:i.max.y,z0:i.min.z,z1:i.max.z};this.parts.push({p:r,g:t,bin:s?s[0]:e})}takeLoose(){const e=this.parts,t=Av(e.map(s=>s.p),{floors:zv.floors}),i=new Set;for(const s of t){const r=s.box,a=(r.x0+r.x1)/2,l=(r.y0+r.y1)/2,c=(r.z0+r.z1)/2,o="lz"+Lu.length,f=s.parts.map(h=>{const d=e[h];return i.add(d.g),d.p.loose=o,d.g.translate(-a,-l,-c),{mat:d.p.mat,faktura:d.bin,g:d.g}});Lu.push({id:o,x:a,y:l,z:c,h:[Math.max(.02,(r.x1-r.x0)/2),Math.max(.012,(r.y1-r.y0)/2),Math.max(.02,(r.z1-r.z0)/2)],vol:(r.x1-r.x0)*(r.y1-r.y0)*(r.z1-r.z0),geos:f})}if(i.size)for(const[s,r]of[...this.bins]){const a=r.filter(l=>!i.has(l));a.length?this.bins.set(s,a):this.bins.delete(s)}this.parts=[]}add(e,t,i){let s=t.index?t.toNonIndexed():t.clone();for(const a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);s.attributes.uv||s.setAttribute("uv",new En(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),this.note(e,s);const r=aa[e];if(r){Co.set(r[1]);const a=s.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=Co.r,l[c*3+1]=Co.g,l[c*3+2]=Co.b;s.setAttribute("color",new En(l,3)),e=r[0]}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s),this}addColored(e,t){const i=t.index?t.toNonIndexed():t.clone();for(const s of Object.keys(i.attributes))["position","normal","uv","color"].includes(s)||i.deleteAttribute(s);if(i.attributes.uv||i.setAttribute("uv",new En(new Float32Array(i.attributes.position.count*2),2)),!i.attributes.color){const s=i.attributes.position.count,r=new Float32Array(s*3).fill(1);i.setAttribute("color",new En(r,3))}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(i),this}mtx(e,t,i,s=0,r=0,a=0,l=1,c=1,o=1){return new Gt().compose(Iv.set(e,t,i),new _n().setFromEuler(Lv.set(s,r,a,"YXZ")),Dv.set(l,c,o)).clone()}box(e,t,i,s,r,a,l,{rx:c=0,ry:o=0,rz:f=0,tile:h=2,uo:d=0,vo:p=0,bevel:u}={}){const _=c||o||f;if(ii.holes&&ii.holes.length&&!_&&!this.noHoles){const z={x0:t-r/2,x1:t+r/2,y0:i-a/2,y1:i+a/2,z0:s-l/2,z1:s+l/2},I=ii.holes.filter(B=>B.x0<z.x1&&B.x1>z.x0&&B.y0<z.y1&&B.y1>z.y0&&B.z0<z.z1&&B.z1>z.z0);if(I.length){let B=[z];for(const D of I)B=B.flatMap(Y=>kv(Y,D));this.noHoles=!0;try{for(const D of B)this.box(e,(D.x0+D.x1)/2,(D.y0+D.y1)/2,(D.z0+D.z1)/2,D.x1-D.x0,D.y1-D.y0,D.z1-D.z0,{tile:h,uo:d,vo:p,bevel:0})}finally{this.noHoles=!1}return this}}const g=_?1:Math.max(1,Math.ceil(l/.8)),m=_&&Math.abs(Math.abs(o)-Math.PI/2)<.01?Math.max(1,Math.ceil(r/.8)):1,S=Math.min(r,a,l),C=Math.max(r,a,l);u===void 0&&(u=S>=.1&&C<=2.2&&g<=3?Math.min(.022,S*.14):0);const v=u?new bc(r,a,l,1,u):new $t(r,a,l,m,1,g),w=v.index?v.toNonIndexed():v,E=w.attributes.position,M=w.attributes.normal,A=w.attributes.uv;for(let z=0;z<E.count;z++){const I=E.getX(z)+(_?0:t),B=E.getY(z)+(_?0:i),D=E.getZ(z)+(_?0:s),Y=Math.abs(M.getX(z)),O=Math.abs(M.getY(z));Y>.5?A.setXY(z,D/h+d,B/h+p):O>.5?A.setXY(z,I/h+d,D/h+p):A.setXY(z,I/h+d,B/h+p)}return this.add(e,w,this.mtx(t,i,s,c,o,f))}slab(e,t,i,s,r,a,l,c){return this.box(e,(t+r)/2,(i+a)/2,(s+l)/2,Math.abs(r-t),Math.abs(a-i),Math.abs(l-s),c)}pipe(e,t,i,s,{seg:r=12,cap:a=!1}={}){const l=new ue(...t),c=new ue(...i),o=l.distanceTo(c),f=new Ai(s,s,o,r,Math.max(1,Math.ceil(o/.8)),!a),h=f.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,h.getX(p)*Math.max(1,Math.round(s*12)),h.getY(p)*o/2);const d=new _n().setFromUnitVectors(new ue(0,1,0),c.clone().sub(l).normalize());return this.add(e,f,new Gt().compose(l.clone().add(c).multiplyScalar(.5),d,new ue(1,1,1)))}cable(e,t,i=.025,{seg:s=6,tension:r=.5}={}){const a=new qf(t.map(c=>new ue(...c)),!1,"catmullrom",r),l=Math.max(8,Math.ceil(a.getLength()/.12));return this.add(e,new vc(a,l,i,s,!1))}wall(e,t,i,s,r,a,l,c,o=[],f){const h=o.slice().sort((_,g)=>_.a0-g.a0),d=(_,g,m,S)=>{g-_<1e-4||S-m<1e-4||(t==="x"?this.slab(e,i-c/2,m,_,i+c/2,S,g,f):this.slab(e,_,m,i-c/2,g,S,i+c/2,f))},p=.003;let u=s;for(const _ of h)d(u,_.a0-p,a,l),d(_.a0-p,_.a1+p,a,_.y0-p),d(_.a0-p,_.a1+p,_.y1+p,l),u=_.a1+p;return d(u,r,a,l),this}build(e,{shadows:t=!0}={}){this.record&&this.takeLoose();const i=new or;for(const[s,r]of this.bins){const a=e[s];if(!a)throw new Error("нет материала "+s);const l=Pv(Rv(r,!1));for(const o of r)o.dispose();const c=new Pt(l,a);c.name=s,c.castShadow=t&&!a.transparent&&!a.userData.noShadow,c.receiveShadow=!a.userData.unlit,i.add(c)}return this.bins.clear(),i}}class Nv{constructor(e,{spots:t=3,points:i=3}={}){this.defs=[],this.spots=[],this.points=[],this.slotDef=[],this.dirty=[],this.rr=0,this.shadowsPerFrame=3,this.forceShadows=!1;for(let s=0;s<t;s++){const r=new hp(16777215,0,30,.6,.5,1.6);r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.0015,r.shadow.normalBias=.03,r.shadow.camera.near=.2,r.shadow.autoUpdate=!1,e.add(r,r.target),this.spots.push(r),this.slotDef.push(null),this.dirty.push(!0)}for(let s=0;s<i;s++){const r=new Zf(16777215,0,12,1.8);e.add(r),this.points.push(r)}this.nSpots=t,this.nPoints=i}setTier({spots:e,shadowSpots:t,shadowSize:i,points:s,shadowsPerFrame:r}){this.nSpots=Math.min(e,this.spots.length),this.nPoints=Math.min(s,this.points.length),this.shadowsPerFrame=r,this.spots.forEach((a,l)=>{a.visible=l<this.nSpots,a.castShadow=l<t,a.shadow.mapSize.x!==i&&(a.shadow.mapSize.set(i,i),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),this.dirty[l]=!0}),this.points.forEach((a,l)=>{a.visible=l<this.nPoints})}add(e){return e.world=Zn(...e.pos),e.to&&(e.worldTo=Zn(...e.to)),e.reach=e.reach||26,e.col=new St(e.color),this.defs.push(e),e}touch(e,t){this.spots.forEach((i,s)=>{const r=this.slotDef[s];r&&Math.hypot(r.pos[0]-e,r.pos[2]-t)<(r.dist||14)+1&&(this.dirty[s]=!0)})}update(e,t,i,s=0,r=null){const a=(o,f,h)=>{const d=[];for(const p of this.defs){if(p.kind!==o||p.off)continue;const u=Math.hypot(p.pos[0]-e,p.pos[2]-t),_=1-Math.min(1,Math.max(0,(u-(p.reach-5))/5));_>0&&d.push([_*(p.prio||1),_,p])}d.sort((p,u)=>u[0]-p[0]);for(let p=0;p<f.length;p++){const u=f[p],_=p<h?d[p]:null;if(!_){u.intensity=0,o==="spot"&&(this.slotDef[p]=null);continue}const g=_[2],m=g.wakeKeep??.16;u.color.copy(g.col),s>0&&r&&u.color.lerp(r,s*.75),u.intensity=g.power*_[1]*(g.flicker?g.flicker(i):1)*(1-s*(1-m)),u.position.copy(g.world),u.distance=g.dist||14,u.decay=g.decay??(o==="spot"?1.6:1.8),o==="spot"&&(u.target.position.copy(g.worldTo),u.target.updateMatrixWorld(),u.angle=g.angle||.6,u.penumbra=g.penumbra??.6,u.shadow.camera.far=u.distance,u.shadow.camera.near=g.near||.2,this.slotDef[p]!==g&&(this.slotDef[p]=g,this.dirty[p]=!0))}};a("spot",this.spots,this.nSpots),a("point",this.points,this.nPoints);let l=this.forceShadows?99:this.shadowsPerFrame,c=0;for(let o=0;o<this.spots.length&&l>0;o++){const f=(this.rr+o)%this.spots.length,h=this.spots[f];!h.castShadow||!h.visible||(this.forceShadows||this.dirty[f]&&h.intensity>0)&&(h.shadow.needsUpdate=!0,this.dirty[f]=!1,l--,c++,this.rr=f+1)}return c}}let Et=null;function dd(n){Et=n}function tr(n,e,t,i=1e9){let s=null,r=i,a=0,l=0;for(const o of t){let f=0,h=r,d=-1,p=0,u=!1;for(let _=0;_<3&&!u;_++){const g=_===0?o.x0:_===1?o.y0:o.z0,m=_===0?o.x1:_===1?o.y1:o.z1,S=n[_],C=e[_];if(Math.abs(C)<1e-9){(S<g||S>m)&&(u=!0);continue}let v=(g-S)/C,w=(m-S)/C,E=-1;if(v>w){const M=v;v=w,w=M,E=1}v>f&&(f=v,d=_,p=E),w<h&&(h=w),f>h&&(u=!0)}!u&&d>=0&&f>1e-4&&f<r&&(r=f,s=o,a=d,l=p)}if(!s)return null;const c=[0,0,0];return c[a]=l,{box:s,t:r,n:c}}const Uv=(n,e,t)=>n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1;function Fv(n,e,t,i,s){let r=0,a=1;const l=t-n,c=i-e;for(const[o,f]of[[-l,n-s.x0],[l,s.x1-n],[-c,e-s.z0],[c,s.z1-e]]){if(Math.abs(o)<1e-12){if(f<0)return!1;continue}const h=f/o;if(o<0){if(h>a)return!1;h>r&&(r=h)}else{if(h<r)return!1;h<a&&(a=h)}}return r<a}function la(n,e,t,i,s,r,a,l=Et.PH){if(l.legacyPush){for(const p of i)for(const u of p){if(!a(u))continue;const _=Math.max(u.x0,Math.min(n.x,u.x1)),g=Math.max(u.z0,Math.min(n.z,u.z1)),m=n.x-_,S=n.z-g,C=Math.hypot(m,S);if(C<r&&C>1e-6)n.x=_+m/C*r,n.z=g+S/C*r;else if(C<=1e-6){const v=[[u.x0-r-n.x,0],[u.x1+r-n.x,0],[0,u.z0-r-n.z],[0,u.z1+r-n.z]].sort((w,E)=>Math.abs(w[0]+w[1])-Math.abs(E[0]+E[1]))[0];n.x+=v[0],n.z+=v[1]}}return!1}const c=(p,u)=>{for(const _ of i)for(const g of _)if(a(g)&&Uv(p,u,g))return g;return null},o=c(e,t);if(!o)for(const p of i)for(const u of p)a(u)&&Fv(e,t,n.x,n.z,u)&&(n.x=e,n.z=t);for(let p=0;p<2;p++){for(const u of s){if(!a(u))continue;const _=n.x-u.x,g=n.z-u.z,m=Math.hypot(_,g),S=u.r+r;m<S&&m>1e-6&&(n.x=u.x+_/m*S,n.z=u.z+g/m*S)}for(const u of i)for(const _ of u){if(!a(_))continue;const g=Math.max(_.x0,Math.min(n.x,_.x1)),m=Math.max(_.z0,Math.min(n.z,_.z1)),S=n.x-g,C=n.z-m,v=Math.hypot(S,C);v<r&&v>1e-6&&(n.x=g+S/v*r,n.z=m+C/v*r)}}const f=c(n.x,n.z);if(!f)return!1;if(!o)return n.x=e,n.z=t,!0;const h=.01,d=[[f.x0-r-h,n.z],[f.x1+r+h,n.z],[n.x,f.z0-r-h],[n.x,f.z1+r+h]].filter(p=>!c(p[0],p[1])&&(l.exitAnywhere||Et.placeAt(p[0],p[1],.02,n.y||0))).sort((p,u)=>Math.hypot(p[0]-n.x,p[1]-n.z)-Math.hypot(u[0]-n.x,u[1]-n.z));return d.length?(n.x=d[0][0],n.z=d[0][1]):(n.x=e,n.z=t),!0}function Iu(n,e,t,i=.3,s=.6,r=n.x,a=n.z){return la(n,r,a,[e.boxes],e.circles,t,l=>l.y1>i&&l.y0<s)}const Du=n=>({x0:n.x-n.hx,x1:n.x+n.hx,z0:n.z-n.hz,z1:n.z+n.hz,y0:n.y-n.hy,y1:n.y+n.hy,body:n});function hd(n,e,t,i,s=[],r=Et.playerR*.75){let a=0;const l=c=>{c.y1>a&&c.y1<=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y1)};for(const c of i.boxes)c.y1<50&&l(c);for(const c of s)l(c);return a}function Po(n,e,t,i,s=[],r=Et.playerR*.9){let a=99;const l=c=>{c.y0<a&&c.y0>=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y0)};for(const c of i.boxes)c.y0>0&&l(c);for(const c of s)l(c);return a}function Ov(n=Et.spawn.x,e=Et.spawn.z){return{x:n,z:e,y:0,vy:0,ground:!0,crouch:!1,crawl:!1,h:Et.PH.stand,eye:Et.PH.eye,landed:0,yaw:Et.spawn.yaw,pitch:Et.spawn.pitch,input:{forward:0,strafe:0,jump:!1,crouch:!1},speed:Et.speed}}function Bv(n,e,t,i=[],s=[]){const r=Math.max(-1,Math.min(1,n.input.forward)),a=Math.max(-1,Math.min(1,n.input.strafe)),l=Math.sin(n.yaw),c=Math.cos(n.yaw);n.crawl&&!n.input.crawl&&Po(n.x,n.z,n.y+Et.PH.crawl-.05,e,i,Et.playerR+.06)>=n.y+Et.PH.crouch&&(n.crawl=!1),n.input.crawl&&n.ground&&!n.noCrawl&&(n.crawl=!0),n.input.crouch||n.crawl?n.crouch=!0:n.crouch&&Po(n.x,n.z,n.y+Et.PH.crouch-.05,e,i)>=n.y+Et.PH.stand&&(n.crouch=!1),n.h=n.crawl?Et.PH.crawl:n.crouch?Et.PH.crouch:Et.PH.stand,n.eye+=((n.crawl?Et.PH.eyeCrawl:n.crouch?Et.PH.eyeCrouch:Et.PH.eye)-n.eye)*Math.min(1,t*12);const o=n.crawl?Math.min(n.speed,Et.PH.crawlSpeed):n.speed*(n.crouch?Et.PH.crouchSpeed:1),f=n.ground||Et.PH.legacyPush?Et.PH.step:Et.PH.ledge,h=n.y+f;let d=n.y+n.h;const p=w=>w.y1>h&&w.y0<d,u=Math.max(1,Math.ceil(o*t/.15)),_=n.y;for(let w=0;w<u;w++){const E=n.x,M=n.z;if(n.x+=(-l*r+c*a)*o*t/u,n.z+=(-c*r-l*a)*o*t/u,la(n,E,M,[e.boxes,i],e.circles,Et.playerR,p),n.crouch&&!n.crawl&&n.ground&&!n.noCrawl&&(r||a)){const A=o*t/u;if(Math.hypot(n.x-E,n.z-M)<A*.6){const I=n.x,B=n.z;d=n.y+Et.PH.crawl,n.x=E+(-l*r+c*a)*A,n.z=M+(-c*r-l*a)*A,la(n,E,M,[e.boxes,i],e.circles,Et.playerR,p),Math.hypot(n.x-E,n.z-M)>A*.9?(n.crawl=!0,n.h=Et.PH.crawl):(d=n.y+n.h,n.x=I,n.z=B)}}}{const w=Et.boundsAt(n.x);n.x=Math.max(w.x0+Et.playerR,Math.min(w.x1-Et.playerR,n.x)),n.z=Math.max(w.z0+Et.playerR,Math.min(w.z1-Et.playerR,n.z))}const g=n.g||Et.PH.g,m=n.jumpH||Et.PH.jumpH;n.landed=0,n.input.jump&&n.ground&&Po(n.x,n.z,n.y+n.h-.05,e,i)>n.y+n.h+.15&&(n.vy=Math.sqrt(2*g*m),n.ground=!1,n.jumped=!0),n.input.jump=!1,n.vy-=g*t;let S=n.y+n.vy*t;const C=hd(n.x,n.z,n.y+(Et.PH.legacyPush&&!n.ground?.02:f),e,i.concat(s));S<=C?(!n.ground&&n.vy<-1.5&&(n.landed=Math.min(1,-n.vy/6)),S=C,n.vy=0,n.ground=!0):S>C+.02&&(n.ground=!1);const v=Math.min(Po(n.x,n.z,n.y+n.h-.05,e,i),Et.roomHeight(n.x,n.z,_));S+n.h>v&&(S=v-n.h,n.vy>0&&(n.vy=0)),n.y=Math.max(0,S)}function Hv(n,e,t,i=[]){n.vy-=Et.PH.gBody*t;let s=0;const r=Math.max(n.hx,n.hz),a=n.x,l=n.z;n.x+=n.vx*t,n.z+=n.vz*t;const c={x:n.x,z:n.z,y:n.y};Iu(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l);let o=null,f=!1;for(const _ of i){if(_.y1<=n.y-n.hy+.05||_.y0>=n.y+n.hy)continue;const g=Math.min(c.x+n.hx-_.x0,_.x1-(c.x-n.hx)),m=Math.min(c.z+n.hz-_.z0,_.z1-(c.z-n.hz));g>0&&m>0&&(o=_,f=g<m,g<m?c.x+=c.x<(_.x0+_.x1)/2?-g:g:c.z+=c.z<(_.z0+_.z1)/2?-m:m)}let h=0;if(o){const _=c.x,g=c.z;Iu(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l),Math.hypot(c.x-_,c.z-g)>.01&&(h=f?c.z<(o.z0+o.z1)/2?-1:1:c.x<(o.x0+o.x1)/2?-1:1)}Math.abs(c.x-n.x)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vx)/8)),n.vx*=-.25),Math.abs(c.z-n.z)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vz)/8)),n.vz*=-.25),h&&(s=0,f?n.vz=h*Et.PH.squeeze:n.vx=h*Et.PH.squeeze);{const _=Et.boundsAt(c.x);n.x=Math.max(_.x0+r,Math.min(_.x1-r,c.x)),n.z=Math.max(_.z0+r,Math.min(_.z1-r,c.z))}const d=n.y-n.hy,p=n.y+n.vy*t,u=hd(n.x,n.z,d+.03,e,i,r*.7);if(p-n.hy<=u){n.vy<-1.2&&(s=Math.max(s,Math.min(1,-n.vy/7))),n.y=u+n.hy,n.vy=n.vy<-2.5?-n.vy*.2:0;const _=Math.pow(.004,t);n.vx*=_,n.vz*=_,Math.abs(n.vx)+Math.abs(n.vz)<.05&&n.vy===0&&(n.vx=n.vz=0,n.rest=!0)}else n.y=p;return s}const Gv=new jf(-1,1,1,-1,0,1);class Vv extends fn{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}}const Wv=new Vv;class Xv{constructor(e){this._mesh=new Pt(Wv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const qv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$v=`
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
  }`,Yv=`
  uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
  vec3 tap(vec2 o) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb, vec3(0.0)), vec3(48.0)); }
  void main() {
    vec3 c = (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(0.95, 1.7, l), 1.0);
  }`,Kv=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`;function Jv(n,e,t,i){const s={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new ue(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0}},r=S=>new Xv(new ms({...S,vertexShader:qv,depthTest:!1,depthWrite:!1})),a=r({uniforms:s,fragmentShader:$v}),l={tDiffuse:{value:null},uTexel:{value:new dt}},c={tDiffuse:{value:null},uDir:{value:new dt}},o=r({uniforms:l,fragmentShader:Yv}),f=r({uniforms:c,fragmentShader:Kv}),h=new dt;let d=null,p=null,u=[];const _=new St(0);function g(){d&&d.dispose();for(const v of u)v.a.dispose(),v.b.dispose();u=[],n.getDrawingBufferSize(h);const S=p.hdr&&!p.ldr?bi:Vn;d=new Xn(h.x,h.y,{type:S,samples:p.msaa});const C=p.bloomFrom||2;if(l.uTexel.value.set(C>1?1/h.x:0,C>1?1/h.y:0),p.bloom)for(let v=0;v<3;v++){const w=Math.max(8,h.x>>v+C),E=Math.max(8,h.y>>v+C),M={type:S,depthBuffer:!1};u.push({a:new Xn(w,E,M),b:new Xn(w,E,M),w,h:E})}}function m(S,C){c.tDiffuse.value=S.texture,c.uDir.value.set(1/C.w,0),n.setRenderTarget(C.b),f.render(n),c.tDiffuse.value=C.b.texture,c.uDir.value.set(0,1/C.h),n.setRenderTarget(C.a),f.render(n)}return{uniforms:s,configure(S){p={...S},g()},resize(){p&&g()},render(){n.setRenderTarget(d),n.setClearColor(_,1),n.clear(),p.prepass,n.render(e,t),s.tDiffuse.value=d.texture,u.length?(l.tDiffuse.value=d.texture,n.setRenderTarget(u[0].a),o.render(n),m(u[0].a,u[0]),m(u[0].a,u[1]),m(u[1].a,u[2]),s.tB0.value=u[0].a.texture,s.tB1.value=u[1].a.texture,s.tB2.value=u[2].a.texture,s.uBloom.value=.75):(s.tB0.value=s.tB1.value=s.tB2.value=d.texture,s.uBloom.value=0),n.setRenderTarget(null),a.render(n)}}}const Zv={high:{msaa:2,bloom:!0,hdr:!0,spots:3,shadowSpots:3,shadowSize:1024,points:3,shadowsPerFrame:3,mirror:1,mirrorWorld:!0,prepass:!0,env:!0,uzor:2,sunSteps:24,particles:1,shafts:!0},medium:{msaa:0,bloom:!0,hdr:!0,spots:3,shadowSpots:2,shadowSize:512,points:3,shadowsPerFrame:1,mirror:.5,mirrorWorld:!0,prepass:!0,env:!0,uzor:1,sunSteps:12,particles:.5,shafts:!0},lite:{msaa:0,bloom:!1,hdr:!0,spots:3,shadowSpots:0,shadowSize:512,points:3,shadowsPerFrame:0,mirror:0,mirrorWorld:!0,prepass:!1,habMirror:.5,env:!0,uzor:0,sunSteps:0,particles:.25,shafts:!0}},jv={KeyE:"e",KeyF:"f",Space:"jump",KeyQ:"throw",KeyV:"kick"};function Qv(n){return{fwd:(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),strafe:(n("KeyD")?1:0)-(n("KeyA")?1:0),run:n("ShiftLeft")||n("ShiftRight"),wheel:(n("KeyD")?1:0)-(n("KeyA")?1:0),eHeld:n("KeyE"),crouch:n("KeyC")}}const e1={e:"interact",f:"mode",jump:"jump",throw:"throw",kick:"kick"},zu={interact:"e",mode:"f",jump:"jump",throw:"throw",kick:"kick"};function t1({coarse:n=!1,mut:e=[]}={}){const t=new Set,i=new Set(e),s={x:0,y:0,sprint:!1,lookX:0,lookY:0,cutter:!1,crouch:!1,crawl:!1,interactHold:!1,throwHold:!1,tool:""},r=new Set;let a=n?"touch":"kbm";const l=[];return{keys:t,touch:s,get device(){return a},setDevice(o){if(!(o!=="touch"&&o!=="kbm")&&!(i.has("nodevswitch")&&a!==o&&l.length)&&o!==a){a=o;for(const f of l)try{f(o)}catch{}}},onDevice(o){l.push(o)},keyDown(o){t.add(o);const f=jv[o];f&&r.add(e1[f])},keyUp(o){t.delete(o)},press(o){r.add(o)},drop(){r.clear(),s.lookX=s.lookY=0},stick(o,f,h=!1){s.x=o,s.y=f,s.sprint=!!h},look(o,f){s.lookX+=o,s.lookY+=f},hold(o,f){o in s&&o!=="tool"&&(s[o]=!!f)},want(o){(o==="cut"||o==="grip")&&(s.tool=o)},reset(){i.has("noreset")||(t.clear(),r.clear(),s.x=s.y=0,s.sprint=!1,s.lookX=s.lookY=0,s.cutter=!1,s.interactHold=!1,s.throwHold=!1,s.tool="")},frame(o,f){const h=p=>t.has(p),d=Qv(h);o.fwd=d.fwd,o.strafe=d.strafe,o.run=d.run,o.wheel=d.wheel,o.eHeld=d.eHeld,o.crouch=d.crouch,o.tool="",o.crawl=!1,o.touch=a==="touch",(s.x||s.y)&&(o.fwd=s.y,o.strafe=s.x,o.run=s.sprint,o.wheel=Math.abs(s.x)>.3?Math.sign(s.x):0),(s.lookX||s.lookY)&&(f(s.lookX,s.lookY),s.lookX=s.lookY=0),s.crouch&&(o.crouch=!0),s.crawl&&(o.crawl=!0,o.crouch=!0),s.interactHold&&(o.eHeld=!0),o.throwHeld=h("KeyQ")||!!o.rmb||s.throwHold,s.tool&&(o.tool=s.tool,s.tool=""),s.cutter?(o.fire=!0,o.tool="cut",o.touchFire=!0):o.touchFire&&(o.fire=!1,o.touchFire=!1);for(const p of r)p==="grab"?(o.tool="grip",o.press.add("fire")):zu[p]&&o.press.add(zu[p]);return r.clear(),o}}}function n1(n,e,t,i){const s=()=>{t.reset()};n.addEventListener("blur",()=>t.reset()),n.addEventListener("pagehide",s),e.addEventListener("visibilitychange",()=>{e.hidden&&s()})}const ku={dist:.9,drop:.26},Li={tap:.15,full:.65,kMax:1.3,v0:11.5,vMass:5,up:1.6};function i1(n){const e=Math.max(0,Math.min(1,(n-Li.tap)/(Li.full-Li.tap)));return 1+(Li.kMax-1)*e}const s1=(n,e=1)=>(Li.v0-Li.vMass*n)*e;function r1(n,e,t=1){const i=s1(e,t);return[n[0]*i,n[1]*i+Li.up,n[2]*i]}function o1({mut:n=[]}={}){const e=new Set(n),t={lastFire:!1,gripFire:!1,gripAt:-1,q:-1,charge:0};return{s:t,sense(i){return i.fireNew=i.fire&&!t.lastFire||i.press.has("fire"),t.lastFire=i.fire,i.fireNew},modes(i,s,r=!0){const a=[];let l=s;return i.press.has("f")&&r&&(l=l==="grip"?"cut":"grip",a.push(l)),i.tool&&r&&l!==i.tool&&!e.has("notouchtool")&&(l=i.tool,a.push(l)),a},grip(i,{able:s=!0,holding:r=!1,t:a=0}={}){const l=s&&i.fireNew,c=!i.fire&&t.gripFire;return t.gripFire=i.fire,l?r?(t.gripAt=-1,"drop"):"take":c&&r&&t.gripAt>=0&&(a-t.gripAt>=.3||e.has("holdgrip"))?"drop":""},took(i){t.gripAt=i,t.q=-1,t.charge=0},throw(i,{holding:s=!1,t:r=0}={}){if(!s)return t.q=-1,t.charge=0,0;if(i.press.has("throw")&&t.q<0&&(t.q=r),t.q<0)return t.charge=0,0;if(i.throwHeld&&!e.has("nocharge"))return t.charge=Math.max(0,Math.min(1,(r-t.q-Li.tap)/(Li.full-Li.tap))),0;const a=e.has("nocharge")?1:i1(r-t.q);return t.q=-1,t.charge=0,a},cutting:(i,s)=>s==="cut"&&!!i.fire,use:i=>!!i.eHeld}}const Qa={body:.42,eye:.3,speed:1.15},eo={hab_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[3,16],y:[2.5,4],z:[3,16]}},shaft_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[2,4],y:[6,12],z:[2,4]}},hold_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[6,12],y:[5,8],z:[4,10]}}},a1=Object.keys(eo),ca=["W","E","S","N"],Ts={W:"+x",E:"-x",S:"+z",N:"-z"},Yo=n=>n==="W"||n==="E"?"z":"x",Zt=(n,e,t,i,s,r,a,l,c)=>({id:n,kind:e,x0:Math.min(t,i),x1:Math.max(t,i),y0:Math.min(s,r),y1:Math.max(s,r),z0:Math.min(a,l),z1:Math.max(a,l),...c});function l1(n,e,t=[]){const i=eo[n],[s,r,a]=e,l=i.wallT,c=[Zt("floor","floor",-l,s+l,-i.floorT,0,-l,a+l),Zt("ceil","ceil",-l,s+l,r,r+i.ceilT,-l,a+l)];for(const o of ca){const f=Yo(o),h=f==="z"?a:s,d=t.filter(S=>S.side===o).sort((S,C)=>S.a0-C.a0),p=(S,C,v,w,E)=>{v-C<1e-4||E-w<1e-4||(o==="W"&&c.push(Zt(S,"wall",-l,0,w,E,C,v,{side:o})),o==="E"&&c.push(Zt(S,"wall",s,s+l,w,E,C,v,{side:o})),o==="S"&&c.push(Zt(S,"wall",C,v,w,E,-l,0,{side:o})),o==="N"&&c.push(Zt(S,"wall",C,v,w,E,a,a+l,{side:o})))},u=f==="x"?-l:0,_=f==="x"?h+l:h;let g=u,m=0;for(const S of d)p(`wall${o}${m++}`,g,S.a0,0,r),p(`wall${o}${m++}`,S.a0,S.a1,0,S.y0),p(`wall${o}${m++}`,S.a0,S.a1,S.y1,r),g=S.a1;p(`wall${o}${m++}`,g,_,0,r)}return c}function c1(n,e,t){const i=eo[n],[s,,r]=e,a=i.wallT,l=i.stub.depth,c=t.y1+.3,o=t.y0||0,f=[],h=_=>`stub_${t.id}_${_}`,d=t.side==="W"||t.side==="S"?-a:t.side==="E"?s+a:r+a,p=t.side==="W"||t.side==="S"?-1:1,u=(_,g,m,S,C,v,w)=>{const[E,M]=[d+p*S,d+p*C];t.side==="W"||t.side==="E"?f.push(Zt(h(_),"stub",E,M,v,w,g,m)):f.push(Zt(h(_),"stub",g,m,v,w,E,M))};return u("floor",t.a0-.2,t.a1+.2,0,l+.2,o-.2,o),u("ceil",t.a0-.2,t.a1+.2,0,l+.2,c,c+.2),u("l",t.a0-.2,t.a0,0,l,o,c),u("r",t.a1,t.a1+.2,0,l,o,c),u("end",t.a0-.2,t.a1+.2,l,l+.2,o,c),f}const el={cutRate:1,blastK:3.2},zn=(n,e)=>({type:"integer",minimum:n,maximum:e}),ui=(n,e)=>({type:"number",minimum:n,maximum:e}),Nu={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},tl={type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},Hn=(n,e)=>e===90||e===270?[n[1],n[0]]:n;function Pr(n,e,t,i,s,r,a){const[l,,c]=n.size;return e==="W"?{x0:0,x1:a,z0:t,z1:i,y0:s,y1:r}:e==="E"?{x0:l-a,x1:l,z0:t,z1:i,y0:s,y1:r}:e==="S"?{x0:t,x1:i,z0:0,z1:a,y0:s,y1:r}:{x0:t,x1:i,z0:c-a,z1:c,y0:s,y1:r}}function Lr(n,e,t,i){const[s,,r]=n.size;return e==="W"?[i,t]:e==="E"?[s-i,t]:e==="S"?[t,i]:[t,r-i]}const tn=(n,e)=>(n+e)/2,Mc={crate:{mount:"floor",cells:n=>n.size==="large"?[2,2]:[1,1],key:!1,params:{color:{type:"string",enum:["orange","teal","white"]},size:{type:"string",enum:["small","large"]}},compile(n,e){const t=n.size==="large",i=t?2:1,s=(n.at[0]+i/2)*e.G,r=(n.at[1]+i/2)*e.G,a=t?.42:.22;return{parts:[{id:n.id,prefab:n.id,kind:t?"crateL":"crate",shape:"box",h:[a,a,a],p:[s,a,r],yaw:0,mass:t?30:8,free:!0,mat:n.color||"orange"}]}}},shelf:{mount:"floor",cells:n=>Hn([n.width||3,1],n.rot||0),key:!1,params:{width:zn(2,4),levels:zn(2,4),load:zn(0,6),color:{type:"string",enum:["steel","steelDark","orange"]}},compile(n,e){const[t,i]=Hn([n.width||3,1],n.rot||0),s=e.G,r=n.levels||3,a=.55,l=.12+r*a,c=n.at[0]*s+.03,o=(n.at[0]+t)*s-.03,f=n.at[1]*s+.03,h=(n.at[1]+i)*s-.03,d=.04,p=[],u=[],_=[];for(const[v,w]of[[c,f],[o-d,f],[c,h-d],[o-d,h-d]])p.push(Zt(`${n.id}.post${p.length}`,"shelf",v,v+d,0,l,w,w+d,{prefab:n.id,mat:n.color||"steel"}));const g=[];for(let v=0;v<r;v++){const w=.1+v*a,E=`${n.id}.plank${v}`;g.push(w+.03),u.push({id:E,prefab:n.id,kind:"plank",shape:"box",h:[(o-c)/2,.015,(h-f)/2],p:[(c+o)/2,w+.015,(f+h)/2],yaw:0,mass:4*Math.max(t,i)/2,free:!1,mat:"steelDark"}),[[c,f],[o,f],[c,h],[o,h]].forEach(([M,A],z)=>_.push({id:`${E}.w${z}`,prefab:n.id,a:E,b:"world",at:[M,w+.015,A],strength:.8,kind:"weld"}))}const m=t>=i?"x":"z",S=Math.max(t,i),C=.16;for(let v=0;v<Math.min(n.load||0,S*r);v++){const w=Math.floor(v/S),E=v%S,M=(E+.5)*s+(m==="x"?n.at[0]*s:n.at[1]*s),A=m==="x"?(f+h)/2:(c+o)/2;u.push({id:`${n.id}.box${v}`,prefab:n.id,kind:"crate",shape:"box",h:[C,C,C],p:m==="x"?[M,g[w]+C,A]:[A,g[w]+C,M],yaw:0,mass:5,free:!0,mat:["orange","teal","white"][v%3]})}return{statics:p,parts:u,joints:_}}},sheet:{mount:"wall",cells:n=>n.size||[2,2],key:!1,params:{size:{type:"array",prefixItems:[zn(1,4),zn(1,3)],minItems:2,maxItems:2},mat:{type:"string",enum:["steel","steelDark","white","teal"]},strength:ui(.5,3)},compile(n,e){const[t,i]=n.size||[2,2],s=e.G,r=n.at[0]*s+.02,a=(n.at[0]+t)*s-.02,l=n.at[1]*s+.02,c=(n.at[1]+i)*s-.02,o=.012,f=.02+o,[h,,d]=e.size,p=tn(r,a),u=tn(l,c),_=Yo(n.wall),g=n.strength??.8,m={W:[f,p],E:[h-f,p],S:[p,f],N:[p,d-f]}[n.wall],S=(w,E)=>({W:[f,E,w],E:[h-f,E,w],S:[w,E,f],N:[w,E,d-f]})[n.wall],C=[{id:n.id,prefab:n.id,kind:"sheet",shape:"box",h:_==="z"?[o,(c-l)/2,(a-r)/2]:[(a-r)/2,(c-l)/2,o],p:[m[0],u,m[1]],yaw:0,mass:Math.max(2,(a-r)*(c-l)*9),free:!1,mat:n.mat||"steel"}],v=[[r+.05,l+.05],[a-.05,l+.05],[r+.05,c-.05],[a-.05,c-.05]].map(([w,E],M)=>({id:`${n.id}.r${M}`,prefab:n.id,a:n.id,b:"world",at:S(w,E),strength:g,kind:"rivet"}));return{parts:C,joints:v}}},offcuts:{mount:"floor",cells:n=>Hn([2,1],n.rot||0),key:!0,params:{rods:zn(0,12),sheets:zn(0,4)},compile(n,e){const[t,i]=Hn([2,1],n.rot||0),s=e.G,r=t>i,a=(n.at[0]+t/2)*s,l=(n.at[1]+i/2)*s,c=[],o=3;for(let h=0;h<(n.rods??6);h++){const d=Math.floor(h/o),p=(h%o-(o-1)/2)*.12,u=.031+d*.062;c.push({id:`${n.id}.rod${h}`,prefab:n.id,kind:"rod",shape:"box",h:r?[.32,.03,.03]:[.03,.03,.32],p:r?[a,u,l+p]:[a+p,u,l],yaw:0,mass:2,free:!0,mat:"steelDark"})}const f=Math.ceil((n.rods??6)/o)*.062+.002;for(let h=0;h<(n.sheets||0);h++){const p=f+.012+h*.025;c.push({id:`${n.id}.sheet${h}`,prefab:n.id,kind:"sheet",shape:"box",h:r?[.36,.012,.2]:[.2,.012,.36],p:[a,p,l],yaw:0,mass:3,free:!0,mat:h%2?"white":"steel"})}return{parts:c,keys:[{id:n.id,at:[a,.1,l]}]}}},pallet:{mount:"floor",cells:()=>[2,2],key:!1,params:{load:zn(0,4)},compile(n,e){const t=e.G,i=(n.at[0]+1)*t,s=(n.at[1]+1)*t,r=.07,a=[{id:n.id,prefab:n.id,kind:"pallet",shape:"box",h:[.47,r,.47],p:[i,r,s],yaw:0,mass:18,free:!0,mat:"wood"}];return[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,n.load||0).forEach(([l,c],o)=>a.push({id:`${n.id}.box${o}`,prefab:n.id,kind:"crate",shape:"box",h:[.2,.2,.2],p:[i+l*.23,2*r+.2,s+c*.23],yaw:0,mass:6,free:!0,mat:["teal","white","orange","teal"][o]})),{parts:a}}},pipe:{mount:"wall",cells:n=>[n.len||4,1],key:!1,params:{len:zn(2,32),r:{type:"number",enum:[.04,.06,.1]},mat:{type:"string",enum:["steel","copper","steelDark"]}},compile(n,e){const t=e.G,i=n.r||.06,s=n.at[0]*t,r=(n.at[0]+(n.len||4))*t,a=(n.at[1]+.5)*t,l=i+.05,c=Pr(e,n.wall,s,r,a-i,a+i,l+i);return{statics:[Zt(n.id,"pipe",c.x0,c.x1,c.y0,c.y1,c.z0,c.z1,{prefab:n.id,r:i,off:l,mat:n.mat||"steel",side:n.wall,a0:s,a1:r,y:a})]}}},vent:{mount:"wall",cells:()=>[1,1],key:!0,params:{},compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,[r,,a]=e.size,l=Lr(e,n.wall,i,.8),c={W:[0,s,i],E:[r,s,i],S:[i,s,0],N:[i,s,a]}[n.wall];return{panels:[{id:n.id,room:"",face:Ts[n.wall],x:c[0],y:c[1],z:c[2],depth:e.kit.niche.wall,panel:"vent"}],keys:[{id:n.id,at:[l[0],s,l[1]],face:Ts[n.wall]}]}}},gas_tank:{mount:"floor",cells:()=>[1,1],key:!0,params:{content:{type:"string",enum:["O2","N2","H2"]},charge:ui(.5,2),fuse:ui(.5,3)},required:["content"],compile(n,e){const t=(n.at[0]+.5)*e.G,i=(n.at[1]+.5)*e.G;return{parts:[{id:n.id,prefab:n.id,kind:"tank",shape:"cyl",h:[.12,.32,.12],p:[t,.32,i],yaw:0,mass:12,free:!0,mat:n.content,tank:{charge:n.charge??1,fuse:n.fuse??1.2,radius:4.5}}],keys:[{id:n.id,at:[t,.5,i]}]}}},table_cuttable:{mount:"floor",cells:n=>n.size||[3,2],key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:4},minItems:2,maxItems:2},strength:ui(.5,3),top:{type:"string",enum:["white","steel"]}},compile(n,e){const[t,i]=Hn(n.size||[3,2],n.rot||0),s=e.G,r=n.at[0]*s+.05,a=(n.at[0]+t)*s-.05,l=n.at[1]*s+.05,c=(n.at[1]+i)*s-.05,o=.76,f=.05,h=tn(r,a),d=tn(l,c),p=o-f,u=n.strength??1.2,_=[{id:n.id+".top",prefab:n.id,kind:"top",shape:"box",h:[(a-r)/2,f/2,(c-l)/2],p:[h,o-f/2,d],yaw:0,mass:14,free:!1,mat:n.top||"white"}],g=[];return[[r+.08,l+.08],[a-.08,l+.08],[r+.08,c-.08],[a-.08,c-.08]].forEach(([m,S],C)=>{const v=`${n.id}.leg${C}`;_.push({id:v,prefab:n.id,kind:"leg",shape:"box",h:[.03,p/2,.03],p:[m,p/2,S],yaw:0,mass:2,free:!1,mat:"steelDark"}),g.push({id:`${n.id}.cut${C}`,prefab:n.id,a:n.id+".top",b:v,at:[m,p,S],strength:u,kind:"weld"})}),{parts:_,joints:g,keys:[{id:n.id,at:[h,o,d]}]}}},cabinet:{mount:"floor",cells:()=>[2,1],key:!0,params:{color:{type:"string",enum:["white","teal","steel"]},strength:ui(.5,3)},compile(n,e){const t=n.rot||0,[i,s]=Hn([2,1],t),r=e.G,a=1.9,l=n.strength??1.5,c=n.at[0]*r+.02,o=(n.at[0]+i)*r-.02,f=n.at[1]*r+.02,h=(n.at[1]+s)*r-.02,d={0:"+z",90:"+x",180:"-z",270:"-x"}[t],p=d[1]==="z"?"x":"z",u=d[0]==="+"?1:-1,_=.03,g=.003,m=.025,S=.05,C=.03,v=p==="x"?c:f,w=p==="x"?o:h,E=tn(v,w),M=d==="+z"?h:d==="-z"?f:d==="+x"?o:c,A=d==="+z"?f:d==="-z"?h:d==="+x"?c:o,z=M-u*(_+g),I=[],B=n.color==="teal"?"teal":n.color==="steel"?"steel":"white",D=(ye,ge,Ne,fe,Ue,Oe,We,Xe)=>I.push(p==="x"?Zt(ye,"cabinet",ge,Ne,fe,Ue,Oe,We,{prefab:n.id,mat:Xe}):Zt(ye,"cabinet",Oe,We,fe,Ue,ge,Ne,{prefab:n.id,mat:Xe})),Y=[],O=[],K=.002,ne=(ye,ge,Ne,fe,Ue,Oe,We,Xe,Ze,ht)=>{const[$e,pt]=[Math.min(We,Xe),Math.max(We,Xe)],it=(It,Dt,Mt)=>p==="x"?[It,Dt,Mt]:[Mt,Dt,It],ot=it((fe-Ne)/2-K,(Oe-Ue)/2-K,(pt-$e)/2-K),vt=it(tn(Ne,fe),tn(Ue,Oe),tn($e,pt));Y.push({id:ye,prefab:n.id,kind:ge,shape:"box",h:ot,p:vt,yaw:0,mass:Math.max(1.5,+(8*ot[0]*ot[1]*ot[2]*600).toFixed(1)),free:!1,mat:Ze}),ht.forEach(([It,Dt,Mt],Jt)=>O.push({id:`${ye}.d${Jt}`,prefab:n.id,a:ye,b:"world",at:it(It,Dt,Mt),strength:l*.5,kind:"dowel"}))},te=A+u*m,Pe=(ye,ge)=>ye.flatMap(Ne=>ge.map(fe=>[Ne,fe])),le=.05;ne(`${n.id}.back`,"side",v,w,0,a,A,te,"steelDark",Pe([v+le,w-le],[le,a-le]).map(([ye,ge])=>[ye,ge,te])),ne(`${n.id}.l`,"side",v,v+m,0,a,te,z,B,Pe([le,a-le],[te+u*le,z-u*le]).map(([ye,ge])=>[v,ye,ge])),ne(`${n.id}.r`,"side",w-m,w,0,a,te,z,B,Pe([le,a-le],[te+u*le,z-u*le]).map(([ye,ge])=>[w,ye,ge])),ne(`${n.id}.bottom`,"side",v+m,w-m,0,.08,te,z,B,Pe([v+m+le,w-m-le],[te+u*le,z-u*le]).map(([ye,ge])=>[ye,.08,ge])),ne(`${n.id}.top`,"side",v+m,w-m,a-m,a,te,z,B,Pe([v+m+le,w-m-le],[te+u*le,z-u*le]).map(([ye,ge])=>[ye,a,ge]));for(const[ye,ge]of[.65,1.25].entries())ne(`${n.id}.shelf${ye}`,"plank",v+m,w-m,ge,ge+.024,te+u*C,z-u*C,"wood",Pe([v+m+.04,w-m-.04],[te+u*(C+.03),z-u*(C+.03)]).map(([Ne,fe])=>[Ne,ge+.024,fe]));D(`${n.id}.bl`,v+m,v+S,.08,a-m,te,te+u*C,"steel"),D(`${n.id}.br`,w-S,w-m,.08,a-m,te,te+u*C,"steel"),D(`${n.id}.bt`,v+S,w-S,a-S,a-m,te,te+u*C,"steel"),D(`${n.id}.fl`,v+m,v+S,.08,a-m,z-u*C,z,"steel"),D(`${n.id}.fr`,w-S,w-m,.08,a-m,z-u*C,z,"steel"),D(`${n.id}.ft`,v+S,w-S,a-S,a-m,z-u*C,z,"steel"),[[v,E,0],[E,w,1]].forEach(([ye,ge,Ne])=>{const fe=(ge-ye)/2-.004,Ue=tn(ye,ge),Oe=Ne===0?ye+.004:ge-.004,We=a/2-.03,Xe=z+u*(g+_/2),Ze=z+u*(g+_),ht=p==="x"?[Ue,a/2,Xe]:[Xe,a/2,Ue],$e=p==="x"?[Oe,a/2,Ze]:[Ze,a/2,Oe],pt=`${n.id}.leaf${Ne}`;Y.push({id:pt,prefab:n.id,kind:"leaf",shape:"box",h:p==="x"?[fe,We,_/2]:[_/2,We,fe],p:ht,yaw:0,mass:3,free:!1,mat:n.color||"white",hinge:{at:$e,side:Ne,along:p,sg:u,ys:[-We+.22,0,We-.22]}});for(const[it,ot]of[-We+.22,0,We-.22].entries())O.push({id:`${n.id}.hinge${Ne}.${it}`,prefab:n.id,a:pt,b:"world",at:[$e[0],$e[1]+ot,$e[2]],strength:l*.5,kind:"hinge"})});const be=d[1]==="z"?[tn(c,o),z+u*.8]:[z+u*.8,tn(f,h)];return{statics:I,parts:Y,joints:O,keys:[{id:n.id,at:[be[0],1,be[1]],face:d}],opens:[{id:n.id,leaves:Y.filter(ye=>ye.hinge).map(ye=>ye.id),face:d}]}}},trap_hatch:{mount:"floor",cells:()=>[2,2],key:!0,params:{number:zn(100,999)},required:["number"],compile(n,e){const t=e.G,i=n.at[0]*t,s=n.at[1]*t,r=i+2*t,a=s+2*t;return{hatches:[{id:n.id,number:n.number,x0:i+.05,x1:r-.05,z0:s+.05,z1:a-.05}],keys:[{id:n.id,at:[tn(i,r),.05,tn(s,a)]}]}}},breaker:{mount:"wall",cells:()=>[1,2],key:!0,net:"source",params:{on:{type:"boolean"}},compile(n,e){const t=e.G,i=n.at[0]*t+.05,s=(n.at[0]+1)*t-.05,r=n.at[1]*t,a=r+2*t-.1,l=Pr(e,n.wall,i,s,r,a,.14),c=Lr(e,n.wall,tn(i,s),.9);return{statics:[Zt(n.id,"breaker",l.x0,l.x1,l.y0,l.y1,l.z0,l.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"breaker",on:n.on!==!1}},keys:[{id:n.id,at:[c[0],tn(r,a),c[1]],face:Ts[n.wall]}]}}},screen:{mount:"wall",cells:n=>n.size||[2,1],key:!0,net:"consumer",text:["text"],params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:4},minItems:2,maxItems:2},text:Nu},required:["text"],compile(n,e){const[t,i]=n.size||[2,1],s=e.G,r=n.at[0]*s+.03,a=(n.at[0]+t)*s-.03,l=n.at[1]*s+.03,c=(n.at[1]+i)*s-.03,o=Pr(e,n.wall,r,a,l,c,.05),f=Lr(e,n.wall,tn(r,a),1.1);return{statics:[Zt(n.id,"screen",o.x0,o.x1,o.y0,o.y1,o.z0,o.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"screen"}},texts:[{id:n.id,key:n.text,kind:"screen",w:a-r,h:c-l}],keys:[{id:n.id,at:[f[0],tn(l,c),f[1]],face:Ts[n.wall]}]}}},note:{mount:"wall",cells:()=>[1,1],key:!0,text:["text"],params:{text:Nu},required:["text"],compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,r=Pr(e,n.wall,i-.105,i+.105,s-.15,s+.15,.01),a=Lr(e,n.wall,i,.8);return{statics:[Zt(n.id,"note",r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,{prefab:n.id,thin:!0})],texts:[{id:n.id,key:n.text,kind:"note"}],keys:[{id:n.id,at:[a[0],s,a[1]],face:Ts[n.wall]}]}}},window:{mount:"wall",cells:n=>n.size||[3,2],key:!0,hole:!0,params:{size:{type:"array",prefixItems:[zn(2,6),zn(2,4)],minItems:2,maxItems:2},strength:ui(.5,4)},compile(n,e){const[t,i]=n.size||[3,2],s=e.G,r=n.at[0]*s,a=(n.at[0]+t)*s,l=n.at[1]*s,c=(n.at[1]+i)*s,o=e.kit.wallT,f=Pr(e,n.wall,r,a,l,c,0),h=Lr(e,n.wall,tn(r,a),1),d={W:[-o/2,null],E:[e.size[0]+o/2,null],S:[null,-o/2],N:[null,e.size[2]+o/2]}[n.wall],p=d[0]!==null?Zt(n.id,"glass",d[0]-.02,d[0]+.02,l,c,r,a,{prefab:n.id}):Zt(n.id,"glass",r,a,l,c,d[1]-.02,d[1]+.02,{prefab:n.id});return{holes:[{side:n.wall,a0:r,a1:a,y0:l,y1:c,id:n.id}],statics:[p],windows:[{id:n.id,side:n.wall,a0:r,a1:a,y0:l,y1:c,strength:n.strength??2,at:[tn(f.x0,f.x1),tn(l,c),tn(f.z0,f.z1)]}],keys:[{id:n.id,at:[h[0],tn(l,c),h[1]],face:Ts[n.wall]}]}}},lamp:{mount:"ceil",cells:n=>Hn([1,2],n.rot||0),net:"consumer",params:{color:{type:"string",enum:["cool","warm"]},power:ui(.5,3)},compile(n,e){const[t,i]=Hn([1,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=e.size[1];return{nodes:{[n.id]:{kind:"lamp"}},lights:[{id:n.id,kind:"spot",pos:[r,l-.12,a],to:[r,0,a],color:n.color==="warm"?16765600:14083839,power:14*(n.power??1.2)*Math.max(1,(l/3)**1.5),dist:Math.max(9,l+4),angle:l>5?.6:1.05,penumbra:.7}],fixtures:[{id:n.id,x:r,z:a,w:t*s-.16,l:i*s-.16,y:l}]}}},lift:{mount:"floor",cells:n=>Hn(n.size||[3,3],n.rot||0),net:"consumer",key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:6},minItems:2,maxItems:2},top:ui(1,6),speed:ui(.2,1),button:tl},required:["top","button"],compile(n,e){const[t,i]=Hn(n.size||[3,3],n.rot||0),s=e.G,r=n.at[0]*s+.04,a=(n.at[0]+t)*s-.04,l=n.at[1]*s+.04,c=(n.at[1]+i)*s-.04,o=tn(r,a),f=tn(l,c),h=.06,d=(n.button[0]+.5)*s,p=(n.button[1]+.5)*s;return{nodes:{[n.id]:{kind:"lift"}},parts:[{id:n.id,prefab:n.id,kind:"lift",shape:"box",h:[(a-r)/2,h/2,(c-l)/2],p:[o,h/2,f],yaw:0,mass:300,free:!1,mat:"yellow",lift:{y0:h/2,y1:n.top+h/2,speed:n.speed??.45}}],statics:[Zt(n.id+".btn","button",d-.07,d+.07,0,1.15,p-.07,p+.07,{prefab:n.id,lift:n.id})],keys:[{id:n.id,at:[o,.4,f]},{id:n.id+".btn",at:[d,1.05,p]}]}}},duct:{mount:"wall",cells:n=>[Math.ceil((1+Math.ceil(n.top/.25)*.42+1)/.5),Math.ceil((n.top+.75)/.5)],key:!0,params:{top:ui(1,5)},required:["top"],compile(n,e){const t=e.G,[i,,s]=e.size,r=e.kit.wallT,a=.8,l=.7,c=.25,o=.42,f=.9,h=Math.ceil(n.top/c),d=n.top/h,p=n.at[0]*t,u=p+.05,_=u+f+.1,g=_+h*o,m=g+f+.1,S=Yo(n.wall),C={W:0,E:i,S:0,N:s}[n.wall],v=n.wall==="W"||n.wall==="S"?-1:1,w=Y=>C+v*Y,E=(Y,O,K,ne,te,Pe,le,be,ye)=>{const ge=[w(le),w(be)].sort((Ne,fe)=>Ne-fe);return S==="z"?Zt(`${n.id}.${Y}`,O,ge[0],ge[1],te,Pe,K,ne,{prefab:n.id,...ye}):Zt(`${n.id}.${Y}`,O,K,ne,te,Pe,ge[0],ge[1],{prefab:n.id,...ye})},M=[],A=[],z=[],I=[[u-.05,_,0],...[...Array(h).keys()].map(Y=>[_+Y*o,_+(Y+1)*o,(Y+1)*d]),[g,m+.05,n.top]];I.forEach(([Y,O,K],ne)=>{M.push(E("f"+ne,"ductwall",Y,O,K-.06,K,r,r+a,{draw:"steelDark"})),M.push(E("c"+ne,"ductwall",Y,O,K+l,K+l+.06,r,r+a,{draw:"steelDark"}))}),M.push(E("e0","ductwall",u-.11,u-.05,0,l+.06,r,r+a,{draw:"steelDark"}),E("e1","ductwall",m+.05,m+.11,n.top,n.top+l+.06,r,r+a,{draw:"steelDark"})),M.push(E("far0","outerwall",u+f,m+.11,0,n.top+l+.06,r+a,r+a+.06,{draw:"steel"}),E("far1","outerwall",u-.11,u+f,l,n.top+l+.06,r+a,r+a+.06,{draw:"steel"})),I.forEach(([Y,O,K],ne)=>{K>.06&&M.push(E("u"+ne,"outerwall",Y,O,0,K-.06,r,r+a+.06))});const B=(Y,O,K,ne,te,Pe,le,be,ye,ge,Ne)=>{const fe=(K+ne)/2,Ue=(te+Pe)/2,Oe=w(le),We=S==="z"?[be/2,(Pe-te)/2,(ne-K)/2]:[(ne-K)/2,(Pe-te)/2,be/2];A.push({id:`${n.id}.${Y}`,prefab:n.id,kind:O,shape:"box",h:We,p:S==="z"?[Oe,Ue,fe]:[fe,Ue,Oe],yaw:0,mass:Ne,free:!1,mat:ye}),ge&&[[K+.06,te+.06],[ne-.06,te+.06],[K+.06,Pe-.06],[ne-.06,Pe-.06]].forEach(([Xe,Ze],ht)=>z.push({id:`${n.id}.${Y}.r${ht}`,prefab:n.id,a:`${n.id}.${Y}`,b:"world",at:S==="z"?[Oe,Ze,Xe]:[Xe,Ze,Oe],strength:.8,kind:ge}))};B("cover","sheet",u,u+f,.02,l,.012,.024,"steel","rivet",6),B("pad","pad",u+.02,u+f-.02,.04,l-.02,r/2,.08,"pad","clip",1.2),B("inner","sheet",u,u+f,.02,l,r-.012,.024,"steelDark","rivet",6),B("outer","outersheet",u-.05,u+f,0,l,r+a+.03,.04,"steel","rivet",12),B("grille","grille",g+.05,g+f,n.top+.02,n.top+l,.012,.024,"steelDark","rivet",4);for(let Y=u+.5;Y<m;Y+=1){const O=I.reduce((K,ne)=>Y>=ne[0]&&Y<ne[1]?ne[2]:K,0);M.push(E("m"+Math.round(Y*10),"ductlamp",Y-.05,Y+.05,O+l-.03,O+l,r+a-.08,r+a-.02,{draw:"emerg"}))}const D=[E("void","void",u-.05,m+.05,0,n.top+l,0,r+a)].map(({id:Y,x0:O,x1:K,y0:ne,y1:te,z0:Pe,z1:le})=>({id:Y,x0:O,x1:K,y0:ne,y1:te,z0:Pe,z1:le}));return{statics:M,parts:A,joints:z,voids:D,holes:[{side:n.wall,a0:u,a1:u+f,y0:0,y1:l,id:n.id+".in"},{side:n.wall,a0:g+.05,a1:g+f,y0:n.top,y1:n.top+l,id:n.id+".out"}],keys:[{id:n.id,at:S==="z"?[w(-.3),.4,u+f/2]:[u+f/2,.4,w(-.3)]}]}}},gallery:{mount:"wall",cells:()=>[0,0],key:!0,params:{len:zn(2,32),depth:zn(2,6),gaps:{type:"array",maxItems:4,items:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2}},stub:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},down:ui(.5,2),intact:{type:"boolean"}},required:["len","depth"],compile(n,e){const t=e.G,[i,,s]=e.size,r=Yo(n.wall),a=n.at[0]*t,l=(n.at[0]+n.len)*t,c=n.at[1]*t,o=n.depth*t,f=.15,h={W:1,E:-1,S:1,N:-1}[n.wall],d={W:0,E:i,S:0,N:s}[n.wall],p=d+h*o,u=Math.min(d,p),_=Math.max(d,p),g=(w,E,M,A,z,I,B,D,Y)=>r==="z"?Zt(`${n.id}.${w}`,E,B,D,z,I,M,A,{prefab:n.id,...Y}):Zt(`${n.id}.${w}`,E,M,A,z,I,B,D,{prefab:n.id,...Y}),m=[g("deck","gallery",a,l,c-f,c,u,_,{draw:"floor"})];for(let w=a+.4;w<l;w+=2)m.push(g("post"+Math.round(w*10),"gallery",w-.06,w+.06,0,c-f,p-h*.12-.06,p-h*.12+.06,{draw:"steelDark"}));const S=(n.gaps||[]).map(([w,E])=>[w*t,E*t]).sort((w,E)=>w[0]-E[0]);let C=a;const v=(w,E)=>{E-w>.05&&m.push(g("rail"+Math.round(w*10),"rail",w,E,c,c+1,p-.03,p+.03,{draw:"steel"}))};for(const[w,E]of S)v(C,w),C=E;if(v(C,l),n.stub&&n.intact){const w=n.stub[0]*t,E=n.stub[1]*t,M=Math.ceil(c/.25);for(let A=1;A<M;A++){const z=c-A*c/M,I=p+h*.3*(A-1),B=p+h*.3*A;m.push(g("step"+A,"stairstub",w,E,0,z,Math.min(I,B),Math.max(I,B),{draw:"steelDark"}))}}if(n.stub){const w=n.stub[0]*t,E=n.stub[1]*t,M=n.down??1;for(let A=0;A<3;A++){const z=c-(A+1)*M/3,I=p+h*(.3*A),B=p+h*(.3*(A+1));m.push(g("stub"+A,"stairstub",w,E,z-.05,z,Math.min(I,B),Math.max(I,B),{draw:"steelDark"}))}}return{statics:m,keys:[{id:n.id,at:r==="z"?[(u+_)/2,c+.5,(a+l)/2]:[(a+l)/2,c+.5,(u+_)/2],high:c}]}}},coldbox:{mount:"floor",cells:n=>Hn(n.size||[2,4],n.rot||0),key:!1,params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:8},minItems:2,maxItems:2}},compile(n,e){const[t,i]=Hn(n.size||[2,4],n.rot||0),s=e.G;return{statics:[Zt(n.id,"coldbox",n.at[0]*s,(n.at[0]+t)*s,0,e.size[1],n.at[1]*s,(n.at[1]+i)*s,{prefab:n.id,draw:"white"})]}}},stair_debris:{mount:"floor",cells:n=>Hn([4,2],n.rot||0),key:!1,params:{count:zn(1,3)},compile(n,e){const[t,i]=Hn([4,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=t>=i,c=[];for(let o=0;o<(n.count??2);o++)c.push({id:`${n.id}.f${o}`,prefab:n.id,kind:"flight",shape:"box",h:l?[.85,.04,.3]:[.3,.04,.85],p:[r,.04+o*.081,a+(o-.5)*.08],yaw:0,mass:14,free:!0,mat:"steelDark"});return{parts:c}}},cable:{mount:"path",key:!1,net:"conductor",params:{path:{type:"array",items:tl,minItems:2,maxItems:32},under:{type:"string",enum:["floor"]},broken:tl},required:["path"],compile(n,e){const t=e.G,i=n.path.map(([r,a])=>[(r+.5)*t,-.16,(a+.5)*t]),s=n.broken?[(n.broken[0]+.5)*t,-.16,(n.broken[1]+.5)*t]:null;return{nodes:{[n.id]:{kind:"cable"}},cables:[{id:n.id,pts:i,broken:s}]}}}},u1=Object.keys(Mc),f1={floor_plate:["+y"],wall_plate:["+x","-x","+z","-z"],ceil_plate:["-y"]},d1=["slide","none","sealed","hermetic"],sn={w:.5,niche:.4,bolt:.035,boltCut:1,weld:2,seat:.25,seatOut:.7},h1=[{id:"pn_airlock_1",room:"airlock",face:"+y",x:-.05,y:0,z:3.35,depth:.35},{id:"pn_airlock_2",room:"airlock",face:"+y",x:-1.05,y:0,z:1.1,depth:.35},{id:"pn_airlock_3",room:"airlock",face:"+y",x:-1.05,y:0,z:5.6,depth:.35},{id:"pn_airlock_4",room:"airlock",face:"-y",x:.95,y:2.5,z:1.35,depth:.35},{id:"pn_airlock_5",room:"airlock",face:"-y",x:.95,y:2.5,z:5.35,depth:.35},{id:"pn_airlock_6",room:"airlock",face:"-y",x:-1.05,y:2.5,z:2.35,depth:.35},{id:"pn_corridor_1",room:"corridor",face:"+y",x:-.05,y:0,z:-20.05,depth:.35},{id:"pn_corridor_2",room:"corridor",face:"+y",x:-1.55,y:0,z:-.55,depth:.35},{id:"pn_corridor_3",room:"corridor",face:"+y",x:-1.55,y:0,z:-39.55,depth:.35},{id:"pn_corridor_4",room:"corridor",face:"-x",x:2,y:1.55,z:-10.05,depth:.32},{id:"pn_corridor_5",room:"corridor",face:"+x",x:-2,y:1.55,z:-29.8,depth:.32},{id:"pn_corridor_6",room:"corridor",face:"-x",x:2,y:1.55,z:-34.55,depth:.32},{id:"pn_corridor_7",room:"corridor",face:"+x",x:-2,y:1.55,z:-6.05,depth:.32},{id:"pn_corridor_8",room:"corridor",face:"-y",x:-1.55,y:3,z:-14.55,depth:.35},{id:"pn_hab_1",room:"hab",face:"+y",x:6.85,y:0,z:-10.4,depth:.35},{id:"pn_hab_2",room:"hab",face:"+y",x:3.1,y:0,z:-5.15,depth:.35},{id:"pn_hab_3",room:"hab",face:"+y",x:10.85,y:0,z:-5.65,depth:.35},{id:"pn_hab_4",room:"hab",face:"-x",x:11.4,y:1.55,z:-15.15,depth:.32},{id:"pn_hab_5",room:"hab",face:"+z",x:3.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_6",room:"hab",face:"-x",x:11.4,y:1.55,z:-10.4,depth:.32},{id:"pn_hab_7",room:"hab",face:"+z",x:7.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_8",room:"hab",face:"-y",x:2.85,y:2.8,z:-9.4,depth:.35},{id:"pn_comm_1",room:"comm",face:"+y",x:14,y:0,z:-8.15,depth:.35},{id:"pn_comm_2",room:"comm",face:"+y",x:15.75,y:0,z:-10.15,depth:.35},{id:"pn_comm_3",room:"comm",face:"+y",x:12.75,y:0,z:-6.15,depth:.35},{id:"pn_comm_4",room:"comm",face:"-x",x:16.4,y:1.55,z:-6.15,depth:.32},{id:"pn_comm_5",room:"comm",face:"+x",x:11.8,y:1.55,z:-10.15,depth:.32},{id:"pn_comm_6",room:"comm",face:"+x",x:11.8,y:1.55,z:-6.65,depth:.32},{id:"pn_comm_7",room:"comm",face:"-y",x:14,y:2.8,z:-10.15,depth:.35},{id:"pn_bay_1",room:"bay",face:"+y",x:7.85,y:0,z:-24.3,depth:.35},{id:"pn_bay_2",room:"bay",face:"+y",x:15.85,y:0,z:-17.55,depth:.35},{id:"pn_bay_3",room:"bay",face:"+y",x:15.85,y:0,z:-30.55,depth:.35},{id:"pn_bay_4",room:"bay",face:"-z",x:2.85,y:1.55,z:-17,depth:.32},{id:"pn_bay_5",room:"bay",face:"+z",x:2.85,y:1.55,z:-31,depth:.32},{id:"pn_bay_6",room:"bay",face:"+z",x:9.35,y:1.55,z:-31,depth:.32},{id:"pn_bay_7",room:"bay",face:"-z",x:9.35,y:1.55,z:-17,depth:.32},{id:"pn_store_1",room:"store",face:"+y",x:22.75,y:0,z:-24.05,depth:.35},{id:"pn_store_2",room:"store",face:"+y",x:28.25,y:0,z:-29.55,depth:.35},{id:"pn_store_3",room:"store",face:"+y",x:27.25,y:0,z:-18.55,depth:.35},{id:"pn_store_4",room:"store",face:"-x",x:28.8,y:1.55,z:-21.8,depth:.32},{id:"pn_store_5",room:"store",face:"-x",x:28.8,y:1.55,z:-26.55,depth:.32},{id:"pn_store_6",room:"store",face:"-x",x:28.8,y:1.55,z:-19.55,depth:.32},{id:"pn_store_7",room:"store",face:"-x",x:28.8,y:1.55,z:-17.55,depth:.32},{id:"pn_mind_1",room:"mind",face:"+y",x:23.15,y:0,z:-13.65,depth:.35},{id:"pn_mind_2",room:"mind",face:"+y",x:20.65,y:0,z:-15.65,depth:.35},{id:"pn_mind_3",room:"mind",face:"+y",x:25.15,y:0,z:-11.15,depth:.35},{id:"pn_mind_4",room:"mind",face:"-x",x:26.2,y:1.55,z:-16.15,depth:.32},{id:"pn_mind_5",room:"mind",face:"+x",x:20.2,y:1.55,z:-12.15,depth:.32},{id:"pn_mind_6",room:"mind",face:"-x",x:26.2,y:1.55,z:-12.65,depth:.32},{id:"pn_mind_7",room:"mind",face:"+x",x:20.2,y:1.55,z:-13.9,depth:.32},{id:"pn_mind_8",room:"mind",face:"-y",x:22.9,y:3.2,z:-11.4,depth:.35},{id:"pn_gallery_1",room:"gallery",face:"+y",x:31.9,y:0,z:-23.9,depth:.35},{id:"pn_gallery_2",room:"gallery",face:"+y",x:29.65,y:0,z:-27.15,depth:.35},{id:"pn_gallery_3",room:"gallery",face:"+y",x:34.15,y:0,z:-27.15,depth:.35},{id:"pn_gallery_4",room:"gallery",face:"-z",x:29.65,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_5",room:"gallery",face:"-z",x:34.15,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_6",room:"gallery",face:"+z",x:31.9,y:1.55,z:-27.6,depth:.32},{id:"pn_gallery_7",room:"gallery",face:"+x",x:29.2,y:1.55,z:-21.9,depth:.32},{id:"pn_gallery_8",room:"gallery",face:"-y",x:34.15,y:3.4,z:-24.65,depth:.35}],wc={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]};function pd(n,e,t,i){const s=wc[n.face],r=[n.x,n.y,n.z],a={};return["x","y","z"].forEach((l,c)=>{if(s[c]){const o=r[c]+s[c]*e,f=r[c]+s[c]*t;a[l+"0"]=Math.min(o,f),a[l+"1"]=Math.max(o,f)}else a[l+"0"]=r[c]-i,a[l+"1"]=r[c]+i}),a}const ga=n=>pd(n,-n.depth,0,sn.niche/2),Uu=n=>pd(n,0,.022,sn.w/2);function Yl(n,e){const t=wc[n.face],i=sn.w/2-.05,s=[[-1,-1],[1,-1],[1,1],[-1,1]][e],r=t[0]?[0,0,1]:t[2]?[1,0,0]:[1,0,0],a=t[1]?[0,0,1]:[0,1,0];return[n.x+r[0]*s[0]*i+a[0]*s[1]*i+t[0]*.02,n.y+r[1]*s[0]*i+a[1]*s[1]*i+t[1]*.02,n.z+r[2]*s[0]*i+a[2]*s[1]*i+t[2]*.02]}const xn={r:.3,stand:1.3,eye:1.2,step:.28};function p1(n,e){const t=n.grid,[i,s,r]=n.shell.size,[a,l,c]=e.cell,o=f=>(f+.5)*t;switch(e.face){case"+y":return[o(a),0,o(c)];case"-y":return[o(a),s,o(c)];case"+x":return[0,o(l),o(c)];case"-x":return[i,o(l),o(c)];case"+z":return[o(a),o(l),0];default:return[o(a),o(l),r]}}function m1(n){const e=n.grid,t=n.shell.size,i=n.shell.kit,s=eo[i],[r,a,l]=t,c={G:e,size:t,kit:s},o={id:n.id,G:e,size:t,kit:i,voids:[],statics:[],parts:[],joints:[],panels:[],portals:[],nodes:{},edges:[],lights:[],fixtures:[],windows:[],hatches:[],cables:[],texts:[],keys:[],opens:[],views:[],holes:[],doors:[],prefabOf:{}};for(const u of n.portals||[]){const _=u.at*e,g=(u.at+u.w)*e,m=(u.y||0)*e,S=m+u.h*e,C=u.wall==="W"||u.wall==="E"?"z":"x",v=(_+g)/2,w={W:[.7,v],E:[r-.7,v],S:[v,.7],N:[v,l-.7]}[u.wall],E={W:-Math.PI/2,E:Math.PI/2,S:Math.PI,N:0}[u.wall],M={id:u.id,side:u.wall,a0:_,a1:g,y0:m,y1:S,to:u.to,door:u.door,inside:w,yaw:E,along:C};if(o.portals.push(M),o.holes.push({side:u.wall,a0:_,a1:g,y0:m,y1:S,id:u.id}),o.statics.push(...c1(i,t,M)),u.door!=="none"){const A=s.wallT,z={W:-A/2,E:r+A/2,S:-A/2,N:l+A/2}[u.wall],I=C==="z"?Zt(u.id+".door","door",z-.04,z+.04,m,S,_,g,{prefab:u.id,door:u.id}):Zt(u.id+".door","door",_,g,m,S,z-.04,z+.04,{prefab:u.id,door:u.id});if(o.statics.push(I),o.doors.push({id:u.id,kind:u.door,box:I,along:C,wheel:!!u.wheel}),u.wheel){const B=g+.28,D=m+1.1,Y={W:.12,E:r-.12,S:.12,N:l-.12}[u.wall],O=.17,K=.05;o.statics.push(C==="z"?Zt(u.id+".wheel","wheel",Y-K,Y+K,D-O,D+O,B-O,B+O,{prefab:u.id,door:u.id}):Zt(u.id+".wheel","wheel",B-O,B+O,D-O,D+O,Y-K,Y+K,{prefab:u.id,door:u.id})),o.keys.push({id:u.id+".wheel",at:C==="z"?[Y,D,B]:[B,D,Y]})}o.nodes[u.id]={kind:"door"}}o.keys.push({id:u.id,at:[w[0],m+1,w[1]],portal:!0,...m?{high:m}:{}}),o.prefabOf[u.id]={id:u.id,type:"portal"}}for(const u of n.prefabs||[]){const _=Mc[u.type];if(!_)continue;o.prefabOf[u.id]=u;const g=_.compile(u,c)||{};for(const m of["statics","parts","joints","lights","fixtures","windows","hatches","cables","texts","keys","opens","holes","voids"])g[m]&&o[m].push(...g[m]);if(g.panels)for(const m of g.panels)o.panels.push({...m,room:n.id});g.nodes&&Object.assign(o.nodes,g.nodes)}o.statics.unshift(...l1(i,t,o.holes));for(const u of n.slots||[]){const[_,g,m]=p1(n,u),S=u.face==="+y"?s.niche.floor:u.face==="-y"?s.niche.ceil:s.niche.wall;o.panels.push({id:u.id,room:n.id,face:u.face,x:_,y:g,z:m,depth:S,panel:u.panel})}for(const[u,_]of n.net&&n.net.power||[])o.edges.push([u,_]);const f=r/2,h=l/2;for(const u of o.portals)o.views.push(u.y0?{id:"portal_"+u.id,eye:[f+(u.side==="W"?.6:u.side==="E"?-.6:0),xn.eye,h+(u.side==="S"?.6:u.side==="N"?-.6:0)],look:[u.side==="W"?0:u.side==="E"?r:(u.a0+u.a1)/2,u.y0+.2,u.side==="S"?0:u.side==="N"?l:(u.a0+u.a1)/2]}:{id:"portal_"+u.id,eye:[u.inside[0],xn.eye,u.inside[1]],look:[f,.9,h]});o.views.push({id:"corner_sw",eye:[.6,1.6,.6],look:[r-.6,.6,l-.6]}),o.views.push({id:"corner_ne",eye:[r-.6,1.6,l-.6],look:[.6,.6,.6]}),o.views.push({id:"corner_nw",eye:[.6,1.6,l-.6],look:[r-.6,.6,.6]}),o.views.push({id:"corner_se",eye:[r-.6,1.6,.6],look:[.6,.6,l-.6]}),o.views=o.views.slice(0,6);const d=o.portals[0],p=n.spawn;return o.climb=n.climb||null,o.outer=n.shell.outer||[],o.fall=n.fall||null,o.spawn=p?{x:(p.at[0]+.5)*e,z:(p.at[1]+.5)*e,yaw:(p.yaw||0)*Math.PI/180}:d?{x:d.inside[0],z:d.inside[1],yaw:d.yaw}:{x:f,z:h,yaw:0},o.niches=o.panels.map(u=>({...ga(u),id:u.id})),o}const g1=n=>{if(n<2)return!1;for(let e=2;e*e<=n;e++)if(n%e===0)return!1;return!0};function Lo(n){for(let e=2;e<=n;e++){if(!g1(e)||n%e)continue;let t=n,i=0;for(;t%e===0;)t/=e,i++;return t===1?{p:e,k:i}:null}return null}const Fu=n=>String(n).split("").reduce((e,t)=>e+ +t,0),ua={prime_power:{params:{minExp:{type:"integer",minimum:1,maximum:5}},test:(n,e={})=>{const t=Lo(n);return!!t&&t.k>=(e.minExp??2)},why:(n,e={})=>{const t=Lo(n);return t&&t.k>=(e.minExp??2)?`${n} = ${t.p}^${t.k}`:`${n}: не степень простого`},hint:{ru:[["степен"],["прост"]],en:[["power"],["prime"]]}},prime_or_power:{off:!0,params:{},test:n=>!!Lo(n),why:n=>{const e=Lo(n);return e?e.k===1?`${n}: простое`:`${n} = ${e.p}^${e.k}`:`${n}: не простое и не степень простого`},hint:{ru:[["прост"]],en:[["prime"]]}},digit_sum:{params:{sum:{type:"integer",minimum:1,maximum:27}},test:(n,e={})=>Fu(n)===(e.sum??10),why:(n,e={})=>`${n}: сумма цифр ${Fu(n)}, нужна ${e.sum??10}`,hint:{ru:[["сумм"],["цифр"]],en:[["sum"],["digit"]]}}},Ou=Object.keys(ua).filter(n=>!ua[n].off);function x1(n,e){const t=ua[n.rule];if(!t)return null;const i=[],s={};for(const r of e)s[r.id]=t.why(r.number,n.param||{}),t.test(r.number,n.param||{})&&i.push(r.id);return{danger:i,why:s}}const Bu="drift.room/0",rr={type:"string",pattern:"^[a-z][a-z0-9_]{0,31}$"},Hu={type:"string",pattern:"^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*){0,3}$",maxLength:64},nl={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},Xr=n=>({type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:n,maxItems:n}),v1={floor:{at:Xr(2),rot:{type:"integer",enum:[0,90,180,270]}},wall:{wall:{type:"string",enum:ca},at:Xr(2)},ceil:{at:Xr(2),rot:{type:"integer",enum:[0,90,180,270]}},path:{}},_1={floor:["at"],wall:["wall","at"],ceil:["at"],path:[]};function y1(n){const e=Mc[n];return{type:"object",additionalProperties:!1,properties:{type:{const:n},id:rr,...v1[e.mount],...e.params,note:{type:"string",maxLength:200}},required:["type","id",..._1[e.mount],...e.required||[]]}}const Gu={oneOf:[{type:"string",minLength:1,maxLength:600},{type:"object",additionalProperties:!1,properties:{title:{type:"string",minLength:1,maxLength:40},rows:{type:"array",items:{type:"string",maxLength:48},maxItems:8}},required:["title","rows"]}]};function b1(){return{$schema:"https://json-schema.org/draft/2020-12/schema",$id:Bu,title:"ДРЕЙФ: файл комнаты",type:"object",additionalProperties:!1,required:["schema","id","grid","shell","portals","prefabs","texts","budget"],properties:{schema:{const:Bu},id:Hu,grid:{type:"number",enum:[.5]},shell:{type:"object",additionalProperties:!1,required:["size","kit"],properties:{size:{type:"array",prefixItems:[{type:"number",minimum:2,maximum:16},{type:"number",minimum:2.5,maximum:12},{type:"number",minimum:2,maximum:16}],minItems:3,maxItems:3},kit:{type:"string",enum:a1},outer:{type:"array",items:{type:"string",enum:ca},maxItems:4}}},portals:{type:"array",minItems:1,maxItems:4,items:{type:"object",additionalProperties:!1,required:["id","wall","at","w","h","to","door"],properties:{id:rr,wall:{type:"string",enum:ca},at:{type:"integer",minimum:0,maximum:64},w:{type:"integer",minimum:2,maximum:4},h:{type:"integer",minimum:4,maximum:5},y:{type:"integer",minimum:0,maximum:18},to:Hu,door:{type:"string",enum:d1},wheel:{type:"boolean"}}}},slots:{type:"array",maxItems:16,items:{type:"object",additionalProperties:!1,required:["id","cell","face","panel","screws"],properties:{id:rr,cell:Xr(3),face:{type:"string",enum:["+y","-y","+x","-x","+z","-z"]},panel:{type:"string",enum:Object.keys(f1)},screws:{type:"integer",enum:[4]}}}},prefabs:{type:"array",maxItems:48,items:{oneOf:u1.map(y1)}},spawn:{type:"object",additionalProperties:!1,required:["at"],properties:{at:Xr(2),yaw:{type:"integer",enum:[0,90,180,270]}}},climb:{type:"object",additionalProperties:!1,required:["exit"],properties:{exit:rr,paths:{type:"array",minItems:1,maxItems:3,uniqueItems:!0,items:{type:"string",enum:["weld","duct","power"]}}}},fall:{type:"object",additionalProperties:!1,properties:{safe:{type:"number",minimum:1,maximum:6},perM:{type:"number",minimum:0,maximum:100}}},net:{type:"object",additionalProperties:!1,properties:{power:{type:"array",maxItems:32,items:{type:"array",items:rr,minItems:2,maxItems:2}}}},trap:{type:"object",additionalProperties:!1,required:["rule","hatches","hints"],properties:{rule:{type:"string",enum:Ou},param:{type:"object",additionalProperties:!1,properties:Object.assign({},...Ou.map(n=>ua[n].params))},hatches:{type:"array",items:rr,minItems:2,maxItems:4},hints:{type:"array",items:nl,minItems:1,maxItems:4}}},texts:{type:"object",additionalProperties:!1,required:["ru","en"],properties:{ru:{type:"object",propertyNames:nl,additionalProperties:Gu},en:{type:"object",propertyNames:nl,additionalProperties:Gu}}},budget:{type:"object",additionalProperties:!1,required:["drawCalls","dynamicBodies","tris"],properties:{drawCalls:{type:"integer",minimum:10,maximum:200},dynamicBodies:{type:"integer",minimum:1,maximum:200},tris:{type:"integer",minimum:1e3,maximum:3e5},pieces:{type:"integer",minimum:4,maximum:80},seam:{type:"integer",minimum:80,maximum:2e3}}},note:{type:"string",maxLength:400}}}}const M1=n=>n===null?"null":Array.isArray(n)?"array":Number.isInteger(n)?"integer":typeof n;function Vu(n,e){return n==="integer"?Number.isInteger(e):n==="number"?typeof e=="number"&&Number.isFinite(e):n==="array"?Array.isArray(e):n==="object"?e!==null&&typeof e=="object"&&!Array.isArray(e):typeof e===n}function As(n,e,t="$",i=[]){if(n===!0||n===void 0)return i;if(n===!1)return i.push({path:t,msg:"лишний элемент"}),i;if(n.oneOf){if(n.oneOf.every(a=>a.properties&&a.properties.type&&"const"in a.properties.type)&&e&&typeof e=="object"){const a=n.oneOf.find(l=>l.properties.type.const===e.type);return a?As(a,e,t,i):(i.push({path:t+".type",msg:`неизвестный тип ${JSON.stringify(e.type)}; есть: ${n.oneOf.map(l=>l.properties.type.const).join(", ")}`}),i)}const r=n.oneOf.map(a=>As(a,e,t,[]));return r.some(a=>!a.length)||i.push(...r.reduce((a,l)=>l.length<a.length?l:a)),i}if("const"in n&&e!==n.const)return i.push({path:t,msg:`нужно ${JSON.stringify(n.const)}, стоит ${JSON.stringify(e)}`}),i;if(n.type&&!Vu(n.type,e))return i.push({path:t,msg:`тип ${M1(e)}, нужен ${n.type}`}),i;if(n.enum&&!n.enum.includes(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не из списка ${JSON.stringify(n.enum)}`}),typeof e=="number"&&(n.minimum!==void 0&&e<n.minimum&&i.push({path:t,msg:`${e} меньше ${n.minimum}`}),n.maximum!==void 0&&e>n.maximum&&i.push({path:t,msg:`${e} больше ${n.maximum}`})),typeof e=="string"&&(n.minLength!==void 0&&e.length<n.minLength&&i.push({path:t,msg:`строка короче ${n.minLength}`}),n.maxLength!==void 0&&e.length>n.maxLength&&i.push({path:t,msg:`строка длиннее ${n.maxLength} (${e.length})`}),n.pattern&&!new RegExp(n.pattern).test(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не по образцу ${n.pattern}`})),Array.isArray(e)&&(n.minItems!==void 0&&e.length<n.minItems&&i.push({path:t,msg:`элементов ${e.length}, нужно не меньше ${n.minItems}`}),n.maxItems!==void 0&&e.length>n.maxItems&&i.push({path:t,msg:`элементов ${e.length}, можно не больше ${n.maxItems}`}),e.forEach((s,r)=>As(n.prefixItems&&r<n.prefixItems.length?n.prefixItems[r]:n.items,s,`${t}[${r}]`,i))),Vu("object",e)&&(n.properties||n.required||n.additionalProperties!==void 0||n.propertyNames)){for(const s of n.required||[])s in e||i.push({path:t,msg:`нет поля ${s}`});for(const[s,r]of Object.entries(e))n.propertyNames&&As(n.propertyNames,s,`${t}{${s}}`,i),n.properties&&s in n.properties?As(n.properties[s],r,`${t}.${s}`,i):n.additionalProperties===!1?i.push({path:`${t}.${s}`,msg:"поля нет в схеме"}):n.additionalProperties&&typeof n.additionalProperties=="object"&&As(n.additionalProperties,r,`${t}.${s}`,i)}return i}const w1=n=>As(b1(),n),xt=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ot=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Tn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],an=n=>Math.hypot(n[0],n[1],n[2]),Un=n=>{const e=an(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},Kl=1e-6,Fn={n:0,max:1/0,until:1/0,peak:0};class S1 extends Error{constructor(e){super("рез сложнее потолка: "+e+" шагов"),this.heavy=!0}}const E1=typeof performance<"u"?()=>performance.now():()=>Date.now();function to(n=1){if(Fn.n+=n,Fn.n>Fn.max||(Fn.n&127)<n&&E1()>Fn.until)throw new S1(Fn.n)}function Wu(n){const e=[];for(const[t,i,s,r,a,l]of[[0,1,2,-1,1,1],[0,-1,2,1,1,1],[1,1,0,1,2,-1],[1,-1,0,1,2,1],[2,1,0,1,1,1],[2,-1,0,-1,1,1]]){const c=[0,0,0];c[t]=i;const o=[[0,0],[1,0],[1,1],[0,1]].map(([f,h])=>{const d=[0,0,0];return d[t]=i*n[t],d[s]=r*(f*2-1)*n[s],d[a]=l*(h*2-1)*n[a],[...d,f,h]});xt(Tn(Ot(o[1],o[0]),Ot(o[2],o[0])),c)<0&&o.reverse(),e.push({n:c,w:n[t],cut:!1,v:o})}return{faces:e}}function T1(n,e,t,i){const s=[],r=n.v.map(a=>{const l=(xt(e,a)-t)*i;return Math.abs(l)<Kl?0:l});for(let a=0;a<n.v.length;a++){const l=(a+1)%n.v.length,c=n.v[a],o=n.v[l];if(r[a]<=0&&s.push(c),r[a]<0&&r[l]>0||r[a]>0&&r[l]<0){const f=r[a]/(r[a]-r[l]);s.push(c.map((h,d)=>h+(o[d]-h)*f))}}return s.length>=3?{...n,v:s}:null}const ti=n=>n.cells||[n],$i=n=>n.length===1?n[0]:{faces:n.flatMap(e=>e.faces),cells:n};function A1(n,e,t,i,s=!0){const r=[];for(const d of n)for(const p of d.v)Math.abs(xt(e,p)-t)<5e-6&&!r.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])<1e-5)&&r.push([p[0],p[1],p[2]]);if(r.length<3)return null;const a=r.reduce((d,p)=>[d[0]+p[0]/r.length,d[1]+p[1]/r.length,d[2]+p[2]/r.length],[0,0,0]),l=Un(Math.abs(e[1])<.9?Tn(e,[0,1,0]):Tn(e,[1,0,0])),c=Tn(e,l),f=r.map(d=>{const p=Ot(d,a);return{p:d,a:Math.atan2(xt(p,c),xt(p,l)),u:xt(p,l),v:xt(p,c)}}).sort((d,p)=>d.a-p.a).map(d=>[...d.p,d.u*2,d.v*2]),h=e.map(d=>d*i);return xt(Tn(Ot(f[1],f[0]),Ot(f[2],f[0])),h)<0&&f.reverse(),{n:h,w:t*i,cut:s,v:f}}function Is(n,e,t,i,s=!0){to(n.faces.length);let r=1e9,a=-1e9;for(const l of n.faces)for(const c of l.v){const o=(xt(e,c)-t)*i;r=Math.min(r,o),a=Math.max(a,o)}return a<=Kl*10?n:r>=-Kl*10?null:Jl(n,e,t,i,s)}function Jl(n,e,t,i,s=!0){to(n.faces.length);const r=n.faces.map(l=>T1(l,e,t,i)).filter(Boolean),a=A1(r,e,t,i,s);return!a||r.length<3?null:{faces:[...r.filter(l=>R1(l)>1e-9),a]}}const R1=n=>{let e=[0,0,0];for(let t=1;t+1<n.v.length;t++){const i=Tn(Ot(n.v[t],n.v[0]),Ot(n.v[t+1],n.v[0]));e=[e[0]+i[0],e[1]+i[1],e[2]+i[2]]}return an(e)/2};function C1(n,e,t,i=0){const s=Un(e);if(n.cells){const l=[],c=[];for(const o of n.cells){const f=Is(o,s,t-i/2,1),h=Is(o,s,t+i/2,-1);f&&l.push(f),h&&c.push(h)}return l.length&&c.length?[$i(l),$i(c)]:null}const r=Jl(n,s,t-i/2,1),a=Jl(n,s,t+i/2,-1);return r&&a?[r,a]:null}function Ri(n){let e=0;const t=[0,0,0];for(const i of n.faces)for(let s=1;s+1<i.v.length;s++){const r=i.v[0],a=i.v[s],l=i.v[s+1],c=xt(r,Tn(a,l))/6;e+=c;for(let o=0;o<3;o++)t[o]+=c*(r[o]+a[o]+l[o])/4}return{volume:e,center:e>1e-12?t.map(i=>i/e):[0,0,0]}}const Zl=(n,e)=>n.cells?$i(n.cells.map(t=>Zl(t,e))):{faces:n.faces.map(t=>({...t,w:t.w-xt(t.n,e),v:t.v.map(i=>[i[0]-e[0],i[1]-e[1],i[2]-e[2],i[3],i[4]])}))};function Ko(n){const e=[];for(const t of n.faces)for(const i of t.v)e.some(s=>Math.abs(s[0]-i[0])+Math.abs(s[1]-i[1])+Math.abs(s[2]-i[2])<1e-5)||e.push([i[0],i[1],i[2]]);return e}const P1=n=>Ko(n).reduce((e,t)=>[Math.max(e[0],Math.abs(t[0])),Math.max(e[1],Math.abs(t[1])),Math.max(e[2],Math.abs(t[2]))],[0,0,0]);function Xu(n,e){let t=1e9,i=-1e9;for(const s of n.faces)for(const r of s.v){const a=xt(e,r);t=Math.min(t,a),i=Math.max(i,a)}return[t,i]}function Fr(n,e,t,i=1e9){if(t.cells){let l=null;for(const c of t.cells){const o=Fr(n,e,c,l?l.t:i);o&&(l=o)}return l}let s=1e-4,r=i,a=null;for(const l of t.faces){const c=xt(l.n,e),o=l.w-xt(l.n,n);if(Math.abs(c)<1e-9){if(o<0)return null;continue}const f=o/c;if(c<0?f>s&&(s=f,a=l):r=Math.min(r,f),s>r)return null}return a?{t:s,n:a.n,cut:a.cut}:null}const md=(n,e)=>e.cells?Math.min(...e.cells.map(t=>md(n,t))):Math.max(0,e.faces.reduce((t,i)=>Math.max(t,xt(i.n,n)-i.w),-1e9));function jl(n,e){if(n.cells){let r=null,a=1e18;for(const l of n.cells){const c=jl(l,e),o=(c[0]-e[0])**2+(c[1]-e[1])**2+(c[2]-e[2])**2;o<a&&(a=o,r=c)}return r}if(to(n.faces.length),n.faces.every(r=>xt(r.n,e)-r.w<=0))return e;let t=null,i=1e18;const s=r=>{const a=(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2;a<i&&(i=a,t=r)};for(const r of n.faces){const a=xt(r.n,e)-r.w;if(a<=0)continue;const l=[e[0]-r.n[0]*a,e[1]-r.n[1]*a,e[2]-r.n[2]*a];let c=!0;for(let o=0;o<r.v.length;o++){const f=r.v[o],h=r.v[(o+1)%r.v.length],d=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],p=[l[0]-f[0],l[1]-f[1],l[2]-f[2]];if(xt(Tn(d,p),r.n)>=0)continue;c=!1;const u=Math.max(0,Math.min(1,xt(d,p)/(xt(d,d)||1)));s([f[0]+d[0]*u,f[1]+d[1]*u,f[2]+d[2]*u])}c&&s(l)}return t||e}function gd(n,e,t=16){const i=a=>[n*Math.cos(a/t*Math.PI*2),n*Math.sin(a/t*Math.PI*2)],s=[...Array(t).keys()].map(i),r=[];for(let a=0;a<t;a++){const[l,c]=[s[a],s[(a+1)%t]],o=Un([l[0]+c[0],0,l[1]+c[1]]),f=[[l[0],-e,l[1],0,0],[l[0],e,l[1],0,1],[c[0],e,c[1],1,1],[c[0],-e,c[1],1,0]];r.push({n:o,w:o[0]*l[0]+o[2]*l[1],cut:!1,v:f})}for(const a of[1,-1]){const l=s.map(([c,o])=>[c,a*e,o,0,0]);a>0&&l.reverse(),r.push({n:[0,a,0],w:e,cut:!1,v:l})}return{faces:r}}function Io(n,e,t,i,s=null){const r=[];for(const c of n.faces)if(!s||s(c))for(let o=0;o<c.v.length;o++){const f=c.v[o],h=c.v[(o+1)%c.v.length],d=xt(e,f)-t,p=xt(e,h)-t;if(d<=0&&p>=0||d>=0&&p<=0){const u=Math.abs(d-p)<1e-9?0:d/(d-p);r.push([0,1,2].map(_=>f[_]+(h[_]-f[_])*u))}}if(!r.length)return null;let a=1e9,l=-1e9;for(const c of r){const o=xt(i,c);a=Math.min(a,o),l=Math.max(l,o)}return[a,l]}const L1=(n,e,t)=>ti(n).map(i=>I1(i,e,t)).filter(i=>i.length);function I1(n,e,t){to(n.faces.length);const i=[];for(const l of n.faces)for(let c=0;c<l.v.length;c++){const o=l.v[c],f=l.v[(c+1)%l.v.length],h=xt(e,o)-t,d=xt(e,f)-t;if(h<=0==d<=0)continue;const p=h/(h-d),u=[0,1,2].map(_=>o[_]+(f[_]-o[_])*p);i.some(_=>an(Ot(_,u))<1e-4)||i.push(u)}if(i.length<3)return[];const s=[0,1,2].map(l=>i.reduce((c,o)=>c+o[l],0)/i.length),r=Un(Math.abs(e[1])<.9?Tn(e,[0,1,0]):Tn(e,[1,0,0])),a=Tn(e,r);return i.map(l=>{const c=Ot(l,s);return[Math.atan2(xt(c,a),xt(c,r)),l]}).sort((l,c)=>l[0]-c[0]).map(l=>l[1])}const gi=(n,e)=>[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]];function Wt(n,e){const[t,i,s,r]=n,a=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-t*e[2]),c=2*(t*e[1]-i*e[0]);return[e[0]+r*a+(i*c-s*l),e[1]+r*l+(s*a-t*c),e[2]+r*c+(t*l-i*a)]}function D1(n,e,t){const i=Wt(e,[1,0,0]),s=Wt(e,[0,1,0]),r=Wt(e,[0,0,1]),a=l=>Math.abs(i[l])*t[0]+Math.abs(s[l])*t[1]+Math.abs(r[l])*t[2];return{x0:n[0]-a(0),x1:n[0]+a(0),y0:n[1]-a(1),y1:n[1]+a(1),z0:n[2]-a(2),z1:n[2]+a(2)}}const z1=.01;async function k1({gravity:n=9.8}={}){const e=await zr(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url),t=e.default||e;await t.init();const i=new t.World({x:0,y:-n,z:0});i.integrationParameters.numSolverIterations=6;const s=new Map,r=new Map,a=new Map,l=new t.EventQueue(!0),c={x:0,y:0,z:0,w:1},o=u=>({x:u[0],y:u[1],z:u[2]}),f=u=>({x:u[0],y:u[1],z:u[2],w:u[3]});let h=0,d=null;{const u=performance.now();i.step(),h=performance.now()-u}const p={kind:"rapier",warmMs:h,addStatic(u){const _=i.createCollider(t.ColliderDesc.cuboid((u.x1-u.x0)/2,(u.y1-u.y0)/2,(u.z1-u.z0)/2).setTranslation((u.x0+u.x1)/2,(u.y0+u.y1)/2,(u.z0+u.z1)/2).setFriction(.8));_.box=u,s.set(u.id,_)},setStatic(u,_){const g=s.get(u);g&&g.setEnabled(!!_)},removeStatic(u){const _=s.get(u);_&&(i.removeCollider(_,!0),s.delete(u))},addPart(u,{fixed:_=!1,kinematic:g=!1}={}){const m=(g?t.RigidBodyDesc.kinematicPositionBased():t.RigidBodyDesc.dynamic()).setTranslation(...u.p).setCanSleep(!0).setCcdEnabled(u.mass<4||!!u.poly||Math.min(...u.h)<.03);u.q&&m.setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}),m.setLinearDamping(.05).setAngularDamping(.25);const S=i.createRigidBody(m),C=8*u.h[0]*u.h[1]*u.h[2],v=u.poly?Ko(u.poly):null;if(u.poly&&u.poly.cells){const A=Ri(u.poly).volume,z=[];for(const I of u.poly.cells){const B=t.ColliderDesc.convexHull(new Float32Array(Ko(I).flat()));B&&z.push(i.createCollider(B.setMass(u.mass*Ri(I).volume/A).setFriction(.7).setRestitution(.1),S))}return g||S.sleep(),r.set(u.id,{body:S,col:z[0],cols:z,h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly}),u.id}const w=v&&t.ColliderDesc.convexHull(new Float32Array(v.flat())),E=w||(u.shape==="cyl"?t.ColliderDesc.cylinder(u.h[1],u.h[0]):t.ColliderDesc.cuboid(...u.h));w?E.setMass(u.mass):E.setDensity(u.mass/C),E.setFriction(.7).setRestitution(.1),u.kind==="plate"&&E.setContactSkin&&E.setContactSkin(z1);const M=i.createCollider(E,S);return g||S.sleep(),r.set(u.id,{body:S,col:M,cols:[M],h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly||null}),u.id},joint(u,_,g,m,S=!0){const C=r.get(_),v=g==="world"?null:r.get(g);if(!C)return;if(!v){a.set(u,{world:!0,a:_}),C.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0);return}const w=C.body.translation(),E=v.body.translation(),M=C.body.rotation(),A=v.body.rotation(),z=Wt([-M.x,-M.y,-M.z,M.w],[m[0]-w.x,m[1]-w.y,m[2]-w.z]),I=Wt([-A.x,-A.y,-A.z,A.w],[m[0]-E.x,m[1]-E.y,m[2]-E.z]),B=gi([-A.x,-A.y,-A.z,A.w],[M.x,M.y,M.z,M.w]),D=t.JointData.fixed({x:z[0],y:z[1],z:z[2]},{x:0,y:0,z:0,w:1},{x:I[0],y:I[1],z:I[2]},{x:B[0],y:B[1],z:B[2],w:B[3]}),Y=i.createImpulseJoint(D,C.body,v.body,!0);S||Y.setContactsEnabled(!1),a.set(u,{j:Y,a:_,b:g})},unjoint(u){const _=a.get(u);if(_){if(a.delete(u),_.world){const g=r.get(_.a);g&&![...a.values()].some(m=>m.world&&m.a===_.a)&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp());return}i.removeImpulseJoint(_.j,!0);for(const g of[_.a,_.b]){const m=r.get(g);m&&m.body.wakeUp()}}},release(u){const _=r.get(u);_&&(_.fixed=!1,_.body.bodyType()!==t.RigidBodyType.Dynamic&&!_.held&&_.body.setBodyType(t.RigidBodyType.Dynamic,!0),_.body.wakeUp())},setKinematic(u,_,g=!1){const m=r.get(u);if(m){m.held=!!_,m.body.setBodyType(_?t.RigidBodyType.KinematicPositionBased:t.RigidBodyType.Dynamic,!0);for(const S of m.cols)S.setSensor(!!_&&g);_||m.body.wakeUp()}},moveKinematic(u,_,g){const m=r.get(u);m&&(m.body.setNextKinematicTranslation({x:_[0],y:_[1],z:_[2]}),g&&m.body.setNextKinematicRotation({x:g[0],y:g[1],z:g[2],w:g[3]}))},setPose(u,_,g,m=!0){const S=r.get(u);S&&(S.body.setTranslation({x:_[0],y:_[1],z:_[2]},!1),g&&S.body.setRotation({x:g[0],y:g[1],z:g[2],w:g[3]},!1),S.body.setLinvel({x:0,y:0,z:0},!1),S.body.setAngvel({x:0,y:0,z:0},!1),m&&S.body.bodyType()===t.RigidBodyType.Dynamic&&S.body.sleep())},impulse(u,_){const g=r.get(u);!g||g.body.bodyType()!==t.RigidBodyType.Dynamic||g.body.applyImpulse({x:_[0],y:_[1],z:_[2]},!0)},impulseAt(u,_,g){const m=r.get(u);!m||m.body.bodyType()!==t.RigidBodyType.Dynamic||m.body.applyImpulseAtPoint({x:_[0],y:_[1],z:_[2]},{x:g[0],y:g[1],z:g[2]},!0)},velocity(u,_){const g=r.get(u);g&&(g.body.setLinvel({x:_[0],y:_[1],z:_[2]},!0),g.body.wakeUp())},remove(u){const _=r.get(u);if(_){for(const[g,m]of a)(m.a===u||m.b===u)&&p.unjoint(g);i.removeRigidBody(_.body),r.delete(u)}},has:u=>r.has(u),wakeAll(){for(const u of r.values())u.body.bodyType()===t.RigidBodyType.Dynamic&&u.body.wakeUp()},setPlayer(u){const m=Math.max(.02,(u.h-.22)/2-.27),S={x:u.x,y:u.y+.22+m+.27,z:u.z};if(!d){d={body:i.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(S.x,S.y,S.z))},d.col=i.createCollider(t.ColliderDesc.capsule(m,.27).setFriction(.2).setCollisionGroups(196607),d.body),d.hh=m;return}Math.abs(d.hh-m)>.001&&(d.col.setHalfHeight(m),d.hh=m);const C=d.body.translation();Math.hypot(C.x-S.x,C.y-S.y,C.z-S.z)>.4?d.body.setTranslation(S,!0):d.body.setNextKinematicTranslation(S)},step(u){i.timestep=Math.min(1/30,u);const _=performance.now();return i.step(l),h=performance.now()-_,h},pose(u){const _=r.get(u);if(!_)return null;const g=_.body.translation(),m=_.body.rotation();return{p:[g.x,g.y,g.z],q:[m.x,m.y,m.z,m.w],sleep:_.body.isSleeping(),v:(()=>{const S=_.body.linvel();return[S.x,S.y,S.z]})()}},aabb(u){const _=r.get(u),g=_&&p.pose(u);if(!g)return null;if(!_.pts)return D1(g.p,g.q,_.h);const m={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const S of _.pts){const C=Wt(g.q,S),v=g.p[0]+C[0],w=g.p[1]+C[1],E=g.p[2]+C[2];v<m.x0&&(m.x0=v),v>m.x1&&(m.x1=v),w<m.y0&&(m.y0=w),w>m.y1&&(m.y1=w),E<m.z0&&(m.z0=E),E>m.z1&&(m.z1=E)}return m},poly:u=>(r.get(u)||{}).poly||null,restsOnStatic(u){const _=r.get(u);if(!_)return!1;let g=!1,m=!1;const S=_.body.translation().y;for(const C of _.cols)i.contactPairsWith(C,v=>{const w=v.parent();!w||!w.isDynamic()?(!d||w!==d.body)&&(g=g||!w):w.translation().y<S-.01&&(m=!0)});return g&&!m},anchor(u,_){const g=r.get(u);if(!g||g.held)return;const m=g.body.bodyType(),S=m===t.RigidBodyType.Dynamic;_&&S?g.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0):!_&&!S&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp())},carry(u,_){const g=r.get(u);if(g)for(const m of g.cols)m.setCollisionGroups(_?131069:4294967295)},pointsAt(u,_,g){const m=r.get(u);return m?(m.pts||m.box||(m.box=[-1,1].flatMap(C=>[-1,1].flatMap(v=>[-1,1].map(w=>[C*m.h[0],v*m.h[1],w*m.h[2]]))))).map(C=>{const v=Wt(g,C);return[_[0]+v[0],_[1]+v[1],_[2]+v[2]]}):[]},overlaps(u,_,g,m){const S=r.get(u),C=[];if(!S)return C;const v=p.pointsAt(u,_,g),w=[0,1,2].map(M=>Math.min(...v.map(A=>A[M]))),E=[0,1,2].map(M=>Math.max(...v.map(A=>A[M])));for(const[M,A]of s){const z=A.box;if(!(!z||E[0]<z.x0||w[0]>z.x1||E[1]<z.y0||w[1]>z.y1||E[2]<z.z0||w[2]>z.z1||!A.isEnabled()||!m(M)))for(const I of S.cols){const B=I.shape.contactShape(o(_),f(g),A.shape,A.translation(),c,0);B&&B.distance<0&&C.push({id:M,depth:-B.distance,n:[-B.normal1.x,-B.normal1.y,-B.normal1.z]})}}return C},bodyOverlaps(u,_,g,m){const S=r.get(u),C=[];if(!S)return C;const v=p.pointsAt(u,_,g),w=[0,1,2].map(M=>Math.min(...v.map(A=>A[M]))),E=[0,1,2].map(M=>Math.max(...v.map(A=>A[M])));for(const[M,A]of r){if(M===u||!m(M))continue;const z=p.aabb(M);if(!(!z||E[0]<z.x0||w[0]>z.x1||E[1]<z.y0||w[1]>z.y1||E[2]<z.z0||w[2]>z.z1))for(const I of A.cols){const B=S.cols.map(D=>[D,D.translationWrtParent?D.translationWrtParent():null]);for(const[D,Y]of B){const O=Y?Wt(g,[Y.x,Y.y,Y.z]).map((ne,te)=>ne+_[te]):_,K=D.shape.contactShape(o(O),f(g),I.shape,I.translation(),I.rotation(),0);K&&K.distance<0&&C.push({id:M,depth:-K.distance,n:[-K.normal1.x,-K.normal1.y,-K.normal1.z]})}}}return C},thaw(u){const _=s.get(u);if(_){for(const g of _.all||[_])i.removeCollider(g,!0);s.delete(u)}},freeze(u){const _=r.get(u);if(!_)return;const g=p.pose(u);i.removeRigidBody(_.body),r.delete(u),p.addFrozen({id:u,poly:_.poly,pts:_.pts,p:g.p,q:g.q})},addFrozen(u){const _=(u.poly?ti(u.poly).map(Ko):[u.pts]).map(g=>t.ColliderDesc.convexHull(new Float32Array(g.flat()))).filter(Boolean).map(g=>i.createCollider(g.setTranslation(...u.p).setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}).setFriction(.8)));_.length&&(_[0].all=_,s.set(u.id,_[0]))},half:u=>(r.get(u)||{}).h,mass:u=>(r.get(u)||{}).mass,bodies:()=>[...r.keys()],stats(){let u=0,_=0,g=0;for(const m of r.values())m.body.bodyType()===t.RigidBodyType.Dynamic&&g++,m.body.isSleeping()?_++:u++;return{awake:u,asleep:_,total:r.size,dynamic:g,stepMs:h}},dispose(){i.free()}};return p}function N1({bounds:n,bind:e=!0}){e&&dd({PH:{g:14,gBody:9.8,squeeze:3},playerR:.3,boundsAt:()=>n,placeAt:()=>!0,roomHeight:()=>n.h,spawn:{x:0,z:0,yaw:0,pitch:0},speed:3.2});const t={boxes:[]},i=new Set,s=new Map,r=new Map;let a=0,l=null;const c=()=>({boxes:t.boxes.filter(f=>!i.has(f.id)),circles:[]}),o={kind:"box",warmMs:0,addStatic(f){t.boxes.push(f)},setStatic(f,h){h?i.delete(f):i.add(f)},addPart(f,{fixed:h=!1,kinematic:d=!1}={}){return s.set(f.id,{id:f.id,x:f.p[0],y:f.p[1],z:f.p[2],hx:f.h[0],hy:f.h[1],hz:f.h[2],vx:0,vy:0,vz:0,rest:!0,fixed:h||d,held:!1,mass:f.mass,h:f.h,q:f.q||[0,0,0,1]}),f.id},joint(f,h,d){r.set(f,{a:h,b:d});const p=s.get(h);p&&(p.fixed=!0);const u=d!=="world"&&s.get(d);u&&(u.fixed=!0)},unjoint(f){r.delete(f)},release(f){const h=s.get(f);h&&!h.held&&(h.fixed=!1,h.rest=!1)},setKinematic(f,h){const d=s.get(f);d&&(d.held=!!h,d.fixed=!!h,h||(d.rest=!1))},moveKinematic(f,h,d){const p=s.get(f);p&&(p.x=h[0],p.y=h[1],p.z=h[2],d&&(p.q=d))},setPose(f,h,d){const p=s.get(f);p&&(p.x=h[0],p.y=h[1],p.z=h[2],d&&(p.q=d),p.vx=p.vy=p.vz=0,p.rest=!0)},impulse(f,h){const d=s.get(f);if(!d||d.fixed)return;const p=d.mass||1;d.vx+=h[0]/p,d.vy+=h[1]/p,d.vz+=h[2]/p,d.rest=!1},impulseAt(f,h){o.impulse(f,h)},velocity(f,h){const d=s.get(f);d&&(d.vx=h[0],d.vy=h[1],d.vz=h[2],d.rest=!1)},remove(f){s.delete(f);for(const[h,d]of r)(d.a===f||d.b===f)&&r.delete(h)},has:f=>s.has(f),poly:()=>null,restsOnStatic:()=>!1,freeze(){},addFrozen(){},thaw(){},carry(){},anchor(){},pointsAt(f,h){const d=s.get(f);return d?[-1,1].flatMap(p=>[-1,1].flatMap(u=>[-1,1].map(_=>[h[0]+p*d.hx,h[1]+u*d.hy,h[2]+_*d.hz]))):[]},bodyOverlaps(){return[]},overlaps(f,h,d,p){const u=s.get(f),_=[];if(!u)return _;for(const g of t.boxes){if(i.has(g.id)||!p(g.id))continue;const m=[[h[0]+u.hx-g.x0,[-1,0,0]],[g.x1-h[0]+u.hx,[1,0,0]],[h[1]+u.hy-g.y0,[0,-1,0]],[g.y1-h[1]+u.hy,[0,1,0]],[h[2]+u.hz-g.z0,[0,0,-1]],[g.z1-h[2]+u.hz,[0,0,1]]].sort((S,C)=>S[0]-C[0])[0];m[0]>0&&_.push({id:g.id,depth:m[0],n:m[1]})}return _},wakeAll(){for(const f of s.values())f.fixed||(f.rest=!1)},setPlayer(f){l={x0:f.x-.27,x1:f.x+.27,z0:f.z-.27,z1:f.z+.27,y0:f.y+.22,y1:f.y+f.h}},step(f){const h=performance.now(),d=c(),p=[...s.values()],u=p.map(Du),_=l?[l]:[];for(let g=0;g<p.length;g++){const m=p[g];m.fixed||m.rest||(Hv(m,d,Math.min(1/30,f),u.filter((S,C)=>C!==g).concat(_)),u[g]=Du(m))}return a=performance.now()-h,a},pose(f){const h=s.get(f);return h?{p:[h.x,h.y,h.z],q:h.q,sleep:h.rest||h.fixed,v:[h.vx,h.vy,h.vz]}:null},aabb(f){const h=s.get(f);return h?{x0:h.x-h.hx,x1:h.x+h.hx,y0:h.y-h.hy,y1:h.y+h.hy,z0:h.z-h.hz,z1:h.z+h.hz}:null},half:f=>(s.get(f)||{}).h,mass:f=>(s.get(f)||{}).mass,bodies:()=>[...s.keys()],stats(){let f=0,h=0,d=0;for(const p of s.values())p.fixed||d++,p.rest||p.fixed?h++:f++;return{awake:f,asleep:h,total:s.size,dynamic:d,stepMs:a}},dispose(){}};return o}async function U1(n,e={}){return n==="box"?N1(e):k1(e)}function F1({panels:n=h1,cyc:e=()=>0}={}){const t=new Map(n.map(l=>[l.id,l])),i=new Map,s=()=>({fx:["bolt","bolt","bolt","bolt"],cut:[0,0,0,0],plate:"on",weld:0,seamCyc:-1,dirty:!1}),r=l=>t.has(l)?(i.has(l)||i.set(l,s()),i.get(l)):null,a=l=>l.cut.every(c=>c>=1);return{has:l=>t.has(l),cut(l,c,o){const f=r(l);return!f||f.plate!=="on"||c<0||c>3||f.cut[c]>=1?null:(f.cut[c]=Math.min(1,f.cut[c]+o/sn.boltCut),f.cut[c])},loose:l=>{const c=r(l);return!!c&&c.plate==="on"&&a(c)},take(l){const c=r(l);return!c||c.plate!=="on"||!a(c)?!1:(c.plate="off",c.weld=0,c.dirty=!0,!0)},seatable(l,c){const o=r(l),f=t.get(l);if(!o||o.plate!=="off"||!c)return!1;const h=wc[f.face],d=[c[0]-f.x,c[1]-f.y,c[2]-f.z],p=d[0]*h[0]+d[1]*h[1]+d[2]*h[2];return Math.hypot(d[0]-p*h[0],d[1]-p*h[1],d[2]-p*h[2])<sn.seat&&p>-.05&&p<sn.seatOut},blocked(l,c=[]){const o=t.get(l);if(!o)return"";const f=ga(o),h=(c||[]).find(d=>d.x1>f.x0&&d.x0<f.x1&&d.y1>f.y0&&d.y0<f.y1&&d.z1>f.z0&&d.z0<f.z1);return h?h.id||"plot":""},seat(l,c,o=[]){const f=r(l);return!f||!this.seatable(l,c)||this.blocked(l,o)?!1:(f.plate="seat",f.weld=0,!0)},unseat(l){const c=r(l);return!c||c.plate!=="seat"?!1:(c.plate="off",c.weld=0,!0)},weld(l,c){const o=r(l);return!o||o.plate!=="seat"?null:(o.weld=Math.min(1,o.weld+c/sn.weld),o.weld>=1&&(o.plate="on",o.fx=["weld","weld","weld","weld"],o.cut=[0,0,0,0],o.seamCyc=e(),o.dirty=!0),o.weld)},view(l){const c=r(l);if(!c)return null;const o=c.fx[0]==="weld"?c.seamCyc===e()?1:2:0;return{bolts:c.cut.map(f=>f>=1?1:0),fx:c.fx.slice(),plate:c.plate==="off"?"off":"on",seated:c.plate==="seat",weld:+c.weld.toFixed(2),seam:o}},open:l=>{const c=r(l);return!!c&&c.plate==="off"},load(l){for(const[c,o,f]of l||[]){const h=r(c);!h||h.dirty||(o==="off"?(h.plate="off",h.cut=[1,1,1,1]):(h.plate="on",h.cut=[0,0,0,0],f>=0&&(h.fx=["weld","weld","weld","weld"],h.seamCyc=f)))}},shared(){const l=[];for(const[c,o]of i)o.dirty&&(l.push([c,o.plate==="off"?"off":"on"]),o.dirty=!1);return l},state:()=>[...i].map(([l,c])=>({id:l,...c}))}}const qu=.08,ls=.75,xd=n=>[-n[0],-n[1],-n[2],n[3]];function O1(n,e,t,i,s,r){const a=xd(i),l=Wt(a,[n-t[0],-t[1],e-t[2]]),c=Wt(a,[0,1,0]);let o=-1e9,f=1e9;const h=(d,p)=>{const u=d[0]*c[0]+d[1]*c[1]+d[2]*c[2],_=d[0]*l[0]+d[1]*l[1]+d[2]*l[2]-p;if(Math.abs(u)<1e-9)return _<=1e-9;const g=-_/u;return u>0?f=Math.min(f,g):o=Math.max(o,g),o<=f};if(r){for(const d of r)if(!h(d.n,d.w))return null}else for(let d=0;d<3;d++){const p=[0,0,0];if(p[d]=1,!h(p,s[d])||(p[d]=-1,!h(p,s[d])))return null}return f-o>1e-4?[o,f]:null}const B1=n=>{for(const e of[[1,0,0],[0,1,0],[0,0,1]]){const t=Wt(n,e);if(Math.max(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]))<.9995)return!1}return!0};function Ql(n,e,t,i,s,r,a=null){if(a&&a.cells){const g=[];for(const m of a.cells)g.push(...Ql(n,e,t,i,s,r,m.faces));return g}if(i.x0>s+ls||i.x1<s-ls||i.z0>r+ls||i.z1<r-ls)return[];if(!a&&B1(e.q))return[{...i,id:n}];const l=[],c=Math.max(i.x0,s-ls),o=Math.min(i.x1,s+ls),f=Math.max(i.z0,r-ls),h=Math.min(i.z1,r+ls),d=Math.max(1,Math.ceil((o-c)/qu)),p=Math.max(1,Math.ceil((h-f)/qu)),u=(o-c)/d,_=(h-f)/p;for(let g=0;g<d;g++)for(let m=0;m<p;m++){const S=O1(c+(g+.5)*u,f+(m+.5)*_,e.p,e.q,t,a);if(!S)continue;const C=l[l.length-1];if(C&&C.i===g&&C.k===m-1&&Math.abs(C.y0-S[0])<.004&&Math.abs(C.y1-S[1])<.004){C.z1=f+(m+1)*_,C.k=m;continue}l.push({x0:c+g*u,x1:c+(g+1)*u,z0:f+m*_,z1:f+(m+1)*_,y0:S[0],y1:S[1],id:n,i:g,k:m})}return l}function ec(n,e,t,i=null){const s=Wt(xd(e.q),[n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2]]);if(i&&i.cells)return Math.min(...i.cells.map(r=>ec(n,e,t,r.faces)));if(i){let r=-1e9;for(const a of i)r=Math.max(r,a.n[0]*s[0]+a.n[1]*s[1]+a.n[2]*s[2]-a.w);return Math.max(0,r)}return Math.hypot(...[0,1,2].map(r=>Math.max(0,Math.abs(s[r])-t[r])))}const H1={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1]},Ss={slop:.004,deep:.05,small:.12,give:.004},$u=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function G1({S:n,C:e,phys:t,mut:i,ev:s}){const[r,a,l]=e.size,c=.4;let o=new Map(e.statics.map(D=>[D.id,D]));const f=()=>{o=new Map(e.statics.map(D=>[D.id,D]))},h=D=>D.kind==="wall"?H1[D.side]:D.kind==="floor"?[0,1,0]:D.kind==="ceil"?[0,-1,0]:null,d=D=>D.side==="W"?0:D.side==="E"?-r:D.side==="S"?0:D.side==="N"?-l:D.kind==="floor"?0:-a,p=D=>D&&D.kind!=="note"&&!(D.kind==="glass"&&(n.windows.get(D.id)||{}).broken)&&!(D.kind==="door"&&(n.doors.get(D.door)||{}).open>.5),u=(D,Y,O,K,ne,te)=>D==="W"?[-te,0,K,ne,Y,O]:D==="E"?[r,r+te,K,ne,Y,O]:D==="S"?[Y,O,K,ne,-te,0]:[Y,O,K,ne,l,l+te],_=(D,Y)=>D[0]>=Y[0]&&D[0]<=Y[1]&&D[1]>=Y[2]&&D[1]<=Y[3]&&D[2]>=Y[4]&&D[2]<=Y[5],g=D=>D[0]>=0&&D[0]<=r&&D[1]>=0&&D[1]<=a&&D[2]>=0&&D[2]<=l;function m(D,Y=!1){if(g(D))return!0;for(const O of e.voids||[])if(D[0]>O.x0-.02&&D[0]<O.x1+.02&&D[1]>O.y0-.02&&D[1]<O.y1+.02&&D[2]>O.z0-.02&&D[2]<O.z1+.02)return!0;for(const O of e.openNiches||[])if(D[0]>O.x0-.02&&D[0]<O.x1+.02&&D[1]>O.y0-.02&&D[1]<O.y1+.02&&D[2]>O.z0-.02&&D[2]<O.z1+.02)return!0;for(const O of e.portals){const K=n.doors.get(O.id);if(!(Y&&K&&K.open<=.5&&!K.cut)&&_(D,u(O.side,O.a0,O.a1,O.y0-.05,O.y1+.3,c+1.6)))return!0}for(const O of n.windows.values())if(O.broken&&_(D,u(O.side,O.a0,O.a1,O.y0,O.y1,9)))return!0;for(const O of e.hatches)if((n.hatchOpen.get(O.id)||0)>0&&D[0]>O.x0&&D[0]<O.x1&&D[2]>O.z0&&D[2]<O.z1&&D[1]<.05)return!0;return!1}function S(D,Y=p,O=null,K=null){const ne=[0,0,0];for(let te=0;te<8;te++){let Pe=null,le=Ss.slop;for(const be of D){const ye=[be.p[0]+ne[0],be.p[1]+ne[1],be.p[2]+ne[2]];for(const ge of t.overlaps(be.id,ye,be.q,Ne=>Y(o.get(Ne)))){const Ne=o.get(ge.id),fe=h(Ne);let Ue=ge.n,Oe=ge.depth;if(fe&&(Oe>Ss.small||$u(Ue,fe)<-.2)){Ue=fe,Oe=0;const We=d(Ne);for(const Xe of t.pointsAt(be.id,ye,be.q))Oe=Math.max(Oe,We-$u(fe,Xe))}Oe>le&&(le=Oe,Pe=Ue)}if(O&&t.bodyOverlaps)for(const ge of t.bodyOverlaps(be.id,ye,be.q,O)){const Ne=ge.depth-(K&&K.get(ge.id)||0)-Ss.give;Ne>le&&(le=Ne,Pe=ge.n)}}if(!Pe)break;for(let be=0;be<3;be++)ne[be]+=Pe[be]*(le+.001)}return ne}function C(D,Y,O=null){let K=0;for(const ne of D){for(const te of t.overlaps(ne.id,ne.p,ne.q,Pe=>p(o.get(Pe))))K=Math.max(K,te.depth);if(Y&&t.bodyOverlaps)for(const te of t.bodyOverlaps(ne.id,ne.p,ne.q,Y))K=Math.max(K,te.depth-(O&&O.get(te.id)||0)-Ss.give)}return K}function v(D,Y){const O=D[0];if(m(O.p,Y))return[0,0,0];const K={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};for(const te of D)for(const Pe of t.pointsAt(te.id,te.p,te.q))for(let le=0;le<3;le++)K.lo[le]=Math.min(K.lo[le],Pe[le]),K.hi[le]=Math.max(K.hi[le],Pe[le]);const ne=[r,a,l];return[0,1,2].map(te=>K.hi[te]-K.lo[te]>=ne[te]?ne[te]/2-(K.lo[te]+K.hi[te])/2:K.lo[te]<.003?.003-K.lo[te]:K.hi[te]>ne[te]-.003?ne[te]-.003-K.hi[te]:0)}const w=D=>D.filter(Y=>t.has(Y)).map(Y=>{const O=t.pose(Y);return{id:Y,p:O.p,q:O.q}}),E=(D,Y)=>D.map(O=>({...O,p:O.p.map((K,ne)=>K+Y[ne])})),M=(D,Y)=>D.map((O,K)=>O+Y[K]);let A={id:null,cur:new Map};function z(D,Y){if(i.has("noeject"))return Y;const O=w(D),K=O[0],ne=E(O,[0,1,2].map(We=>Y[We]-K.p[We]));let te=null;if(!i.has("ghostplate")&&t.bodyOverlaps){const We=Ze=>!D.includes(Ze),Xe=new Map;for(const Ze of O)for(const ht of t.bodyOverlaps(Ze.id,Ze.p,Ze.q,We))Xe.set(ht.id,Math.max(Xe.get(ht.id)||0,ht.depth));if(A.id!==K.id)A={id:K.id,cur:new Map(Xe),stuck:new Map};else for(const[Ze,ht]of A.cur)A.cur.set(Ze,Math.min(ht,Xe.get(Ze)||0));for(const[Ze,ht]of A.stuck)ht<=1?A.stuck.delete(Ze):A.stuck.set(Ze,ht-1);for(const[Ze,ht]of Xe)ht-(A.cur.get(Ze)||0)>Ss.give&&A.stuck.set(Ze,30);A.stuck.size&&(te=Ze=>A.stuck.has(Ze))}const Pe=A.cur;let le=v(ne,!0);le=M(le,S(E(ne,le),p,te,Pe));const be=[0,1,2].map(We=>Y[We]+le[We]),ye=C(E(ne,le),te,Pe),ge=C(O,te,Pe),Ne=Math.max(Ss.slop*2,ge+1e-4);if(ye<=Ne)return be;let fe=0,Ue=1;const Oe=[0,1,2].map(We=>be[We]-K.p[We]);for(let We=0;We<6;We++){const Xe=(fe+Ue)/2;C(E(O,Oe.map(Ze=>Ze*Xe)),te,Pe)<=Ne?fe=Xe:Ue=Xe}return[0,1,2].map(We=>K.p[We]+Oe[We]*fe)}function I(D,Y){if(i.has("noeject"))return 0;const O=w(D);if(!O.length)return 0;const K=v(O,!1),ne=Math.hypot(...K)>0,te=M(K,S(E(O,K))),Pe=Math.hypot(...te);if(Pe<.002)return 0;for(const le of O)t.setPose(le.id,M(le.p,te),le.q,!1);return(ne||Pe>Ss.deep)&&s("returned",{id:O[0].id,why:Y,d:+Pe.toFixed(3)}),Pe}function B(D){const Y=t.pose(D);if(!Y)return 0;if(!m(Y.p))return 9;const O=t.aabb(D);if(O.x0>0&&O.y0>-.01&&O.z0>0&&O.x1<r&&O.y1<a&&O.z1<l)return 0;let K=0;for(const ne of t.overlaps(D,Y.p,Y.q,te=>{const Pe=o.get(te);return!!Pe&&!!h(Pe)}))K=Math.max(K,ne.depth);return K}return{hold:z,eject:I,depth:B,allowed:m,refresh:f}}const si={cell:.5,gap:.01,t:.012,inset:.07,depth:.28,hull:.1,bolt:.075,mass:9},_r={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1],F:[0,1,0],C:[0,-1,0]},Yu={W:"+x",E:"-x",S:"+z",N:"-z",F:"+y",C:"-y"},V1=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function W1(n){const[e,t,i]=n.size,s=si.cell,r=[],a=new Set([...n.outer||[],...n.windows.map(l=>l.side)]);for(const l of["W","E","S","N","F","C"]){const c="WESN".includes(l),o=l==="W"||l==="E"?i:e,f=c?t:i,h=Math.floor(o/s+1e-6),d=Math.floor(f/s+1e-6),p=new Uint8Array(h*d),u=(g,m,S,C)=>{for(let v=Math.max(0,Math.floor(g/s+.001));v<Math.min(h,Math.ceil(m/s-.001));v++)for(let w=Math.max(0,Math.floor(S/s+.001));w<Math.min(d,Math.ceil(C/s-.001));w++)p[v*d+w]=1},_=g=>l==="W"||l==="E"?[g.z0,g.z1,g.y0,g.y1]:c?[g.x0,g.x1,g.y0,g.y1]:[g.x0,g.x1,g.z0,g.z1];if(c)for(const g of n.holes)g.side===l&&u(g.a0-.13,g.a1+.13,Math.max(0,g.y0-.13),g.y1+.13);for(const g of n.statics){if(["floor","ceil","wall","stub","door","glass","note"].includes(g.kind))continue;({W:g.x0<.12,E:g.x1>e-.12,S:g.z0<.12,N:g.z1>i-.12,F:g.y0<.12,C:g.y1>t-.12})[l]&&u(..._(g))}for(const g of n.parts)if(["monitor","side"].includes(g.kind)){const m={x0:g.p[0]-g.h[0],x1:g.p[0]+g.h[0],y0:g.p[1]-g.h[1],y1:g.p[1]+g.h[1],z0:g.p[2]-g.h[2],z1:g.p[2]+g.h[2]};({W:m.x0<.12,E:m.x1>e-.12,S:m.z0<.12,N:m.z1>i-.12,F:m.y0<.12,C:m.y1>t-.12})[l]&&u(..._(m))}for(const g of n.panels)if(g.face===Yu[l]){const m=l==="W"||l==="E"?[g.z,g.y]:c?[g.x,g.y]:[g.x,g.z];u(m[0]-.24,m[0]+.24,m[1]-.24,m[1]+.24)}if(l==="F")for(const g of n.hatches)u(g.x0-.05,g.x1+.05,g.z0-.05,g.z1+.05);if(l==="C")for(const g of n.fixtures)u(g.x-g.w/2-.05,g.x+g.w/2+.05,g.z-g.l/2-.05,g.z+g.l/2+.05);for(const[g,m]of[[2,2],[2,1],[1,2],[1,1]])for(let S=0;S+g<=h;S++)for(let C=0;C+m<=d;C++){let v=!0;for(let D=0;D<g&&v;D++)for(let Y=0;Y<m;Y++)if(p[(S+D)*d+C+Y]){v=!1;break}if(!v||g===2&&S%2||m===2&&C%2)continue;for(let D=0;D<g;D++)for(let Y=0;Y<m;Y++)p[(S+D)*d+C+Y]=1;const w=S*s,E=(S+g)*s,M=C*s,A=(C+m)*s,z=(w+E)/2,I=(M+A)/2,B={id:`t${l.toLowerCase()}${S}_${C}`,tile:!0,room:n.id,side:l,face:Yu[l],u0:w,u1:E,v0:M,v1:A,depth:l==="C"?.2:si.depth,outer:c&&a.has(l)};if([B.x,B.y,B.z]={W:[0,I,z],E:[e,I,z],S:[z,I,0],N:[z,I,i],F:[z,0,I],C:[z,t,I]}[l],r.push(B),B.outer){const D=_r[l],Y={...B,id:B.id+".hull",hull:!0,tileOf:B.id,depth:si.hull,u0:w+.04,u1:E-.04,v0:M+.04,v1:A-.04};Y.x-=D[0]*B.depth,Y.z-=D[2]*B.depth,r.push(Y)}}}return r}const ar=n=>_r[n.side];function Ps(n,e,t,i=0){const s=_r[n.side],r=[n.x,n.y,n.z],a={},[l,c]=n.side==="W"||n.side==="E"?["z","y"]:"SN".includes(n.side)?["x","y"]:["x","z"];return["x","y","z"].forEach((o,f)=>{if(s[f]){const h=r[f]+s[f]*e,d=r[f]+s[f]*t;a[o+"0"]=Math.min(h,d),a[o+"1"]=Math.max(h,d)}}),a[l+"0"]=n.u0+i,a[l+"1"]=n.u1-i,a[c+"0"]=n.v0+i,a[c+"1"]=n.v1-i,a}const fa=n=>n.hull?Ps(n,-.14,.001):Ps(n,-n.depth,0,.03);function Jo(n,e){const t=_r[n.side],i=[[0,0],[1,0],[1,1],[0,1]][e],s=si.inset,r=i[0]?n.u1-s:n.u0+s,a=i[1]?n.v1-s:n.v0+s,l=n.hull?.012:.02;return{W:[n.x,a,r],E:[n.x,a,r],S:[r,a,n.z],N:[r,a,n.z],F:[r,n.y,a],C:[r,n.y,a]}[n.side].map((o,f)=>o+t[f]*l)}const Zo=n=>{const e=_r[n.side],t=(n.u1-n.u0)/2-si.gap,i=(n.v1-n.v0)/2-si.gap;return e[1]?[t,si.t,i]:e[0]?[si.t,i,t]:[t,i,si.t]};function X1(n,e=!1){if(n.hull)return[];const t=V1(n.id+n.room),i=_r[n.side],s=n.u1-n.u0-.1,r=n.v1-n.v0-.1,a=(n.u0+n.u1)/2,l=(n.v0+n.v1)/2,c=[],o=!i[1],f=(g,m,S)=>({W:[n.x,m,g],E:[n.x,m,g],S:[g,m,n.z],N:[g,m,n.z],F:[g,n.y,m],C:[g,n.y,m]})[n.side].map((C,v)=>C-i[v]*S),h=(g,m,S)=>i[1]?[g,S,m]:i[0]?[S,m,g]:[g,m,S],d=(g,m,S,C,v,w,E,M,A,z,I)=>{const B=f(S,C,v),D=h(w,E,M),Y=w>=E;c.push({part:{id:`${n.id}.${g}`,prefab:n.id,fill:!0,kind:m,shape:I?"hull":"box",poly:I,h:D,p:B,yaw:0,mass:A,free:!1,mat:z},clips:[-1,1].map(O=>f(S+(Y?O*w*.8:0),C+(Y?0:O*E*.8),v-M*.9))})},p=n.depth;d("pad","pad",a,l,p-.035,s/2,r/2,.025,1.2,"pad");const u=(g,m,S,C,v,w,E,M)=>{const A=gd(w,v/2,8),z=E?i[1]?2:1:n.side==="W"||n.side==="E"?2:0,I=D=>z===1?D:z===0?[D[1],D[0],D[2],...D.slice(3)]:[D[0],D[2],D[1],...D.slice(3)],B={faces:A.faces.map(D=>({n:I(D.n),w:D.w,cut:!1,v:z===1?D.v:D.v.map(I).reverse()}))};d(g,"tube",m,S,C,E?w:v/2,E?v/2:w,w,2+v,M,B)};if(e)return c;const _=Math.min(.075,p-.1);return o?(u("tube0",a-s*.3,l,_,r,.04,!0,"copper"),t>.45&&u("tube1",a-s*.3+.13,l,_,r,.028,!0,"steel"),t<.35?d("jbox","jbox",a+s*.18,l+r*.1,_,Math.min(.13,s/4),Math.min(.16,r/4),.05,2.5,"yellow"):d("tray","tray",a+s*.2,l,_,.09,r/2,.025,2,"steelDark")):(d("tray","tray",a,l-r*.22,_,s/2,.08,.02,2,"steelDark"),u("tube0",a,l+r*.2,_,s,.04,!1,t>.5?"copper":"steel"),t<.3&&d("jbox","jbox",a+s*.22,l,Math.min(_+.02,p-.09),.1,.1,.04,2.5,"yellow")),c}const Rs={mass:6,strength:.5,hit:3.4,seat:.4,shards:9,t:.004};function q1({S:n,C:e,room:t,phys:i,ev:s,mut:r,cutter:a}){if(n.screens=new Map,i.kind==="rapier")for(const p of e.screenBoxes||[])n.screens.set(p.id,{id:p.id,side:p.side,p:[(p.x0+p.x1)/2,(p.y0+p.y1)/2,(p.z0+p.z1)/2],broken:!1,v:[0,0,0],n:0});const l=p=>a.jointsOf(p).some(u=>u.kind==="mount"),c=p=>{const u=n.screens.get(p);return!u||l(p)&&!u.broken};function o(p){const u=i.half(p.id),_=[0,1,2].sort((I,B)=>u[I]-u[B]),g=_[0],m=_[2]===1?_[1]:_[2],S=m===1?_[1]:1,C=u[m]*.94,v=u[S]*.9,w=[C*.12,-v*.08],E=[],M={W:1,E:-1,S:1,N:-1}[p.side]||1,A=[],z=Rs.shards;for(let I=0;I<z;I++){const B=(I+.35*Math.sin(I*7.3))/z*Math.PI*2,D=Math.min(C/Math.max(1e-6,Math.abs(Math.cos(B))),v/Math.max(1e-6,Math.abs(Math.sin(B))));A.push([Math.cos(B)*D,Math.sin(B)*D])}for(let I=0;I<z;I++){const B=A[I],D=A[(I+1)%z],Y=[w,B,D],O=(be,ye)=>{const ge=[0,0,0];return ge[m]=be[0],ge[S]=be[1],ge[g]=M*(u[g]+.004)+ye,ge},K=[],ne=be=>{const ye=be[1].map((Oe,We)=>Oe-be[0][We]),ge=be[2].map((Oe,We)=>Oe-be[0][We]),Ne=[ye[1]*ge[2]-ye[2]*ge[1],ye[2]*ge[0]-ye[0]*ge[2],ye[0]*ge[1]-ye[1]*ge[0]],fe=Math.hypot(...Ne)||1,Ue=Ne.map(Oe=>Oe/fe);K.push({n:Ue,w:Ue[0]*be[0][0]+Ue[1]*be[0][1]+Ue[2]*be[0][2],cut:!1,v:be.map(Oe=>[...Oe,0,0])})},te=Y.map(be=>O(be,-.004)),Pe=Y.map(be=>O(be,Rs.t)),le=[...te,...Pe].reduce((be,ye)=>be.map((ge,Ne)=>ge+ye[Ne]/6),[0,0,0]);for(const be of[[...te],[...Pe],...[0,1,2].map(ye=>[te[ye],te[(ye+1)%3],Pe[(ye+1)%3],Pe[ye]])]){const ye=be.slice(),ge=ye[1].map((Oe,We)=>Oe-ye[0][We]),Ne=ye[2].map((Oe,We)=>Oe-ye[0][We]),fe=[ge[1]*Ne[2]-ge[2]*Ne[1],ge[2]*Ne[0]-ge[0]*Ne[2],ge[0]*Ne[1]-ge[1]*Ne[0]],Ue=ye[0].map((Oe,We)=>Oe-le[We]);fe[0]*Ue[0]+fe[1]*Ue[1]+fe[2]*Ue[2]<0&&ye.reverse(),ne(ye)}E.push({faces:K})}return E}function f(p,u=[0,0,0]){const _=n.screens.get(p);if(!_||_.broken||r.has("noshatter"))return!1;_.broken=!0;const g=i.pose(p),m=a.addShards(p,o(_),g,u,`${p}.glass`);return s("shatter",{id:p,shards:m}),!0}function h(){for(const[p,u]of n.screens){if(!i.has(p))continue;const _=i.pose(p),g=Math.hypot(_.v[0]-u.v[0],_.v[1]-u.v[1],_.v[2]-u.v[2]),m=u.v;if(u.v=_.v.slice(),u.calm>0){u.calm--;continue}n.held!==p&&!l(p)&&g>Rs.hit&&f(p,m)}}function d(p){const u=n.screens.get(p);if(!u||l(p))return!1;const _=i.pose(p);if(Math.hypot(..._.p.map((S,C)=>S-u.p[C]))>Rs.seat)return!1;i.setPose(p,u.p,[0,0,0,1],!1);const g={id:`mount:${p}.${++u.n}`,prefab:p,a:p,b:"world",at:u.p.slice(),la:[0,0,0],strength:Rs.strength,kind:"mount"};n.joints.set(g.id,g),i.joint(g.id,g.a,"world",g.at);const m={...g,id:`mount:${p}.h${u.n}`,kind:"hook"};return n.joints.set(m.id,m),i.joint(m.id,m.a,"world",m.at),s("monitor_seat",{id:p,works:!u.broken}),!0}return{mounted:l,on:c,shatter:f,step:h,seat:d,calm:p=>{const u=n.screens.get(p);u&&(u.calm=3)},snapshot:()=>[...n.screens].map(([p,u])=>[p,u.broken,u.n]),restore:p=>{for(const[u,_,g]of p||[]){const m=n.screens.get(u);m&&(m.broken=_,m.n=g)}}}}const Pi=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),zi=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function Ds(n,e){if(n.length<3)return n.slice();const t=n[0],i=n[n.length-1],s=zi(t,i);let r=0,a=0;for(let l=1;l<n.length-1;l++){const c=s<1e-6?zi(n[l],t):Math.abs(Pi(t,i,n[l]))/s;c>r&&(r=c,a=l)}return r<=e?[t,i]:[...Ds(n.slice(0,a+1),e).slice(0,-1),...Ds(n.slice(a),e)]}function $1(n,e,t){let i=0,s=0;for(let r=1;r<n.length;r++){const a=zi(n[r],n[0]);a>s&&(s=a,i=r)}for(let r=e;;r*=1.35){const a=[...Ds(n.slice(0,i+1),r).slice(0,-1),...Ds([...n.slice(i),n[0]],r).slice(0,-1)];if(a.length<=t||r>1)return a}}const vd=(n,e,t,i)=>{const s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],a=s[0]*r[1]-s[1]*r[0];if(Math.abs(a)<1e-12)return null;const l=[t[0]-n[0],t[1]-n[1]],c=(l[0]*r[1]-l[1]*r[0])/a,o=(l[0]*s[1]-l[1]*s[0])/a;return c>1e-9&&c<1-1e-9&&o>1e-9&&o<1-1e-9?{t:c,u:o,p:[n[0]+s[0]*c,n[1]+s[1]*c]}:null},vi=n=>{let e=0;for(let t=0;t<n.length;t++){const i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-i[1]*s[0]}return e/2},_d=n=>{for(let e=0;e<n.length;e++)for(let t=e+2;t<n.length;t++)if(!(e===0&&t===n.length-1)&&vd(n[e],n[(e+1)%n.length],n[t],n[(t+1)%n.length]))return!1;return!0},hi={tol:.014,straight:.025,close:.08,minArea:.0036,minLen:.28,max:10,flat:.1};function Y1(n){const e=n.length,t=n.slice(1).reduce((r,a,l)=>r+zi(a,n[l]),0);for(let r=0;r<e-1;r++)for(let a=r+2;a<e-1;a++){const l=vd(n[r],n[r+1],n[a],n[a+1]);if(!l)continue;const c=[l.p,...n.slice(r+1,a+1)];if(Math.abs(vi(c))>hi.minArea)return Ku(c)}if(t>hi.minLen&&zi(n[0],n[e-1])<Math.max(.05,Math.min(hi.close,t*.12))&&Math.abs(vi(n))>hi.minArea)return Ku(n);let i=hi.tol,s=Ds(n,i);if(Ds(n,Math.max(hi.straight,t*.035)).length===2)return{kind:"line",pts:[n[0],n[e-1]]};for(;s.length>hi.max;)i*=1.35,s=Ds(n,i);return{kind:"open",pts:s}}function Ku(n){let e=$1(n,hi.tol,hi.max);if(e=e.filter((r,a)=>zi(r,e[(a+1)%e.length])>.02),e.length<3||Math.abs(vi(e))<hi.minArea||!_d(e))return{kind:"bad",pts:e,why:"контур"};const t=Math.sqrt(Math.abs(vi(n)/vi(e))),i=e.reduce((r,a)=>[r[0]+a[0]/e.length,r[1]+a[1]/e.length],[0,0]),s=e.map(r=>[i[0]+(r[0]-i[0])*t,i[1]+(r[1]-i[1])*t]);return{kind:"loop",pts:vi(s)<0?s.reverse():s}}function K1(n){const t=(d,p)=>{const u=zi(d,p)||1;return[(p[0]-d[0])/u,(p[1]-d[1])/u]},i=n.length,s=t(n[1],n[0]),r=t(n[i-2],n[i-1]),a=[[n[0][0]+s[0]*12,n[0][1]+s[1]*12],...n,[n[i-1][0]+r[0]*12,n[i-1][1]+r[1]*12]],l=a.slice(1).map(()=>!0);let c=Math.atan2(r[1],r[0]),o=Math.atan2(s[1],s[0]);for(;o<=c+1e-6;)o+=Math.PI*2;const f=n.reduce((d,p)=>[d[0]+p[0]/i,d[1]+p[1]/i],[0,0]),h=Math.max(1,Math.ceil((o-c)/.8));for(let d=1;d<h;d++){const p=c+(o-c)*d/h;a.push([f[0]+Math.cos(p)*12*1.4,f[1]+Math.sin(p)*12*1.4]),l.push(!1)}return l.push(!1),_d(a)&&vi(a)>0?{pts:a,real:l}:null}function J1(n,e){const t=n.length,i=[...Array(t).keys()],s=[],r=(c,o)=>o===(c+1)%t?e[c]:!1;let a=0;for(;i.length>3&&a++<400;){let c=-1,o=-1;for(let f=0;f<i.length;f++){const h=n[i[(f+i.length-1)%i.length]],d=n[i[f]],p=n[i[(f+1)%i.length]],u=Pi(h,d,p);if(u<=1e-12||i.some(m=>{const S=n[m];return S!==h&&S!==d&&S!==p&&Pi(h,d,S)>=-1e-12&&Pi(d,p,S)>=-1e-12&&Pi(p,h,S)>=-1e-12}))continue;const _=zi(h,d)+zi(d,p)+zi(p,h),g=u/(_*_);g>o&&(o=g,c=f)}if(c<0)return null;s.push([i[(c+i.length-1)%i.length],i[c],i[(c+1)%i.length]]),i.splice(c,1)}s.push(i.slice());let l=s;for(let c=!0;c;){c=!1;for(let o=0;o<l.length&&!c;o++)for(let f=o+1;f<l.length&&!c;f++)for(let h=0;h<l[o].length&&!c;h++){const d=l[o][h],p=l[o][(h+1)%l[o].length],u=l[f].findIndex((S,C)=>S===p&&l[f][(C+1)%l[f].length]===d);if(u<0)continue;const _=[...l[o].slice(h+1),...l[o].slice(0,h+1)],g=[...l[f].slice(u+1),...l[f].slice(0,u+1)],m=[..._.slice(0,-1),...g.slice(0,-1)];m.every((S,C)=>Pi(n[S],n[m[(C+1)%m.length]],n[m[(C+2)%m.length]])>-1e-9)&&(l=l.filter((S,C)=>C!==o&&C!==f),l.push(m),c=!0)}}return l.map(c=>({pts:c.map(o=>n[o]),real:c.map((o,f)=>r(o,c[(f+1)%c.length]))}))}function jo(n,e){const t=Un(Math.abs(n[1])<.9?Tn([0,1,0],n):[1,0,0]),i=Tn(n,t);return{n,o:e,e:t,g:i,to2:s=>{const r=Ot(s,e);return[xt(r,t),xt(r,i)]},to3:s=>[0,1,2].map(r=>e[r]+t[r]*s[0]+i[r]*s[1])}}function Z1(n,e,t,i){const s=(c,o)=>{const f=Un(Ot(e.to3(o),e.to3(c))),h=Tn(f,e.n);return{n:h,w:xt(h,e.to3(c))}},r=[];let a=n.slice();for(const c of t){const o=c.pts.map((h,d)=>({...s(h,c.pts[(d+1)%c.pts.length]),real:c.real[d]}));for(const h of n){let d=h;for(const p of o)if(d=Is(d,p.n,p.w-(p.real?i/2:0),1,p.real),!d)break;d&&r.push(d)}const f=[];for(const h of a){let d=h;for(const p of o){const u=p.w+(p.real?i/2:0),_=Is(d,p.n,u,-1,p.real);if(_&&f.push(_),d=Is(d,p.n,u,1,p.real),!d)break}}a=f}const l=c=>c.filter(o=>Ri(o).volume>2e-7);return{inside:l(r),outside:l(a)}}function j1(n,e){to(n.faces.length);for(const t of n.faces)for(const i of e.faces){if(xt(t.n,i.n)>-.9999||Math.abs(t.w+i.w)>2e-4)continue;const s=jo(t.n,t.v[0]);let r=t.v.map(l=>s.to2(l)),a=i.v.map(l=>s.to2(l));vi(r)<0&&r.reverse(),vi(a)<0&&a.reverse();for(let l=0;l<a.length&&r.length;l++){const c=a[l],o=a[(l+1)%a.length],f=[];for(let h=0;h<r.length;h++){const d=r[h],p=r[(h+1)%r.length],u=Pi(c,o,d),_=Pi(c,o,p);if(u>=0&&f.push(d),u>0&&_<0||u<0&&_>0){const g=u/(u-_);f.push([d[0]+(p[0]-d[0])*g,d[1]+(p[1]-d[1])*g])}}r=f}if(r.length>=3&&Math.abs(vi(r))>2e-6)return!0}return!1}function Do(n){const e=n.map((i,s)=>s),t=[];for(;e.length;){const i=[e.shift()];for(let s=0;s<i.length;s++)for(let r=e.length-1;r>=0;r--)j1(n[i[s]],n[e[r]])&&i.push(...e.splice(r,1));t.push(i.map(s=>n[s]))}return t}function Ju(n,e,t,i){const s=[];for(const r of n){const a=r.faces.find(f=>xt(f.n,e.n)>.999&&Math.abs(f.w-xt(e.n,e.o))<.01);if(!a)continue;let l=a.v.map(f=>e.to2(f));vi(l)<0&&(l=l.reverse());let c=0,o=1;for(let f=0;f<l.length;f++){const h=l[f],d=l[(f+1)%l.length],p=Pi(h,d,t),u=Pi(h,d,i);if(p<0&&u<0){c=2;break}p<0?c=Math.max(c,p/(p-u)):u<0&&(o=Math.min(o,p/(p-u)))}if(o-c>1e-4){const f=h=>e.to3([t[0]+(i[0]-t[0])*h,t[1]+(i[1]-t[1])*h]);s.push([f(c),f(o)])}}return s}const Ut={work:6e4,ms:60,cellsMax:48,cellCost:.3,cap:40,minSpan:.04,minVol:2e-5,kerf:.008,sweep:1.6,beam:.03,near:.1,need:.4,face:.4,deep:2.5,grace:.4,weld:.9,weldGap:.03,weldReach:.3,wallReach:.14,snap:.4,calm:20},tc=new Set(["top","leg","plank","sheet","crate","crateL","plate","leaf","side","pallet","rod","door","pad","tube","tray","grille","outersheet","flight"]),Q1={hinge:.075,rivet:.06,weld:.09,dowel:.065,seam:.045,rail:.1,clip:.06,mount:.07},us=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Ti=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Ii=n=>[-n[0],-n[1],-n[2],n[3]],wn=(n,e)=>Wt(Ii(n.q),Ot(e,n.p)),ln=(n,e)=>us(Wt(n.q,e),n.p),di=n=>+n.toFixed(5),nc=n=>n.cells?{c:n.cells.map(nc)}:n.faces.map(e=>[e.n.map(di),di(e.w),e.cut?1:0,e.v.map(t=>t.map(di))]),ic=n=>n.c?$i(n.c.map(ic)):{faces:n.map(([e,t,i,s])=>({n:e,w:t,cut:!!i,v:s}))};function e_({S:n,C:e,phys:t,ev:i,mut:s,cap:r=Ut.cap,onSplit:a=()=>{},onMerge:l=()=>{},onBorn:c=()=>{},onWeld:o=()=>{}}){Object.assign(n,{pieces:new Map,merged:[],split:[],splitN:0,weldN:0,stroke:null,weld:null,beads:new Map});const f=t.kind==="rapier",h=new Map,d=T=>{const k=n.pieces.get(T);if(k)return k.poly;if(!h.has(T)){const P=t.half(T),Z=e.parts.find(V=>V.id===T);h.set(T,Z&&Z.poly?Z.poly:Z&&Z.shape==="cyl"?gd(P[0],P[1]):Wu(P))}return h.get(T)},p=T=>n.pieces.get(T)||null,u=T=>f&&t.has(T)&&T!==n.held&&tc.has(n.partKind.get(T)),_=T=>T.la&&t.has(T.a)?ln(t.pose(T.a),T.la):T.at,g=T=>[...n.joints.values()].filter(k=>k.a===T||k.b===T),m=T=>T.id.startsWith("weld:")?"seam":T.kind;function S(T){const k=n.beads.get(T.id);if(k&&t.has(k.a)){const P=t.pose(k.a);return k.pts.map(Z=>ln(P,Z))}return[_(T)]}const C=(T,k)=>{let P=null,Z=1;for(const V of g(T)){if(V.kind==="hook")continue;const xe=s.has("anyjoint")&&V.kind==="hinge"?9:Q1[m(V)]||Ut.near;for(const pe of S(V)){const Q=an(Ot(pe,k))/xe;Q<Z&&(Z=Q,P=V)}}return P},v=(T,k)=>((!n.refused||n.t-n.refused.t>.8||n.refused.why!==k)&&i("cut_refused",{id:T,why:k}),n.refused={t:n.t,why:k,id:T},null),w=typeof performance<"u"?()=>performance.now():()=>Date.now();let E=!1,M=0;function A(T,k,P,Z){if(E)return P();E=!0;const V=w(),xe=s.has("nocutcap");Fn.n=0,Fn.max=xe?1/0:Ut.work,Fn.until=xe?1/0:V+Ut.ms;try{if(s.has("cutfault")&&k!=="plan"&&k!=="weld"&&++M%7===0)throw new Error("проба: сбой в резе");return P()}catch(pe){if(pe&&pe.heavy)return k!=="plan"&&k!=="weld"&&v(T,"сложно"),Z("сложно");if(s.has("nocutcatch"))throw pe;return i("cut_error",{id:T,what:k,msg:String(pe&&pe.message||pe).slice(0,160)}),typeof console<"u"&&console.warn("[freecut]",k,T,pe),k!=="plan"&&k!=="weld"&&v(T,"сбой"),Z("сбой")}finally{E=!1;const pe=w()-V;Fn.peak=Math.max(Fn.peak,Fn.n),n.work={what:k,id:T,n:Fn.n,ms:pe},Fn.max=1/0,Fn.until=1/0}}const z=(T,k,P={})=>{n.last={what:T,id:k,t:n.t,...P,n:n.work?n.work.n:0,ms:n.work?+n.work.ms.toFixed(1):0}};function I(T){for(const k of g(T))t.unjoint(k.id),n.joints.delete(k.id),n.beads.delete(k.id);if(n.pieces.delete(T))for(const k of n.pieces.values())k.mate&&k.mate.id===T&&(k.mate=null);n.partKind.delete(T),n.partSm.delete(T),h.delete(T),n.stroke&&n.stroke.id===T&&(n.stroke=null)}function B(T){let k=0,P=null;for(const Z of T.faces)k+=Z.len,(!P||Z.len>P.len)&&(P=Z);return P&&P.len>=k*.7?P:null}function D(T){let k=Ot(T.p1,T.p0);an(k)<.02&&(k=T.right);const P=B(T),Z=P?Ti(P.n,-1):T.d,V=Tn(k,Z),xe=Ti(us(T.p0,T.p1),.5),pe=an(V)>1e-4?Un(V):Un(Tn(T.right,Z)),Q=Un(Ot(k,Ti(Z,xt(k,Z))));return{n:pe,w:xt(pe,xe),e:Q,d:Z}}function Y(T){const{n:k,w:P,e:Z,d:V}=D(T),xe=d(T.id),pe=Io(xe,k,P,Z);if(!pe||pe[1]-pe[0]<1e-4)return{ok:!1,cover:0};const Q=Math.min(xt(Z,T.p0),xt(Z,T.p1))-Ut.beam,Te=Math.max(xt(Z,T.p0),xt(Z,T.p1))+Ut.beam,Ye=pe[1]-pe[0],ke=rt=>Math.max(0,Math.min(1,(Math.min(Te,rt[1])-Math.max(Q,rt[0]))/(rt[1]-rt[0])));let He=ke(pe);if(He>=Ut.face)for(const rt of T.ns){const Bt=Io(xe,k,P,Z,en=>xt(rt,en.n)>.999);Bt&&Bt[1]-Bt[0]>.02&&(He=Math.max(He,ke(Bt)))}const Ge=Io(xe,k,P,V),Le=!!Ge&&Ge[1]-Ge[0]>Ut.deep*Ye,at=O(T,xe,Z,Q,Te);return at&&!s.has("wholesec")?(He=Math.max(He,ke(at.span)),{ok:He>=Ut.need&&!Le,cover:Le?0:He,lim:at.many?{e:Z,a:at.span[0]-.004,b:at.span[1]+.004}:null}):{ok:He>=Ut.need&&!Le,cover:Le?0:He}}function O(T,k,P,Z,V){const xe=B(T);if(!xe||!xe.pts.length)return null;const pe=jo(xe.n,xe.pts[0]),Q=pe.to2(T.p0),Te=pe.to2(T.p1),Ye=Math.hypot(Te[0]-Q[0],Te[1]-Q[1]);if(Ye<.02)return null;const ke=[(Te[0]-Q[0])/Ye,(Te[1]-Q[1])/Ye],He=6,Ge=[Q[0]-ke[0]*He,Q[1]-ke[1]*He],Le=[Te[0]+ke[0]*He,Te[1]+ke[1]*He],at=Ju(ti(k),pe,Ge,Le).map(([Ht,tt])=>{const Kt=xt(P,Ht),bt=xt(P,tt);return Kt<bt?[Kt,bt]:[bt,Kt]}).sort((Ht,tt)=>Ht[0]-tt[0]),rt=[];for(const Ht of at){const tt=rt[rt.length-1];tt&&Ht[0]<=tt[1]+.003?tt[1]=Math.max(tt[1],Ht[1]):rt.push(Ht.slice())}if(!rt.length)return null;const Bt=Ht=>Math.min(V,Ht[1])-Math.max(Z,Ht[0]),en=rt.reduce((Ht,tt)=>Bt(tt)>Bt(Ht)?tt:Ht);return Bt(en)>0?{span:en,many:rt.length>1}:null}const K=T=>A(T.id,"plan",()=>ne(T),k=>({kind:"line",ok:!1,cover:0,why:k,draw:[]}));function ne(T){const k=d(T.id),P=ti(k),Z=()=>{const bt=D(T),mt=Y(T),Xt=mt.lim?$i(ti(k).filter(qt=>ge(qt,bt.n,bt.w,mt.lim))):k;return{kind:"line",ok:mt.ok&&T.t>.15,cover:mt.cover,n:bt.n,w:bt.w,lim:mt.lim,why:"",draw:L1(Xt,bt.n,bt.w).flatMap(qt=>qt.map((rn,yn)=>[rn,qt[(yn+1)%qt.length]]))}},V=B(T);if(!V||V.pts.length<3||s.has("oneplane"))return Z();const xe=jo(V.n,V.pts[0]),pe=V.pts.map(xe.to2),Q=Y1(pe);if(Q.kind==="line")return Z();const Te=Xu(k,xe.n),Ye=Te[1]-Te[0],ke=bt=>bt.flatMap(([mt,Xt])=>Ju(P,xe,mt,Xt));if(Q.kind==="bad")return{kind:"bad",ok:!1,cover:.3,why:"контур",F:xe,draw:ke(pe.slice(1).map((bt,mt)=>[pe[mt],bt]))};if(Q.kind==="loop"){const bt=Q.pts,mt=bt.map((qt,rn)=>[qt,bt[(rn+1)%bt.length]]),Xt=Ye<=hi.flat||s.has("deephole");return{kind:"loop",ok:Xt&&T.t>.15,cover:1,why:Xt?"":"объёмная",F:xe,pts:bt,real:bt.map(()=>!0),draw:ke(mt)}}const He=K1(Q.pts),Ge=Q.pts,Le=Ge.length,at=(bt,mt)=>[mt[0]+(mt[0]-bt[0])/(Math.hypot(mt[0]-bt[0],mt[1]-bt[1])||1)*6,mt[1]+(mt[1]-bt[1])/(Math.hypot(mt[0]-bt[0],mt[1]-bt[1])||1)*6],rt=ke(Ge.slice(1).map((bt,mt)=>[Ge[mt],bt])),Bt=ke([[Ge[0],at(Ge[1],Ge[0])],[Ge[Le-1],at(Ge[Le-2],Ge[Le-1])]]),en=bt=>bt.reduce((mt,[Xt,qt])=>mt+an(Ot(Xt,qt)),0),Ht=en(rt),tt=en(Bt),Kt=Ht/(Ht+tt||1);return{kind:"open",ok:!!He&&Kt>=Ut.need&&T.t>.15,cover:He?Kt:.2,why:He?"":"контур",F:xe,pts:He&&He.pts,real:He&&He.real,draw:[...rt,...Bt]}}function te(T,k,P,Z){const V=t.pose(T.id),xe=wn(V,T.at),pe=wn(V,k);let Q=n.stroke;if(Q&&Q.id!==T.id&&n.firing&&t.has(Q.id)){if(Q.ok||Q.faces.reduce((Le,at)=>Le+at.len,0)>.1)return Q.seen=n.t,Q.prog;n.stroke=Q=null}Q&&(Q.id!==T.id||!n.firing&&n.t-Q.seen>Ut.grace)&&(Pe(),Q=null),Q||(Q=n.stroke={id:T.id,p0:xe,p1:xe,d:Wt(Ii(V.q),P),right:Wt(Ii(V.q),Un(Tn(P,Math.abs(P[1])>.98?[1,0,0]:[0,1,0]))),t:0,cover:0,prog:0,path:[xe],ns:[],faces:[],ok:!1});let Te=null;if(T.n){const Le=Wt(Ii(V.q),T.n),at=xt(Le,xe);Te=Q.faces.find(rt=>xt(rt.n,Le)>.999&&Math.abs(rt.w-at)<.01),Te||(Te={n:Le,w:at,len:0,pts:[]},Q.faces.push(Te)),Q.ns.some(rt=>xt(rt,Le)>.999)||Q.ns.push(Le)}Q.t+=Z,Q.seen=n.t;const Ye=Ot(xe,Q.p1),ke=an(Ye),He=Q.p1;if(ke>1e-5&&(Q.p1=us(Q.p1,Ti(Ye,Math.min(1,Ut.sweep*Z/ke)))),Te){Te.len+=an(Ot(Q.p1,He))+1e-6;const Le=us(Q.p1,Ti(Te.n,Te.w-xt(Te.n,Q.p1))),at=Te.pts[Te.pts.length-1];(!at||an(Ot(Le,at))>.012)&&(Te.pts.push(Le),Te.pts.length>400&&Te.pts.shift())}an(Ot(Q.p1,Q.path[Q.path.length-1]))>.012&&Q.path.length<400&&(Q.path.push(Q.p1),Q.plan=null),Q.d=Un(Ot(Ti(us(Q.p0,Q.p1),.5),pe));const Ge=Q.plan&&Q.path.length>2&&Q.t>.4?Q.plan:Q.plan=K(Q);return Q.ok=Ge.ok,Q.cover=Ge.cover,Q.why=Ge.why,Q.kind=Ge.kind,Q.prog=Math.min(1,Ge.cover/Ut.need,Q.t/.15),Q.path.length<=2&&(Q.plan=null),s.has("autocut")&&Q.ok&&Q.cover>.9&&Pe(),Q.prog}function Pe(){const T=n.stroke;if(n.stroke=null,!T||!t.has(T.id))return;const k=K(T),P=k.pts?k.pts.length:2,Z=ti(d(T.id)).length,V={line:"рез прямой",open:"рез ломаной",loop:"вырез",bad:"рез"}[k.kind]||"рез";if(!k.ok){k.why&&v(T.id,k.why),i("cut_short",{id:T.id,cover:+k.cover.toFixed(2),how:k.kind,why:k.why||""}),z(V,T.id,{pts:P,cells:Z,out:"мало"+(k.why?" ("+k.why+")":"")});return}const xe=k.kind==="line"?ye(T.id,k.n,k.w,k.lim):Ue(T.id,k.F,k.pts,k.real,k.kind);z(V,T.id,{pts:P,cells:Z,out:xe?xe.length+" куск.":"отказ «"+(n.refused&&n.refused.t===n.t&&n.refused.why||"?")+"»"})}function le(){const T=n.stroke;if(!T||!t.has(T.id)||s.has("nopreview"))return null;const k=K(T);return{id:T.id,ok:k.ok,kind:k.kind,n:k.n,w:k.w,plan:k.draw,F:k.F,pts:k.pts}}function be(){n.stroke&&(!t.has(n.stroke.id)||!n.firing&&n.t-n.stroke.seen>.05)&&Pe(),n.weld&&n.t-n.weld.seen>Ut.grace&&(n.weld=null)}const ye=(T,k,P,Z=null)=>A(T,"split",()=>fe(T,k,P,Z),()=>null),ge=(T,k,P,Z)=>{const V=Io(T,Un(k),P,Z.e);return!!V&&V[1]>Z.a&&V[0]<Z.b};function Ne(T,k,P,Z){const V=Un(k),xe=Ut.kerf/2,pe=[],Q=[],Te=[];for(const Ge of d(T).cells){if(!ge(Ge,V,P,Z)){Te.push([Ge,xt(V,Ri(Ge).center)-P<=0?0:1]);continue}const Le=Is(Ge,V,P-xe,1),at=Is(Ge,V,P+xe,-1);Le&&pe.push([Le,0]),at&&Q.push([at,1])}if(!pe.length||!Q.length)return v(T,"мелко");const Ye=[...pe,...Q,...Te],ke=new Map(Ye),He=Do(Ye.map(Ge=>Ge[0])).map(Ge=>({poly:$i(Ge),side:Ge.filter(Le=>ke.get(Le)).length*2>Ge.length?1:0}));return!s.has("nomin")&&He.some(Ge=>Ri(Ge.poly).volume<Ut.minVol)?v(T,"мелко"):ht(T,He,He.length>1?Ge=>xt(V,Ge)-P<=0?0:1:null)}function fe(T,k,P,Z){if(!u(T))return null;if(Z&&d(T).cells)return Ne(T,k,P,Z);const V=C1(d(T),k,P,Ut.kerf);if(!V)return v(T,"мелко");if(!s.has("nomin"))for(const Q of V){const Te=Xu(Q,Un(k));if(Ri(Q).volume<Ut.minVol||Te[1]-Te[0]<Ut.minSpan)return v(T,"мелко")}const xe=Un(k),pe=V.flatMap((Q,Te)=>(Q.cells?Do(Q.cells).map($i):[Q]).map(Ye=>({poly:Ye,side:Te})));return ht(T,pe,Q=>xt(xe,Q)-P<=0?0:1)}const Ue=(T,k,P,Z,V)=>A(T,"contour",()=>Oe(T,k,P,Z,V),()=>null);function Oe(T,k,P,Z,V){if(!u(T))return null;const xe=J1(P,Z);if(!xe)return v(T,"контур");const pe=ti(d(T)),Q=Z1(pe,k,xe,Ut.kerf);if(!Q.inside.length||!Q.outside.length)return v(T,"мелко");const Te=[...Do(Q.outside).map(Ge=>({poly:$i(Ge),side:0})),...Do(Q.inside).map(Ge=>({poly:$i(Ge),side:1}))],Ye=Te.filter(Ge=>Ri(Ge.poly).volume<Ut.minVol),ke=Te.filter(Ge=>!Ye.includes(Ge));if(ke.length<2||!ke.some(Ge=>Ge.side)||!ke.some(Ge=>!Ge.side))return v(T,"мелко");const He=ht(T,ke,null,V);if(He&&V==="loop")for(let Ge=0;Ge<He.length;Ge++)ke[Ge].side&&!g(He[Ge]).length&&t.velocity(He[Ge],Ti(Wt(t.pose(He[Ge]).q,k.n),.9));return He}const We=()=>[...n.pieces.values()].reduce((T,k)=>T+ti(k.poly).length,0),Xe=T=>1+(ti(T).length-1)*(s.has("cellcost")?1:Ut.cellCost),Ze=()=>[...n.pieces.values()].reduce((T,k)=>T+Xe(k.poly),0);function ht(T,k,P,Z="line"){const V=n.pieces.get(T),xe=V?Xe(V.poly):0,pe=k.reduce((tt,Kt)=>tt+Xe(Kt.poly),0)-xe;if(!s.has("nocutcap")&&k.some(tt=>ti(tt.poly).length>Ut.cellsMax))return v(T,"сложно");if(!s.has("nocap")){for(;Ze()+pe>r+1e-9&&ot(T););if(Ze()+pe>r+1e-9)return v(T,"много кусков")}if(n.carry&&n.carry.has(T))return v(T,"в руках");const Q=k.map(tt=>Ri(tt.poly)),Te=Q.reduce((tt,Kt)=>tt+Kt.volume,0),Ye=t.pose(T),ke=t.mass(T)||1,He=n.partSm.get(T)??.3,Ge=n.partKind.get(T),Le=V||{root:T,mat:(e.parts.find(tt=>tt.id===T)||{}).mat||"steel",prefab:(e.parts.find(tt=>tt.id===T)||{}).prefab||""},at=g(T).map(tt=>({j:tt,l:wn(Ye,_(tt)),at:_(tt)}));for(const{j:tt}of at)t.unjoint(tt.id);t.remove(T),V?n.pieces.delete(T):n.split.push(T),n.partKind.delete(T),n.partSm.delete(T),h.delete(T);for(const tt of n.pieces.values())tt.mate&&tt.mate.id===T&&(tt.mate=null);const rt=k.map((tt,Kt)=>{const bt=Q[Kt].center,mt=`${Le.root}#${++n.splitN}`,Xt=Zl(tt.poly,bt),qt=ln(Ye,bt),rn=Q[Kt].volume/Te,yn={id:mt,root:Le.root,prefab:Le.prefab,mat:Le.mat,kind:Ge,poly:Xt,born:n.t,mass:ke*rn,sm:Math.max(.05,He*rn),mate:null};return $e(yn,qt,Ye.q),n.pieces.set(mt,yn),{id:mt,p:qt,c:bt,side:tt.side,poly:tt.poly}}),Bt=rt.find(tt=>tt.side===0),en=rt.find(tt=>tt.side===1);if(Bt&&en)for(const[tt,Kt]of[[Bt,en],[en,Bt]])n.pieces.get(tt.id).mate={id:Kt.id,p:Ot(tt.c,Kt.c),q:[0,0,0,1]};const Ht=tt=>{const Kt=P?rt.filter(mt=>mt.side===P(tt)):rt,bt=mt=>md(tt,mt.poly);return Kt.reduce((mt,Xt)=>bt(Xt)<bt(mt)?Xt:mt,Kt[0]||rt[0])};for(const{j:tt,l:Kt,at:bt}of at){if(s.has("noreassign")){n.joints.delete(tt.id),n.beads.delete(tt.id);continue}const mt=Ht(Kt),Xt={...tt,a:tt.a===T?mt.id:tt.a,b:tt.b===T?mt.id:tt.b,at:bt};Xt.la=wn(t.pose(Xt.a),bt),n.joints.set(tt.id,Xt),t.joint(tt.id,Xt.a,Xt.b,bt,m(Xt)!=="seam");const qt=n.beads.get(tt.id);qt&&qt.a===T&&(qt.pts=qt.pts.map(rn=>wn(t.pose(mt.id),ln(Ye,rn))),qt.a=mt.id)}for(const tt of rt)g(tt.id).length||c(tt.id),t.velocity(tt.id,Ye.v);return a(T,Ht,Ye,rt.map(tt=>tt.id)),i("split",{id:T,into:rt.map(tt=>tt.id),how:Z,pieces:n.pieces.size,cells:We(),load:+Ze().toFixed(1)}),rt.map(tt=>tt.id)}function $e(T,k,P){t.addPart({id:T.id,shape:"hull",poly:T.poly,h:P1(T.poly),p:k,q:P,mass:T.mass},{}),t.release(T.id),n.partKind.set(T.id,T.kind),n.partSm.set(T.id,T.sm)}function pt(T,k,P,Z,V){let xe=0;for(const pe of k){for(;Ze()+1>r&&ot(""););if(Ze()+1>r)break;const Q=Ri(pe),Te=Q.center,Ye=`${V}#${++n.splitN}`,ke={id:Ye,root:V,prefab:T,mat:"glass",kind:"shard",poly:Zl(pe,Te),born:n.t,mass:.06,sm:.05,mate:null};$e(ke,ln(P,Te),P.q),n.pieces.set(Ye,ke);const He=Wt(P.q,Te),Ge=an(He)||1;t.velocity(Ye,[0,1,2].map(Le=>Z[Le]*.25+He[Le]/Ge*.7+(Le===1?.5:0))),xe++}return xe}const it=(T,k)=>(t.has(T)||s.has("keepgone"))&&T!==n.held&&!g(T).length&&n.t-n.pieces.get(T).born>=k&&t.pose(T).sleep&&t.restsOnStatic(T);function ot(T,k=0){for(const P of[...n.pieces.values()].sort((Z,V)=>Z.born-V.born))if(P.id!==T&&it(P.id,k))return vt(P.id),!0;return!1}function vt(T){const k=n.pieces.get(T),P=t.pose(T);t.freeze(T),n.pieces.delete(T),n.partKind.delete(T),n.partSm.delete(T);for(const Z of n.pieces.values())Z.mate&&Z.mate.id===T&&(Z.mate=null);n.merged.push({id:T,root:k.root,mat:k.mat,poly:k.poly,p:P.p,q:P.q,prefab:k.prefab,kind:k.kind,mass:k.mass,sm:k.sm}),l(T,P),i("merged",{id:T,pieces:n.pieces.size,merged:n.merged.length})}function It(T){const k=n.merged.findIndex(V=>V.id===T);if(k<0||s.has("nothaw"))return!1;for(;Ze()+Xe(n.merged[k].poly)>r&&ot(T););const P=n.merged.splice(k,1)[0];t.thaw(T);const Z={id:T,root:P.root,prefab:P.prefab||"",mat:P.mat,kind:P.kind||"crate",poly:P.poly,born:n.t,mass:P.mass||Math.max(.1,Ri(P.poly).volume*300),sm:P.sm??.3,mate:null};return $e(Z,P.p,P.q),n.pieces.set(T,Z),i("thawed",{id:T}),!0}let Dt=0;function Mt(){if(!(n.t<Dt)){if(Dt=n.t+1,!s.has("keepgone"))for(const T of[...n.pieces.keys()])t.has(T)||I(T);Ze()>r*.75&&ot("",Ut.calm)}}function Jt(T,k,P,Z,V){if(T.cells||P.cells){let Q={gap:9,at:V};for(const Te of ti(T))for(const Ye of ti(P)){const ke=Jt(Te,k,Ye,Z,V);(ke.gap<Q.gap-1e-4||ke.gap<Ut.weldGap&&an(Ot(ke.at,V))<an(Ot(Q.at,V)))&&(Q=ke)}return Q}let xe=V,pe=V;for(let Q=0;Q<24;Q++){pe=ln(Z,jl(P,wn(Z,xe)));const Te=ln(k,jl(T,wn(k,pe))),Ye=an(Ot(Te,xe));if(xe=Te,Q&&Ye<1e-5)break}return{gap:an(Ot(xe,pe)),at:Ti(us(xe,pe),.5)}}const Be=[0,0,0,1],Ke=new Map,lt=T=>(Ke.has(T.id)||Ke.set(T.id,{poly:Wu([(T.x1-T.x0)/2,(T.y1-T.y0)/2,(T.z1-T.z0)/2]),s:{p:[(T.x0+T.x1)/2,(T.y0+T.y1)/2,(T.z0+T.z1)/2],q:Be}}),Ke.get(T.id)),ut=T=>T.kind!=="glass"&&T.kind!=="door"&&T.kind!=="note",ie=T=>T[1]<.06&&e.hatches.some(k=>T[0]>k.x0-.05&&T[0]<k.x1+.05&&T[2]>k.z0-.05&&T[2]<k.z1+.05),zt=(T,k)=>s.has("weldall")?"":T.kind==="glass"?"окно":T.kind==="door"?"дверь":T.kind==="floor"&&ie(k)?"люк":"",ft=(T,k,P)=>T.x0>k.x1+P||k.x0>T.x1+P||T.y0>k.y1+P||k.y0>T.y1+P||T.z0>k.z1+P||k.z0>T.z1+P;function ct(T,k){const P=[],Z=d(T),V=t.pose(T),xe=t.aabb(T),pe=Ut.weldGap,Q=(Te,Ye,ke,He=null)=>{const Ge=Jt(Z,V,Ye,ke,k);Ge.gap<=pe&&P.push({with:Te,at:Ge.at,gap:Ge.gap,d:an(Ot(Ge.at,k)),box:He,no:He?zt(He,Ge.at):""})};for(const Te of t.bodies())Te!==T&&!ft(xe,t.aabb(Te),pe)&&Q(Te,d(Te),t.pose(Te));for(const Te of e.statics)if(Te.kind!=="note"&&!(Te.kind==="glass"&&(n.windows.get(Te.id)||{}).broken)&&!ft(xe,Te,pe)){const Ye=lt(Te);Q("world",Ye.poly,Ye.s,Te)}for(const Te of n.merged)ft(xe,qe(Te),pe)||Q("world",Te.poly,Te);return P.sort((Te,Ye)=>Te.d-Ye.d)}const qe=T=>{if(!T.bb){const k={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const P of T.poly.faces)for(const Z of P.v){const V=ln(T,Z);k.x0=Math.min(k.x0,V[0]),k.x1=Math.max(k.x1,V[0]),k.y0=Math.min(k.y0,V[1]),k.y1=Math.max(k.y1,V[1]),k.z0=Math.min(k.z0,V[2]),k.z1=Math.max(k.z1,V[2])}T.bb=k}return T.bb},yt=T=>f&&t.has(T)&&n.partKind.get(T)!=="shard"&&(!s.has("weldkind")||tc.has(n.partKind.get(T))),W=(T,k)=>[T,k].sort().join("|"),j=(T,k,P)=>[...n.joints.values()].find(Z=>W(Z.a,Z.b)===W(T,k)&&(k!=="world"||Math.min(...S(Z).concat([_(Z)]).map(V=>an(Ot(V,P))))<.15))||null,L=T=>A(T&&T.id||n.held||"","weld",()=>R(T),k=>({why:k}));function R(T){if(s.has("weldnone"))return{why:"не варится"};if(n.held&&!n.drag&&f&&t.has(n.held)){const Q=t.pose(n.held).p,Te=n.ray,Ye=Te?Math.max(0,xt(Ot(Q,Te.o),Te.d)):0,ke=Te?us(Te.o,Ti(Te.d,Ye)):Q,He=rt=>Te?an(Ot(rt.at,us(Te.o,Ti(Te.d,Math.max(0,xt(Ot(rt.at,Te.o),Te.d)))))):rt.d,Ge=ct(n.held,ke).filter(rt=>!n.carry.has(rt.with)).sort((rt,Bt)=>He(rt)-He(Bt)),Le=Ge.filter(rt=>!rt.no);if(!Ge.length)return{why:"прижми"};if(!Le.length)return{why:Ge[0].no};const at=Le[0];return{id:n.held,with:at.with,at:at.at,box:at.box,why:""}}if(!T)return{why:""};if((T.kind==="bolt"||T.kind==="plate")&&T.box&&!T.seated&&(T={...T,kind:"static"}),T.kind==="bolt"||T.kind==="cable"||T.kind==="plate"&&!T.seated)return{why:"не тот режим"};if(T.kind==="hatch")return{why:"люк"};if(!f||T.kind==="note"||T.kind==="plate")return{why:"не варится"};let k=T.kind==="part"?T.id:null,P=null;if(T.kind==="static"){if(T.box&&!ut(T.box))return{why:T.box.kind==="glass"?"окно":T.box.kind==="door"?"дверь":"не варится"};for(const Q of t.bodies()){const Te=t.aabb(Q);if(ft(Te,{x0:T.at[0],x1:T.at[0],y0:T.at[1],y1:T.at[1],z0:T.at[2],z1:T.at[2]},Ut.wallReach))continue;const Ye=ct(Q,T.at).filter(ke=>ke.with==="world"&&ke.d<Ut.wallReach);Ye.length&&(!P||Ye[0].d<P[0].d)&&(P=Ye,k=Q)}if(!k)return{why:"нет касания"}}else P=ct(k,T.at);if(!yt(k))return{why:"не варится"};if(s.has("weldthin")&&(P=P.filter(Q=>Q.d<.04)),!P.length)return{why:"нет касания"};const Z=P.filter(Q=>Q.d<=(Q.with==="world"?Ut.wallReach:Ut.weldReach)),V=Z.filter(Q=>!Q.no);if(!V.length&&(Z.length||P.length&&P.every(Q=>Q.no)))return{why:(Z[0]||P[0]).no};if(P=P.filter(Q=>!Q.no),!V.length)return{why:P.length&&P.some(Q=>Q.with!=="world")||P.length&&P[0].d<.6?"далеко от стыка":"нет касания"};const xe=V.filter(Q=>!j(k,Q.with,Q.at)),pe=xe.find(Q=>Q.with!=="world"&&yt(Q.with))||xe[0];if(!pe){const Q=j(k,V[0].with,V[0].at);return{id:k,with:V[0].with,done:!0,why:m(Q)==="seam"?"сварено":"держится"}}return{id:k,with:pe.with,at:pe.at,box:pe.box,why:""}}function J(T,k){const P=L(T);if(P.why)return P;const Z=W(P.id,P.with);let V=n.weld;(!V||V.key!==Z||n.t-V.seen>Ut.grace)&&(V=n.weld={key:Z,a:P.id,b:P.with,prog:0,path:[]}),V.seen=n.t,V.prog+=k/Ut.weld,V.at=P.at;const xe=t.pose(V.a),pe=wn(xe,T&&T.kind==="part"&&T.id===V.a?T.at:P.at);if((!V.path.length||an(Ot(pe,V.path[V.path.length-1]))>.012)&&V.path.length<32&&V.path.push(pe),V.prog<1)return{prog:V.prog,with:P.with};n.weld=null,o(V.a,V.b);const Q=`weld:${++n.weldN}`,Te=t.pose(V.a),Ye={id:Q,prefab:"",a:V.a,b:V.b,at:V.at,la:wn(Te,V.at),strength:.9,kind:"seam"};return n.joints.set(Q,Ye),n.beads.set(Q,{a:V.a,pts:V.path}),s.has("weldfake")||t.joint(Q,Ye.a,Ye.b,Ye.at,!1),i("weld",{id:Q,a:Ye.a,b:Ye.b}),z("сварка",Ye.a,{pts:V.path.length,out:"шов с "+(Ye.b==="world"?"миром":Ye.b)}),{prog:1,with:P.with,id:Q}}function we(T){const k=new Set([T]),P=[T],Z={ids:[],mass:0,world:0,bolts:0,seams:0,piece:!1,js:new Set};for(;P.length;){const V=P.pop();Z.ids.push(V),Z.mass+=t.mass(V)||0,Z.piece=Z.piece||n.pieces.has(V);for(const xe of g(V)){Z.js.add(xe);for(const pe of[xe.a,xe.b])pe!=="world"&&!k.has(pe)&&(k.add(pe),P.push(pe))}}for(const V of Z.js)V.b==="world"&&Z.world++,m(V)==="seam"?Z.seams++:Z.bolts++;return Z}function de(T){const k=n.pieces.get(T),P=k&&k.mate;if(!P||!t.has(P.id)||g(T).length)return null;const Z=t.pose(P.id),V=t.pose(T),xe=ln(Z,P.p),pe=gi(Z.q,P.q);return an(Ot(xe,V.p))>Ut.snap||Math.min(...k.poly.faces.flatMap(Te=>Te.v.map(Ye=>ln({p:xe,q:pe},Ye)[1])))<-.03?null:{p:xe,q:pe}}const Ce=()=>({split:n.split.slice(),splitN:n.splitN,weldN:n.weldN,pieces:[...n.pieces.values()].map(T=>({id:T.id,root:T.root,prefab:T.prefab,mat:T.mat,kind:T.kind,mass:di(T.mass),sm:di(T.sm),mate:T.mate,poly:nc(T.poly)})),merged:n.merged.map(T=>({id:T.id,root:T.root,mat:T.mat,prefab:T.prefab,kind:T.kind,mass:di(T.mass||0),sm:di(T.sm||.3),p:T.p.map(di),q:T.q.map(di),poly:nc(T.poly)})),joints:[...n.joints.values()].filter(T=>T.id.startsWith("weld:")||T.id.startsWith("mount:")||n.pieces.has(T.a)||n.pieces.has(T.b)).map(T=>({id:T.id,prefab:T.prefab,a:T.a,b:T.b,la:T.la.map(di),strength:T.strength,kind:T.kind})),beads:[...n.beads].map(([T,k])=>[T,k.a,k.pts.map(P=>P.map(di))])});function ze(T){if(T){for(const k of T.joints)n.joints.has(k.id)&&(t.unjoint(k.id),n.joints.delete(k.id));for(const k of T.split){for(const P of g(k))t.unjoint(P.id),n.joints.delete(P.id);t.has(k)&&t.remove(k),n.partKind.delete(k),n.partSm.delete(k)}n.split=T.split.slice(),n.splitN=T.splitN,n.weldN=T.weldN;for(const k of T.pieces){const P={...k,poly:ic(k.poly),born:0};$e(P,[0,5,0],[0,0,0,1]),n.pieces.set(P.id,P)}for(const k of T.merged){const P={...k,poly:ic(k.poly)};t.addFrozen(P),n.merged.push(P)}}}function Se(T){if(T){for(const k of T.joints){if(!t.has(k.a)||k.b!=="world"&&!t.has(k.b))continue;const P=ln(t.pose(k.a),k.la);n.joints.set(k.id,{...k,at:P}),t.joint(k.id,k.a,k.b,P,m(k)!=="seam")}for(const[k,P,Z]of T.beads)n.joints.has(k)&&n.beads.set(k,{a:P,pts:Z})}}return{can:f,cap:r,load:Ze,costOf:Xe,forget:I,note:z,polyOf:d,pieceOf:p,canSplit:u,canWeld:yt,worldAt:_,jointsOf:g,jointKind:m,spots:S,nearJoint:C,stroke:te,finish:Pe,preview:le,plan:K,addShards:pt,refreshStatics:()=>Ke.clear(),idle:be,splitPart:ye,cutContour:Ue,cellCount:We,holeAt:(T,k,P,Z)=>Ue(T,jo(k,P),Z,Z.map(()=>!0),"loop"),merge:vt,mergeOldest:ot,thaw:It,calm:Mt,weld:J,weldInfo:L,assembly:we,snapPose:de,snapshot:Ce,restoreBodies:ze,restoreJoints:Se}}const t_=[.105,.15,.006],n_=.005,i_={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]};function Zu(n,e=[0,1,0]){const t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2];let i=[e[0]-n[0]*t,e[1]-n[1]*t,e[2]-n[2]*t];const s=Math.hypot(...i)||1;i=i.map(o=>o/s);const a=[[i[1]*n[2]-i[2]*n[1],i[2]*n[0]-i[0]*n[2],i[0]*n[1]-i[1]*n[0]],i,n],l=a[0][0]+a[1][1]+a[2][2];let c;if(l>0){const o=Math.sqrt(l+1)*2;c=[(a[1][2]-a[2][1])/o,(a[2][0]-a[0][2])/o,(a[0][1]-a[1][0])/o,o/4]}else if(a[0][0]>a[1][1]&&a[0][0]>a[2][2]){const o=Math.sqrt(1+a[0][0]-a[1][1]-a[2][2])*2;c=[o/4,(a[1][0]+a[0][1])/o,(a[2][0]+a[0][2])/o,(a[1][2]-a[2][1])/o]}else if(a[1][1]>a[2][2]){const o=Math.sqrt(1+a[1][1]-a[0][0]-a[2][2])*2;c=[(a[1][0]+a[0][1])/o,o/4,(a[2][1]+a[1][2])/o,(a[2][0]-a[0][2])/o]}else{const o=Math.sqrt(1+a[2][2]-a[0][0]-a[1][1])*2;c=[(a[2][0]+a[0][2])/o,(a[2][1]+a[1][2])/o,o/4,(a[0][1]-a[1][0])/o]}return c}function s_({S:n,C:e,phys:t,ev:i,mut:s}){n.notes=new Map,n.noteHeld=null;for(const f of e.statics)if(f.kind==="note"){const h=i_[Ts[e.prefabOf[f.prefab].wall]],d=[(f.x0+f.x1)/2,(f.y0+f.y1)/2,(f.z0+f.z1)/2];n.notes.set(f.prefab,{id:f.prefab,on:"world",p:[d[0]+h[0]*.009,d[1],d[2]+h[2]*.009],q:Zu(h)})}function r(f){const h=n.notes.get(f);if(!h||n.noteHeld===f)return null;if(h.on==="world")return{p:h.p,q:h.q};const d=t.pose(h.on);return d?{p:ln(d,h.p),q:gi(d.q,h.q)}:null}function a(f){return!n.notes.has(f)||n.noteHeld?!1:(n.noteHeld=f,i("note_take",{id:f}),!0)}function l(f,h){const d=n.noteHeld;if(!d||!f||!f.at||!f.n||s.has("noteloose"))return!1;const p=Math.abs(f.n[1])>.8?[h[0],0,h[2]]:[0,1,0],u=[0,1,2].map(S=>f.at[S]+f.n[S]*n_),_=Zu(f.n,p),g=f.kind==="part"?f.id:null,m=g&&t.pose(g);return n.notes.set(d,m?{id:d,on:g,p:wn(m,u),q:gi(Ii(m.q),_)}:{id:d,on:"world",p:u,q:_}),n.noteHeld=null,i("note_stick",{id:d,on:g||f.kind+":"+f.id}),!0}function c(f,h,d){for(const p of n.notes.values())if(p.on===f){const u=ln(d,p.p),_=gi(d.q,p.q),g=h(p.p),m=t.pose(g.id);Object.assign(p,{on:g.id,p:wn(m,u),q:gi(Ii(m.q),_)})}}function o(f,h){for(const d of n.notes.values())d.on===f&&Object.assign(d,{on:"world",p:ln(h,d.p),q:gi(h.q,d.q)})}return{pose:r,take:a,stick:l,split:c,toFixed:o,ids:()=>[...n.notes.keys()],snapshot:()=>[...n.notes.values()].map(f=>({id:f.id,on:f.on,p:f.p.slice(),q:f.q.slice()})),restore(f){for(const h of f||[])n.notes.set(h.id,{...h})}}}const zo={cut:.6,weld:1.2};function r_({S:n,C:e,ev:t,mut:i,nicheOfPanel:s}){Object.assign(n,{cableBreaks:new Map,cableLinks:[]});for(const v of e.cables)v.broken&&n.cableBreaks.set(v.id,[v.broken.slice()]);const r=()=>{n.cablesCut=new Set([...n.cableBreaks].filter(([,v])=>v.length).map(([v])=>v)),n.cableCutAt=Object.fromEntries([...n.cableBreaks].filter(([,v])=>v.length).map(([v,w])=>[v,w[w.length-1]]))};r();const a=Object.entries(e.nodes).filter(([,v])=>v.kind==="breaker").map(([v])=>v),l=new Map;for(const[v,w]of e.edges)l.set(v,[...l.get(v)||[],w]),l.set(w,[...l.get(w)||[],v]);const c=new Map,o=a.map(v=>(c.set(v,0),v));for(;o.length;){const v=o.shift();for(const w of l.get(v)||[])c.has(w)||(c.set(w,c.get(v)+1),o.push(w))}const f=v=>(l.get(v)||[]).filter(w=>(c.get(w)??99)<(c.get(v)??99)),h=v=>(l.get(v)||[]).filter(w=>(c.get(w)??-1)>(c.get(v)??99)),d=v=>n.cablesCut.has(v);function p(){const v=new Map,w=(A,z)=>{v.set(A,[...v.get(A)||[],z]),v.set(z,[...v.get(z)||[],A])};for(const[A,z]of e.edges)d(A)||d(z)||w(A,z);if(!i.has("cableweldfake"))for(const A of n.cableLinks)for(const z of f(A.from))for(const I of h(A.to))w(z,I);const E=new Set,M=[...n.breakers].filter(([,A])=>A).map(([A])=>A);for(;M.length;){const A=M.shift();if(!E.has(A)){E.add(A);for(const z of v.get(A)||[])!E.has(z)&&!n.breakers.has(z)&&M.push(z)}}return E}function u(v){const w=s(v),E=[];if(!w)return E;const M=A=>A[0]>w.x0-1e-6&&A[0]<w.x1+1e-6&&A[2]>w.z0-1e-6&&A[2]<w.z1+1e-6;for(const A of e.cables){const z=(n.cableBreaks.get(A.id)||[]).find(M);if(z){E.push({id:A.id,at:z,brk:!0,cut:!0});continue}for(let I=1;I<A.pts.length;I++){const B=A.pts[I-1],D=A.pts[I];if(Math.max(B[0],D[0])<w.x0||Math.min(B[0],D[0])>w.x1||Math.max(B[2],D[2])<w.z0||Math.min(B[2],D[2])>w.z1)continue;const Y=Math.max(w.x0+.05,Math.min(w.x1-.05,(w.x0+w.x1)/2)),O=Math.max(w.z0+.05,Math.min(w.z1-.05,(w.z0+w.z1)/2));E.push({id:A.id,at:[B[0]===D[0]?B[0]:Y,B[1],B[2]===D[2]?B[2]:O],brk:!1,cut:d(A.id)});break}}return E}function _(v,w){if((n.cableBreaks.get(v.id)||[]).some(z=>Math.hypot(z[0]-v.at[0],z[2]-v.at[2])<.1))return 1;const E="cable:"+v.id+":"+v.panel,M=(n.cutProg.get(E)||0)+w;if(n.cutProg.set(E,M),M<zo.cut)return M/zo.cut;n.cutProg.delete(E);const A=n.cableBreaks.get(v.id)||[];return A.push(v.at.slice()),n.cableBreaks.set(v.id,A),r(),t("cable_cut",{id:v.id,under:v.panel}),1}function g(v,w){if(!v||v.kind!=="cable")return null;const E=u(v.panel),M=E.find(A=>A.id===v.id);if(!M)return{why:"не здесь"};if(M.brk){const A=s(v.panel),z=D=>D[0]>A.x0-1e-6&&D[0]<A.x1+1e-6&&D[2]>A.z0-1e-6&&D[2]<A.z1+1e-6,I=(n.cableBreaks.get(v.id)||[]).some(D=>!z(D)),B=E.find(D=>D.id!==v.id&&D.brk&&f(D.id).some(w));return I&&B&&!n.cableLinks.some(D=>D.from===B.id&&D.to===v.id)?{verb:"link",from:B.id,to:v.id,with:B.id}:{verb:"join"}}return{why:M.cut?"не здесь":"цел"}}function m(v,w,E){const M=g(v,E);if(!M||M.why)return{why:M?M.why:"не здесь"};const A="cweld:"+v.id+":"+v.panel,z=(n.cutProg.get(A)||0)+w;if(n.cutProg.set(A,z),z<zo.weld)return{prog:z/zo.weld,verb:M.verb};n.cutProg.delete(A);const I=s(v.panel),B=D=>D[0]>I.x0-1e-6&&D[0]<I.x1+1e-6&&D[2]>I.z0-1e-6&&D[2]<I.z1+1e-6;if(M.verb==="join")i.has("cableweldfake")||(n.cableBreaks.set(v.id,(n.cableBreaks.get(v.id)||[]).filter(D=>!B(D))),r()),t("cable_weld",{id:v.id,how:"join",under:v.panel});else{const D=(n.cableBreaks.get(M.from)||[]).find(B),Y=(n.cableBreaks.get(M.to)||[]).find(B);n.cableLinks.push({from:M.from,to:M.to,a:D,b:Y}),t("cable_weld",{id:M.to,from:M.from,how:"link",under:v.panel})}return{prog:1,verb:M.verb}}const S=()=>({breaks:[...n.cableBreaks],links:n.cableLinks.map(v=>({...v}))});function C(v){v&&(n.cableBreaks=new Map(v.breaks.map(([w,E])=>[w,E.map(M=>M.slice())])),n.cableLinks=v.links.map(w=>({...w})),r())}return{powered:p,exposed:u,cutAt:_,weld:m,info:g,snapshot:S,restore:C,feedOf:f,loadOf:h}}const Ir={crateL:1.9,pallet:1.7,crate:.65,tank:.25,leg:.1,top:.6,leaf:.3,plate:.15,debris:.1,plank:.45,sheet:.4,side:.45,door:1.5,monitor:.35,pad:.1,tube:.2,tray:.2,jbox:.25,shard:.05},Ft={wheel:6,reach:2.3,cutRange:2.6,blast:14,cover:.15,pull:40,eject:.45,legKick:1.6,pullMin:3,hatchBurn:.7,light:.3,push:2.4,cableCut:.6,doorTime:.6,cabTime:.45,cabAngle:1.85,body:80,seam:320,arm:.5,impact:5,life:.05,strain:.75,lift:18,drag:1.5,dragForce:700,dragFar:2.4,aimCone:.026},o_={safe:2.6,perM:22,stun:.35,stunMax:2.5,regen:12,wait:5},a_=.05,ju=Math.PI/2,nr=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Qu=n=>[0,Math.sin(n/2),0,Math.cos(n/2)];function ef(n,e,t,i,s){const r=[-i[0],-i[1],-i[2],i[3]],a=Wt(r,[n[0]-t[0],n[1]-t[1],n[2]-t[2]]),l=Wt(r,e);let c=0,o=1e9;for(let f=0;f<3;f++){if(Math.abs(l[f])<1e-9){if(a[f]<-s[f]||a[f]>s[f])return null;continue}let h=(-s[f]-a[f])/l[f],d=(s[f]-a[f])/l[f];if(h>d&&([h,d]=[d,h]),c=Math.max(c,h),o=Math.min(o,d),c>o)return null}return c>1e-4?c:null}function tf(n,e){const t=[],i=(f,h,d,p,u,_)=>{h-f>1e-4&&p-d>1e-4&&_-u>1e-4&&t.push({...n,x0:f,x1:h,y0:d,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}const il=(n,e,t,i)=>{const s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=s[0]*e[0]+s[1]*e[1]+s[2]*e[2],a=s[0]**2+s[1]**2+s[2]**2-i*i;if(a>0&&r>0)return null;const l=r*r-a;if(l<0)return null;const c=-r-Math.sqrt(l);return c>0?c:.001};function l_(n,e,t,{log:i=()=>{},mut:s=new Set,pieces:r=0,seam:a=0,fall:l=null,pieceScale:c=1}={}){const o={t:0,joints:new Map,cutProg:new Map,held:null,heldAt:0,opens:new Map,doors:new Map,windows:new Map,tanks:new Map,cablesCut:new Set,breakers:new Map,p:1,kicks:[],removed:[],burned:[],carry:new Set,drag:!1,slide:new Map,anchored:new Set,sparks:[],strain:null,hp:100,hurtT:9,stun:0,peak:null,exit:!1,leaf:new Map,hatchOpen:new Map,plates:new Map,events:[],evN:0,deaths:0,flash:0,ejected:[],partKind:new Map,partSm:new Map},f=(x,b={})=>{const N={t:+o.t.toFixed(2),kind:x,...b};return o.events.push(N),o.evN++,o.events.length>400&&o.events.shift(),i(N),N};if(t.kind==="rapier"&&!n.doorBodies){n.doorBodies=!0;for(const x of n.doors)if(x.kind==="slide"){const b=x.box,N=[(b.x1-b.x0)/2,(b.y1-b.y0)/2,(b.z1-b.z0)/2].map((q,_e)=>q-(_e===1?.006:.004)),H=[(b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2];n.parts.push({id:b.id,prefab:x.id,kind:"door",shape:"box",h:N,p:H,yaw:0,mass:40,free:!1,mat:"steelDark"});for(const[q,_e]of[-1,1].entries())n.joints.push({id:`${x.id}.rail${q}`,prefab:x.id,a:b.id,b:"world",at:x.along==="z"?[H[0],b.y1-.06,H[2]+_e*(N[2]-.08)]:[H[0]+_e*(N[0]-.08),b.y1-.06,H[2]],strength:1.2,kind:"rail"})}n.statics=n.statics.filter(x=>!(x.kind==="door"&&n.doors.some(b=>b.id===x.door&&b.kind==="slide"))),n.screenBoxes=n.statics.filter(x=>x.kind==="screen").map(x=>({...x,side:(n.prefabOf[x.prefab]||{}).wall}));for(const x of n.screenBoxes){const b=[(x.x1-x.x0)/2,(x.y1-x.y0)/2,(x.z1-x.z0)/2],N=[(x.x0+x.x1)/2,(x.y0+x.y1)/2,(x.z0+x.z1)/2],H=x.side==="W"||x.side==="E",q=H?2:0,_e=x.side==="W"||x.side==="S"?-1:1;n.parts.push({id:x.id,prefab:x.prefab,kind:"monitor",shape:"box",h:b,p:N,yaw:0,mass:Rs.mass,free:!1,mat:"steelDark",side:x.side});for(const[$,[G,Me]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const oe=N.slice();oe[q]+=G*(b[q]-.05),oe[1]+=Me*(b[1]-.05),oe[H?0:2]-=_e*b[H?0:2],n.joints.push({id:`${x.id}.mt${$}`,prefab:x.prefab,a:x.id,b:"world",at:oe,strength:Rs.strength,kind:"mount"})}n.joints.push({id:`${x.id}.hook`,prefab:x.prefab,a:x.id,b:"world",at:N.slice(),strength:.5,kind:"hook"})}n.statics=n.statics.filter(x=>x.kind!=="screen"),n.base=n.statics.slice()}const h=t.kind==="rapier"?W1(n):[],d=new Map(h.map(x=>[x.id,x]));n.tiles=h,n.openNiches=[];for(const x of n.statics)x.kind!=="note"&&t.addStatic(x);for(const x of n.parts)t.addPart(x,{fixed:!x.free}),o.partKind.set(x.id,x.kind),o.partSm.set(x.id,Ir[x.kind]??.3);for(const x of n.joints)t.joint(x.id,x.a,x.b,x.at),o.joints.set(x.id,{...x,la:t.has(x.a)?wn(t.pose(x.a),x.at):null});const p=s_({S:o,C:n,phys:t,ev:f,mut:s}),u=e_({S:o,C:n,phys:t,ev:f,mut:s,cap:r||Math.round((e.budget&&e.budget.pieces||Ut.cap)*c),onSplit:(x,b,N,H)=>{p.split(x,b,N),o.plates.has(x)&&o.plates.delete(x),g(x,H),S(x,H),fe(x,H)},onMerge:(x,b)=>p.toFixed(x,b),onBorn:x=>_.eject([x],"рождение"),onWeld:(x,b)=>{o.held&&(o.carry.has(x)||o.carry.has(b))&&bn()}}),_=G1({S:o,C:n,phys:t,mut:s,ev:f});for(const x of n.parts)x.hinge&&o.leaf.set(x.id,{cab:x.prefab,hinge:x.hinge,p:x.p.slice(),q:[0,0,0,1],h:x.h});function g(x,b){const N=o.leaf.get(x);if(!N)return;o.leaf.delete(x);const H=w(N.hinge,(o.opens.get(N.cab)||{}).open||0),q=Ii(H);for(const _e of b){const $=t.pose(_e),G=Wt(q,[0,1,2].map(Me=>$.p[Me]-N.hinge.at[Me]));o.leaf.set(_e,{cab:N.cab,hinge:N.hinge,p:G.map((Me,oe)=>Me+N.hinge.at[oe]),q:gi(q,$.q),h:t.half(_e)})}}for(const x of n.doors){const b=n.parts.find(N=>N.prefab===x.id&&N.kind==="door");b&&o.slide.set(b.id,{door:x.id,along:x.along,len:x.along==="z"?x.box.z1-x.box.z0:x.box.x1-x.box.x0,p:b.p.slice(),q:[0,0,0,1]})}const m=(x,b)=>{const N=b*(x.len-.1);return[x.p[0]+(x.along==="x"?N:0),x.p[1],x.p[2]+(x.along==="z"?N:0)]};function S(x,b){const N=o.slide.get(x);if(!N)return;o.slide.delete(x);const H=o.doors.get(N.door),q=H.open*(N.len-.1);H.cut=!0;for(const _e of b){const $=t.pose(_e);o.slide.set(_e,{...N,p:[$.p[0]-(N.along==="x"?q:0),$.p[1],$.p[2]-(N.along==="z"?q:0)],q:$.q.slice()})}}const C=x=>o.slide.has(x)&&u.jointsOf(x).some(b=>b.kind==="rail"),v=x=>x?x.kind==="static"&&o.doors.has(x.id)?x.id:x.kind==="part"&&C(x.id)?o.slide.get(x.id).door:"":"",w=(x,b)=>Qu(b*Ft.cabAngle*(x.side===0?-1:1)*x.sg*(x.along==="x"?1:-1)),E=x=>o.leaf.has(x)&&u.jointsOf(x).some(b=>b.kind==="hinge"),M=x=>u.jointsOf(x).some(b=>b.kind!=="hinge"),A=x=>{const b=o.leaf.get(x);if(b)return E(x)?b.cab:"";const N=(n.parts.find(H=>H.id===x)||o.pieces.get(x)||{}).prefab;return o.opens.has(N)&&u.jointsOf(x).some(H=>H.kind==="dowel")?N:""};for(const x of n.opens)o.opens.set(x.id,{...x,open:0,want:0});for(const x of n.doors)o.doors.set(x.id,{...x,open:0,want:0});for(const x of n.windows)o.windows.set(x.id,{...x,hp:x.strength,broken:!1});for(const x of n.parts)x.tank&&o.tanks.set(x.id,{id:x.id,...x.tank,heat:0,gone:!1});const z=new Map;for(const x of n.parts)x.lift&&(z.set(x.id,{...x.lift,y:x.lift.y0,want:0,pt:x,stop:""}),t.setKinematic(x.id,!0));const I=x=>x?x.kind==="part"&&z.has(x.id)?x.id:x.kind==="static"&&x.box&&x.box.lift?x.box.lift:"":"";function B(x){const b=z.get(x);return b?vt(x)?(b.want=b.want?0:1,b.stop="",f("lift_go",{id:x,up:!!b.want}),!0):(f("lift_dead",{id:x}),!1):!1}const D=(x,b)=>{const N=x.pt.p,H=x.pt.h;return!!b&&b.x>N[0]-H[0]-.1&&b.x<N[0]+H[0]+.1&&b.z>N[2]-H[2]-.1&&b.z<N[2]+H[2]+.1&&Math.abs(b.y-(x.y+H[1]))<.1};function Y(x,b){for(const[N,H]of z){if(!t.has(N)||!vt(N))continue;const q=H.want?H.y1:H.y0;if(Math.abs(q-H.y)<1e-4)continue;const _e=Math.sign(q-H.y)*Math.min(Math.abs(q-H.y),H.speed*x),$=H.pt.p,G=H.pt.h,Me=[$[0],H.y+_e,$[2]],oe=D(H,b),Ve=b&&!oe&&b.x>$[0]-G[0]-xn.r&&b.x<$[0]+G[0]+xn.r&&b.z>$[2]-G[2]-xn.r&&b.z<$[2]+G[2]+xn.r&&b.y<H.y&&b.y+(b.h||xn.stand)>H.y-G[1]+_e,Je=t.bodyOverlaps?t.bodyOverlaps(N,Me,[0,0,0,1],y=>y!==N&&(_e<0||o.anchored.has(y))).filter(y=>y.depth>.01):[],Fe=t.overlaps(N,Me,[0,0,0,1],y=>{const F=n.statics.find(X=>X.id===y);return!!F&&F.kind!=="note"&&!F.lift}).filter(y=>y.depth>.01);if(_e<0&&Ve||Je.length||Fe.length){const y=Ve?"игрок":Je.length?Je[0].id:Fe[0].id;H.stop!==y&&(H.stop=y,f("lift_blocked",{id:N,by:y}));continue}H.stop="",H.y+=_e,t.moveKinematic(N,Me,[0,0,0,1]),oe&&(b.y=H.y+G[1],b.vy=0,b.ground=!0),Math.abs(q-H.y)<1e-4&&f("lift_stop",{id:N,up:!!H.want})}}for(const[x,b]of Object.entries(n.nodes))b.kind==="breaker"&&o.breakers.set(x,b.on!==!1);const O=new Set(e.trap?x1(e.trap,n.hatches).danger:[]),K=F1({panels:[...n.panels,...h]}),ne=new Map([...n.panels,...h].map(x=>[x.id,x])),te=(x,b)=>x.tile?Jo(x,b):Yl(x,b),Pe=x=>x.tile?fa(x):ga(x),le=q1({S:o,C:n,room:e,phys:t,ev:f,mut:s,cutter:u});o.openTiles=[],o.filled=new Set,o.hulls=new Map;function be(){if(t.kind!=="rapier")return;const x=[...o.openTiles.map($=>fa(d.get($))),...[...o.hulls.values()].map($=>$.through)],b=$=>["floor","ceil","wall"].includes($.kind)?x.reduce((G,Me)=>G.flatMap(oe=>tf(oe,Me)),[$]):[$],N=n.base.flatMap($=>{const G=b($);return G.length===1&&G[0]===$?[$]:G.map((Me,oe)=>({...Me,id:`${$.id}~${oe}`,of:$.id}))}),H=$=>`${$.id}:${$.x0},${$.x1},${$.y0},${$.y1},${$.z0},${$.z1}`,q=new Map(n.statics.map($=>[$.id,H($)])),_e=new Map(N.map($=>[$.id,H($)]));for(const[$,G]of q)_e.get($)!==G&&n.statics.find(Me=>Me.id===$).kind!=="note"&&t.removeStatic($);for(const $ of N)q.get($.id)!==_e.get($.id)&&$.kind!=="note"&&t.addStatic($);n.statics=N,n.openNiches=x,Z.key=null,_.refresh(),u.refreshStatics(),o.carveN=(o.carveN||0)+1}function ye(x){const b=d.get(x);!b||b.hull||(o.openTiles.includes(x)||o.openTiles.push(x),o.filled.has(x)||(o.filled.add(x),Ne(b)),be())}function ge(x){const b=o.openTiles.indexOf(x);b>=0&&(o.openTiles.splice(b,1),be())}function Ne(x){const b=x.side==="F"&&n.cables.some(N=>N.pts.some((H,q)=>q&&!(Math.max(H[0],N.pts[q-1][0])<x.u0||Math.min(H[0],N.pts[q-1][0])>x.u1||Math.max(H[2],N.pts[q-1][2])<x.v0||Math.min(H[2],N.pts[q-1][2])>x.v1)));if(!s.has("nofill"))for(const{part:N,clips:H}of X1(x,b))n.parts.push(N),t.addPart(N,{fixed:!0}),o.partKind.set(N.id,N.kind),o.partSm.set(N.id,Ir[N.kind]??.2),H.forEach((q,_e)=>{const $={id:`${N.id}.c${_e}`,prefab:x.id,a:N.id,b:"world",at:q,strength:.35,kind:"clip"};$.la=wn(t.pose(N.id),q),n.joints.push($),o.joints.set($.id,$),t.joint($.id,$.a,"world",q)})}function fe(x,b){const N=String(x).split("#")[0],H=n.parts.find(y=>y.id===N);if(!H||H.kind!=="outersheet"||o.windows.has(N))return;const q=n.prefabOf[H.prefab]||{},_e=q.wall||"N",$=_e==="W"||_e==="E"?2:0,G=$===2?0:2,Me=H.p[$]-H.h[$],oe=H.p[$]+H.h[$],Ve=H.p[1]-H.h[1],Je=H.p[1]+H.h[1],Fe={id:N+".breach",x0:H.p[0]-H.h[0],x1:H.p[0]+H.h[0],y0:Ve,y1:Je,z0:H.p[2]-H.h[2],z1:H.p[2]+H.h[2]};for(const y of b)t.has(y)&&(de(y),o.ejected.push(y),f("ejected",{id:y,window:N}));o.windows.set(N,{id:N,side:_e,a0:Me,a1:oe,y0:Ve,y1:Je,strength:9,hp:0,broken:!0,hull:!0,at:H.p.slice(),box:Fe,face:H.p[G]}),o.flash=Math.max(o.flash,.3),f("hull_off",{id:N,face:G===0?"x":"z",outer:!0})}function Ue(x){const b=d.get(x);if(!b||o.hulls.has(x))return;K.take(x);const N=b.tileOf,H=Ps(b,-.4,.02),q={...H},_e=ar(b);o.hulls.set(x,{id:x,through:q});const $=b.side==="W"||b.side==="E"?"x":"z",G=Ps(b,-.06,-.02);o.windows.set(x,{id:x,side:b.side,a0:b.u0,a1:b.u1,y0:b.v0,y1:b.v1,strength:9,hp:0,broken:!0,hull:!0,at:[b.x,(b.v0+b.v1)/2,b.z],box:G}),be();const Me="plate:"+x,oe=Zo({...b}),Ve=[b.x-_e[0]*.3,b.y,b.z-_e[2]*.3];t.addPart({id:Me,kind:"plate",shape:"box",h:oe,p:Ve,q:[0,0,0,1],mass:8},{}),o.partKind.set(Me,"plate"),o.partSm.set(Me,Ir.plate),o.plates.set(Me,x),t.release(Me),t.velocity(Me,_e.map(Je=>-Je*6)),o.flash=Math.max(o.flash,.25),f("hull_off",{id:x,face:$,tile:N})}function Oe(x){const b=x.side==="W"||x.side==="E"?2:0,N=b===2?0:2,H=x.face??{W:0,E:n.size[0],S:0,N:n.size[2]}[x.side],q=x.side==="W"||x.side==="S"?1:-1,_e=6;let $=0;const G=t.bodies().filter(Me=>o.anchored.has(Me)&&u.jointsOf(Me).some(oe=>u.jointKind(oe)==="seam")).map(Me=>({s:t.pose(Me),P:u.polyOf(Me),bb:t.aabb(Me)}));for(let Me=0;Me<_e;Me++)for(let oe=0;oe<_e;oe++){const Ve=x.a0+(x.a1-x.a0)*(Me+.5)/_e,Je=x.y0+(x.y1-x.y0)*(oe+.5)/_e,Fe=[0,Je,0];Fe[b]=Ve,Fe[N]=H+q*.6;const y=[0,0,0];y[N]=-q,G.some(F=>Fr(wn(F.s,Fe),Wt(Ii(F.s.q),y),F.P,1.1))&&$++}return $/(_e*_e)}let We=0;function Xe(){if(!(o.t<We)){We=o.t+.25;for(const x of o.windows.values())if(x.broken){const b=s.has("noseal")?0:Oe(x);x.cover=b;const N=b>=.9;N!==!!x.sealed&&(x.sealed=N,f(N?"sealed":"unsealed",{id:x.id,cover:+b.toFixed(2)}))}}}const Ze=(x,b)=>{const N=t.half(x),H=N.map($=>2*$).sort(($,G)=>G-$),q=Math.max(b.a1-b.a0,b.y1-b.y0),_e=Math.min(b.a1-b.a0,b.y1-b.y0);return H[1]<q&&H[2]<_e&&!(H[1]>_e&&H[0]>q)},ht=n.size[0]*n.size[1]*n.size[2],$e=r_({S:o,C:n,ev:f,mut:s,nicheOfPanel:x=>{const b=ne.get(x);return b&&b.face==="+y"?Pe(b):null}}),pt=()=>$e.powered();let it=pt();const ot=new Set(n.edges.flat()),vt=x=>!ot.has(x)||it.has(x),It=()=>{const x=it;it=pt();for(const b of ot)x.has(b)!==it.has(b)&&!o.breakers.has(b)&&f(it.has(b)?"power_on":"power_off",{id:b})},Dt=x=>[...o.joints.values()].some(b=>b.a===x||b.b===x);function Mt(x,b="резак"){const N=o.joints.get(x);if(!N)return!1;o.joints.delete(x),o.beads.delete(x),t.unjoint(x),f("joint_cut",{id:x,prefab:N.prefab,why:b});const H=q=>[...o.joints.values()].filter(_e=>_e.a===q||_e.b===q).length;for(const q of[N.a,N.b]){if(q==="world"||!t.has(q))continue;const _e=o.partKind.get(q),$=_e==="top"?3:1;if(H(q)<$&&!(t.kind==="rapier"&&u.assembly(q).world)){t.release(q);const G=t.pose(q),Me=t.mass(q)||1;if(G&&_e==="leg"&&N.kind==="weld"){const oe=n.parts.find(X=>X.id===N.a)||{},Ve=oe.p||G.p,Je=G.p[0]-Ve[0],Fe=G.p[2]-Ve[2],y=Math.hypot(Je,Fe)||1,F=t.half(q)[1];o.kicks.push({id:q,v:[Je/y*Me*Ft.legKick,0,Fe/y*Me*Ft.legKick],at:[G.p[0],G.p[1]-F*.9,G.p[2]]})}G&&_e==="leaf"&&o.kicks.push({id:q,v:[(Math.random()-.5)*Me*.4,0,(Math.random()-.5)*Me*.4],at:G.p}),f("part_free",{id:q})}}return!0}let Jt="";function Be(x=!1){if(t.kind!=="rapier")return;const b=`${o.joints.size}:${o.weldN}:${o.splitN}:${o.removed.length}:${o.held}`;if(b===Jt&&!x)return;Jt=b;for(const q of[...o.joints.values()])(!t.has(q.a)||q.b!=="world"&&!t.has(q.b))&&(o.joints.delete(q.id),o.beads.delete(q.id));const N=new Set,H=new Set;for(const q of o.joints.values())if(!N.has(q.a)){const _e=u.assembly(q.a);for(const $ of _e.ids)N.add($),_e.world&&!o.carry.has($)&&H.add($)}for(const q of H)t.anchor(q,!0);for(const q of o.anchored)!H.has(q)&&t.has(q)&&t.anchor(q,!1);o.anchored=H}function Ke(x){if(!x||!x.ground)return null;let b=null,N=.05;for(const H of o.extra||[])H.id&&t.has(H.id)&&x.x>H.x0-.23&&x.x<H.x1+.23&&x.z>H.z0-.23&&x.z<H.z1+.23&&Math.abs(H.y1-x.y)<N&&(N=Math.abs(H.y1-x.y),b=H.id);return b}function lt(x){const b=t.aabb(x),N=[];if(b)for(const H of t.bodies()){if(H===x)continue;const q=t.aabb(H);q&&Math.abs(q.y1-b.y0)<.035&&b.x0<q.x1&&b.x1>q.x0&&b.z0<q.z1&&b.z1>q.z0&&N.push(H)}return N}function ut(x,b=0){const N=new Map,H=(_e,$,G)=>{N.has(_e)||N.set(_e,[]),N.get(_e).push({m:$,at:G})},q=Ke(x);if(q){let _e=Ft.body;for(const G of o.carry)o.drag||(_e+=t.mass(G)||0);let $=q;for(let G=0;G<6&&$&&!o.anchored.has($);G++)$=lt($)[0];$&&H($,_e*(1+b/Ft.impact),[x.x,x.y,x.z])}for(const _e of t.bodies()){if(o.anchored.has(_e)||o.carry.has(_e))continue;let $=_e;for(let G=0;G<6&&$&&!o.anchored.has($);G++)$=lt($)[0];$&&H($,t.mass(_e)||0,t.pose(_e).p)}return N}const ie=a||e.budget&&e.budget.seam||Ft.seam;function zt(x,b=0){const N=ut(x,b),H=[],q=new Set;for(const _e of o.anchored){if(q.has(_e))continue;const $=u.assembly(_e);for(const oe of $.ids)q.add(oe);const G=[...$.js].filter(oe=>u.jointKind(oe)==="seam"),Me=[...$.js].filter(oe=>oe.b==="world").length;for(const oe of G){let Ve=$.ids,Je=1;if(oe.b==="world")Je=1/Me;else{const X=re=>{const ve=new Set([re]),me=[re];let Ie=!1;for(;me.length;){const ce=me.pop();for(const ee of $.js)if(!(ee===oe||ee.a!==ce&&ee.b!==ce)){if(ee.b==="world"){Ie=!0;continue}for(const De of[ee.a,ee.b])ve.has(De)||(ve.add(De),me.push(De))}}return{ids:[...ve],w:Ie}},se=X(oe.a),he=X(oe.b);if(se.w===he.w)continue;Ve=se.w?he.ids:se.ids}const Fe=u.worldAt(oe);let y=0;const F=(X,se)=>{y+=X*(1+Math.hypot(se[0]-Fe[0],se[2]-Fe[2])/Ft.arm)};for(const X of Ve){F(t.mass(X)||0,t.pose(X).p);for(const se of N.get(X)||[])F(se.m,se.at)}H.push({j:oe,at:Fe,load:y*Je,k:y*Je/ie})}}return H}let ft=0;function ct(x,b=0){if(!o.beads.size){o.strain=null;return}if(!(o.t<ft&&!b)){ft=o.t+.2,o.strain=null;for(const N of zt(x,b))N.k>1&&!s.has("strongseam")?(qe(N.at,34),Mt(N.j.id,"перегруз"),f("seam_broke",{id:N.j.id,load:Math.round(N.load),cap:ie,at:N.at.map(H=>+H.toFixed(2))}),o.flash=Math.max(o.flash,.12),Be(!0)):N.k>Ft.strain&&(qe(N.at,3),(!o.strain||N.k>o.strain.k)&&(o.strain={k:N.k,id:N.j.id,t:o.t}))}}const qe=(x,b)=>{o.sparks.push({at:x.slice(),n:b,t:o.t,seed:o.sparkN=(o.sparkN||0)+1}),o.sparks.length>6&&o.sparks.shift()},yt={...o_,...n.fall||{},...l||{}};function W(x,b){if(!b||b.ground===void 0)return;if(o.stun=Math.max(0,o.stun-x),o.hurtT+=x,o.hurtT>yt.wait&&o.hp<100&&(o.hp=Math.min(100,o.hp+yt.regen*x)),!b.ground){o.peak=o.peak===null?b.y:Math.max(o.peak,b.y);return}if(o.peak===null)return;const N=o.peak-b.y,H=Ke(b);if(o.peak=null,N<.05)return;o.anchored.size&&ct(b,Math.sqrt(28*N));const q=N-yt.safe;if(q<=0||s.has("nofall"))return;const _e=Math.round(q*yt.perM);o.hp=Math.max(0,o.hp-_e),o.hurtT=0,o.stun=Math.min(yt.stunMax,q*yt.stun+.3),o.hurt=1,f("fall",{h:+N.toFixed(2),dmg:_e,hp:Math.round(o.hp),on:H||"пол"}),o.hp<=0&&(o.deaths++,o.hp=100,o.stun=0,o.held&&ki(),f("death",{cause:"fall",h:+N.toFixed(2)}),b.respawn&&b.respawn())}function j(x){if(!o.held||s.has("rideheld"))return;const b=Ke(x);if(!b||o.anchored.has(b))return;const N=new Set([b]),H=[b];for(;H.length;){const q=H.pop();if(o.carry.has(q)){bn(),f("ride_off",{id:q});return}for(const _e of lt(q))!N.has(_e)&&!o.anchored.has(_e)&&(N.add(_e),H.push(_e))}}function L(){if(o.drag)return{speed:.42,jump:.35};if(!o.held)return{speed:1,jump:1};let x=0;for(const b of o.carry)x+=t.mass(b)||0;return{speed:Math.max(.35,1-.45*(o.partSm.get(o.held)??.3)),jump:Math.max(.45,1-x/45)}}function R(x){if(!o.held||o.drag)return!1;o.turn=((o.turn??-1)+1)%3;const b=t.half(o.held),N=[0,1,2].sort((F,X)=>b[X]-b[F]),H=Math.abs(Math.sin(x.yaw))>Math.abs(Math.cos(x.yaw))?[-Math.sign(Math.sin(x.yaw)),0,0]:[0,0,-Math.sign(Math.cos(x.yaw))],q=[0,1,0],_e=[H[1]*q[2]-H[2]*q[1],H[2]*q[0]-H[0]*q[2],H[0]*q[1]-H[1]*q[0]],$=o.turn===0?[H,_e,q]:o.turn===1?[_e,H,q]:[q,_e,H],G=[];N.forEach((F,X)=>{G[F]=$[X]}),G[0][0]*(G[1][1]*G[2][2]-G[1][2]*G[2][1])-G[0][1]*(G[1][0]*G[2][2]-G[1][2]*G[2][0])+G[0][2]*(G[1][0]*G[2][1]-G[1][1]*G[2][0])<0&&(G[N[2]]=G[N[2]].map(F=>-F));const oe=(F,X)=>G[X][F],Ve=oe(0,0)+oe(1,1)+oe(2,2);let Je;if(Ve>0){const F=Math.sqrt(Ve+1)*2;Je=[(oe(2,1)-oe(1,2))/F,(oe(0,2)-oe(2,0))/F,(oe(1,0)-oe(0,1))/F,F/4]}else if(oe(0,0)>oe(1,1)&&oe(0,0)>oe(2,2)){const F=Math.sqrt(1+oe(0,0)-oe(1,1)-oe(2,2))*2;Je=[F/4,(oe(0,1)+oe(1,0))/F,(oe(0,2)+oe(2,0))/F,(oe(2,1)-oe(1,2))/F]}else if(oe(1,1)>oe(2,2)){const F=Math.sqrt(1+oe(1,1)-oe(0,0)-oe(2,2))*2;Je=[(oe(0,1)+oe(1,0))/F,F/4,(oe(1,2)+oe(2,1))/F,(oe(0,2)-oe(2,0))/F]}else{const F=Math.sqrt(1+oe(2,2)-oe(0,0)-oe(1,1))*2;Je=[(oe(0,2)+oe(2,0))/F,(oe(1,2)+oe(2,1))/F,F/4,(oe(1,0)-oe(0,1))/F]}const Fe=t.pose(o.held),y=gi(Je,Ii(Fe.q));for(const F of o.carry){const X=t.pose(F),se=Wt(y,[0,1,2].map(he=>X.p[he]-Fe.p[he]));t.setPose(F,F===o.held?Fe.p:[0,1,2].map(he=>Fe.p[he]+se[he]),F===o.held?Je:gi(y,X.q),!1),F===o.held&&t.moveKinematic(F,Fe.p,Je)}return f("turn",{id:o.held,mode:o.turn}),!0}const J=()=>n.statics.filter(x=>x.kind!=="glass"&&x.kind!=="note"&&!(x.kind==="door"&&(o.doors.get(x.door)||{}).open>.5));function we(x,b){const N=[b[0]-x[0],b[1]-x[1],b[2]-x[2]],H=Math.hypot(...N);if(H<.001)return!1;const q=N.map($=>$/H);return!!tr(x,q,J(),H-.05)}function de(x){(o.held===x||o.carry&&o.carry.has(x))&&bn(),t.remove(x),o.removed.push(x),s.has("keepgone")||u.forget(x)}function Ce(x){const b=o.tanks.get(x);if(!b||b.gone)return;const N=t.pose(x),H=N?N.p:[0,0,0];b.gone=!0,b.at=H.slice(),(o.held===x||o.carry.has(x))&&bn(),de(x);const q=Ft.blast*b.charge,_e=[];for(const $ of t.bodies()){const G=t.pose($);if(!G)continue;const Me=nr(G.p,H),oe=we(H,G.p)?Ft.cover:1,Ve=q/(1+Me*Me)*oe;if(Me>b.radius||Ve<.2)continue;const Je=Me>.001?[(G.p[0]-H[0])/Me,(G.p[1]-H[1])/Me+.3,(G.p[2]-H[2])/Me]:[0,1,0];Dt($)||t.release($),t.impulse($,Je.map(Fe=>Fe*Ve*(t.mass($)||1))),_e.push($)}for(const[$,G]of[...o.joints]){const Me=u.worldAt(G),oe=nr(Me,H);q/(1+oe*oe)*(we(H,Me)?Ft.cover:1)>=G.strength*el.blastK&&Mt($,"взрыв")}for(const $ of o.windows.values()){if($.broken)continue;const G=nr($.at,H);q/(1+G*G)*(we(H,$.at)?Ft.cover:1)>=$.strength*el.blastK*.8&&ze($.id,"взрыв")}o.flash=1,o.blast={at:H,K:q,t:o.t},f("explode",{id:x,at:H.map($=>+$.toFixed(2)),hit:_e.length})}function ze(x,b){const N=o.windows.get(x);!N||N.broken||(N.broken=!0,N.hp=0,t.setStatic(x,!1),f("window_broken",{id:x,why:b}))}function Se(x){const b=o.doors.get(x);return!b||b.open>=1?!1:(b.want=1,b.manual=!0,f("door_wheel",{id:x,powered:vt(x)}),!0)}function T(x){const b=o.doors.get(x);return b?b.kind==="sealed"?(f("door_sealed",{id:x}),!1):vt(x)?(b.want=b.want?0:1,f(b.want?"door_open":"door_close",{id:x}),!0):(f("door_dead",{id:x}),!1):!1}function k(x){const b=o.opens.get(x);return b?([...o.leaf].some(([N,H])=>H.cab===x&&E(N)&&M(N))&&f("cab_welded",{id:x}),b.want=b.want?0:1,f(b.want?"cab_open":"cab_close",{id:x}),!0):!1}function P(x){return o.breakers.has(x)?(o.breakers.set(x,!o.breakers.get(x)),f("breaker",{id:x,on:o.breakers.get(x)}),It(),!0):!1}let Z={key:null,boxes:null};function V(){const x=n.panels.filter(q=>K.view(q.id).plate!=="on").map(q=>q.id),b=x.join(",")+"|"+(o.carveN||0);if(Z.key===b)return Z.boxes;const N=x.map(q=>Pe(ne.get(q)));let H=n.statics;return N.length&&(H=n.statics.flatMap(q=>q.kind==="floor"||q.kind==="ceil"||q.kind==="wall"?N.reduce((_e,$)=>_e.flatMap(G=>tf(G,$)),[q]):[q])),Z={key:b,boxes:H},H}const xe=new Map;for(const x of h)if(!x.hull)for(let b=x.u0+.25;b<x.u1;b+=.5)for(let N=x.v0+.25;N<x.v1;N+=.5)xe.set(`${x.side}:${Math.floor(b/.5)}:${Math.floor(N/.5)}`,x);function pe(x,b,N){const H=x.box.kind;if(!h.length||!["wall","floor","ceil"].includes(H))return x;const q=[0,1,2].map(Fe=>b[Fe]+N[Fe]*x.t),_e=H==="wall"?x.box.side:H==="floor"?"F":"C",[$,G]=_e==="W"||_e==="E"?[q[2],q[1]]:"SN".includes(_e)?[q[0],q[1]]:[q[0],q[2]],Me={W:q[0],E:n.size[0]-q[0],S:q[2],N:n.size[2]-q[2],F:q[1],C:n.size[1]-q[1]}[_e];if(Math.abs(Me)>.02)return{...x,box:{...x.box,kind:"truss"},id:"truss"};if("WESN".includes(_e)&&n.portals.find(y=>y.side===_e&&$>y.a0-.13&&$<y.a1+.13&&G>y.y0-.02&&G<y.y1+.13))return{...x,box:{...x.box,kind:"gate"},id:"gate"};const oe=xe.get(`${_e}:${Math.floor($/.5)}:${Math.floor(G/.5)}`);if(!oe)return{...x,box:{...x.box,kind:"truss"},id:"truss",shell:H};const Ve=K.view(oe.id);if(Ve.seated)return{kind:"plate",id:oe.id,t:x.t,n:x.n,seated:!0,box:x.box};if(Ve.plate!=="on")return s.has("rimwall")?x:{...x,box:{...x.box,kind:"truss"},id:"truss"};const Je=[0,1,2,3].find(Fe=>!Ve.bolts[Fe]&&nr(Jo(oe,Fe),q)<si.bolt);return Je!==void 0?{kind:"bolt",id:oe.id,i:Je,t:x.t,n:x.n,box:x.box}:{kind:"plate",id:oe.id,t:x.t,n:x.n,box:x.box}}function Q(x,b,N=Ft.cutRange){const H=[],q=tr(x,b,V().filter($=>$.kind!=="note").filter($=>$.kind!=="glass"||!(o.windows.get($.id)||{}).broken).filter($=>!($.kind==="door"&&(o.doors.get($.door)||{}).open>.5)),N);q&&H.push(pe({kind:"static",id:q.box.prefab||q.box.of||q.box.id,box:q.box,t:q.t,n:q.n},x,b));for(const $ of o.openTiles){const G=d.get($+".hull");if(!G)continue;const Me=K.view(G.id);if(Me.plate!=="on")continue;const oe=tr(x,b,[Ps(G,-.01,.012)],N);if(!oe)continue;const Ve=[0,1,2].map(Fe=>x[Fe]+b[Fe]*oe.t),Je=[0,1,2,3].find(Fe=>!Me.bolts[Fe]&&nr(Jo(G,Fe),Ve)<si.bolt);H.push(Je!==void 0?{kind:"bolt",id:G.id,i:Je,t:oe.t-.001,n:ar(G)}:{kind:"plate",id:G.id,t:oe.t-.001,n:ar(G)})}for(const $ of t.bodies()){if($===o.held||o.carry.has($))continue;const G=t.pose($),Me=t.poly($);if(!Me&&ef(x,b,G.p,G.q,t.half($))===null)continue;const oe=Fr(wn(G,x),Wt([-G.q[0],-G.q[1],-G.q[2],G.q[3]],b),Me||u.polyOf($),N);oe&&H.push({kind:"part",id:$,t:oe.t,n:Wt(G.q,oe.n),cut:oe.cut})}for(const $ of o.merged){const G=Fr(wn($,x),Wt([-$.q[0],-$.q[1],-$.q[2],$.q[3]],b),$.poly,N);G&&H.push({kind:"static",id:$.id,box:{kind:"scrap"},t:G.t,n:Wt($.q,G.n)})}for(const $ of p.ids()){const G=p.pose($);if(!G)continue;const Me=ef(x,b,G.p,G.q,t_);Me!==null&&Me<N&&H.push({kind:"note",id:$,t:Me-.004})}for(const $ of n.panels){const G=K.view($.id);if(G.plate==="on"&&!G.seated){for(let Ve=0;Ve<4;Ve++)if(!G.bolts[Ve]){const Je=il(x,b,Yl($,Ve),.06);Je!==null&&Je<N&&H.push({kind:"bolt",id:$.id,i:Ve,t:Je-.02})}const Me=Uu($),oe=tr(x,b,[Me],N);oe&&H.push({kind:"plate",id:$.id,t:oe.t,n:oe.n})}else if(G.seated){const Me=tr(x,b,[Uu($)],N);Me&&H.push({kind:"plate",id:$.id,t:Me.t,seated:!0})}else for(const Me of He($.id)){const oe=il(x,b,Me.at,.1);oe!==null&&oe<N&&H.push({kind:"cable",id:Me.id,panel:$.id,at:Me.at,t:oe})}}for(const $ of o.openTiles)if(d.get($).side==="F")for(const G of He($)){const Me=il(x,b,G.at,.1);Me!==null&&Me<N&&H.push({kind:"cable",id:G.id,panel:$,at:G.at,t:Me})}for(const $ of n.hatches){const G=s.has("nohatch")?0:a_,Me={x0:$.x0-G,x1:$.x1+G,y0:-.02,y1:.012,z0:$.z0-G,z1:$.z1+G},oe=tr(x,b,[Me],N);oe&&H.push({kind:"hatch",id:$.id,t:oe.t,number:$.number,n:[0,1,0]})}H.sort(($,G)=>$.t-G.t);const _e=H[0]||null;return _e&&(_e.at=_e.at||[x[0]+b[0]*_e.t,x[1]+b[1]*_e.t,x[2]+b[2]*_e.t]),_e}function Te(x,b){const N=[-x[2],0,x[0]],H=Math.hypot(...N)||1,q=Math.hypot(...N)<1e-6?[1,0,0]:N.map($=>$/H),_e=[q[1]*x[2]-q[2]*x[1],q[2]*x[0]-q[0]*x[2],q[0]*x[1]-q[1]*x[0]];return[...Array(8).keys()].map($=>{const G=$*ju/2,Me=[0,1,2].map(Ve=>x[Ve]+b*(Math.cos(G)*q[Ve]+Math.sin(G)*_e[Ve])),oe=Math.hypot(...Me);return Me.map(Ve=>Ve/oe)})}function Ye(x,b,N=Ft.cutRange){o.ray={o:x,d:b};const H=Q(x,b,N);if(H&&H.kind!=="static"&&!((H.kind==="plate"||H.kind==="bolt")&&H.box)||s.has("seethrough"))return H;let q=null;for(const _e of Te(b,.012)){const $=Q(x,_e,N);$&&$.kind==="part"&&$.t<(H?H.t:99)-.05&&(!q||$.t<q.t)&&(q=$)}return q||H}function ke(x,b,N=Ft.reach){const H=Q(x,b,N);if(o.held||o.noteHeld||Bt(H)||s.has("noaid"))return H;const q=t.bodies().filter($=>o.pieces.has($)&&rn($)&&Math.min(...t.half($))<.08&&nr(t.pose($).p,x)<N+.5);let _e=null;if(q.length)for(const $ of Te(b,Ft.aimCone))for(const G of q){const Me=t.pose(G),oe=Fr(wn(Me,x),Wt(Ii(Me.q),$),u.polyOf(G),N);oe&&(!_e||oe.t<_e.t)&&!(H&&H.t<oe.t-.15)&&(_e={kind:"part",id:G,t:oe.t,n:Wt(Me.q,oe.n),at:x.map((Ve,Je)=>Ve+$[Je]*oe.t)})}return _e||H}const He=x=>$e.exposed(x),Ge=x=>{const b=d.get(x);b&&b.hull&&K.loose(x)&&Ue(x)};function Le(x,b,N=null,H="cut"){if(H==="weld"&&x&&x.kind==="cable"){const q=$e.weld(x,b,vt);return q.prog>=1&&It(),q.why?"":"кабель"}if(H==="weld"&&!(x&&x.kind==="plate"&&x.seated))return!x&&!o.held||u.weld(x,b).why?"":"сварка";if(!x)return"";if(x=Ht(x),x.kind==="bolt"){const q=K.cut(x.id,x.i,b);return q!==null&&q>=1&&(f("bolt_cut",{id:x.id,i:x.i}),Ge(x.id)),"болт"}if(x.kind==="plate"){const q=K.view(x.id);if(q.seated)return K.weld(x.id,b)>=1&&(f("panel_weld",{id:x.id}),ge(x.id)),"шов";const _e=q.bolts.findIndex($=>!$);return _e>=0&&K.cut(x.id,_e,b)>=1&&(f("bolt_cut",{id:x.id,i:_e}),Ge(x.id)),"болт"}if(x.kind==="cable")return $e.cutAt(x,b)>=1&&It(),"кабель";if(x.kind==="static"){const q=o.windows.get(x.id);return q&&!q.broken?(q.hp-=b,q.hp<=0&&ze(q.id,"резак"),"стекло"):""}if(x.kind==="part"){const q=o.tanks.get(x.id);if(q)return q.heat+=b,q.heat>=q.fuse&&Ce(q.id),"баллон";if(o.t-(o.cutT??-9)>.12&&(o.cutLock=null),o.cutT=o.t,o.cutLock&&o.cutLock.has(x.id)&&!s.has("nolock"))return"крепление";const _e=o.evN,$=()=>{for(const Je of o.events.slice(-(o.evN-_e)||o.events.length))if(Je.kind==="split"||Je.kind==="joint_cut")if(o.cutLock=o.cutLock||new Set,Je.kind==="split")for(const Fe of Je.into)o.cutLock.add(Fe);else o.cutLock.add(x.id)},G=u.nearJoint(x.id,x.at),Me=o.stroke&&o.stroke.id===x.id;if(N&&u.canSplit(x.id)&&(Me||!G))return u.stroke(x,N.o,N.d,b),o.evN>_e&&$(),"деталь";const oe=G;if(!oe)return"";const Ve=(o.cutProg.get(oe.id)||0)+b*el.cutRate;return o.cutProg.set(oe.id,Ve),Ve>=oe.strength&&(Mt(oe.id),u.note("крепление",x.id,{out:oe.kind}),N&&$()),"крепление"}return""}function at(x){if(!x)return"";const b=x.id;if(x.kind==="static")return o.breakers.has(b)?(P(b),"щиток"):x.box&&x.box.kind==="wheel"?(Se(x.box.door),"штурвал"):I(x)?(B(I(x)),"платформа"):v(x)?(T(v(x)),"дверь"):o.opens.has(b)?(k(b),"шкаф"):"";if(x.kind==="note")return f("read",{id:b,key:n.prefabOf[b].text}),"запись";if(x.kind==="part"){const N=v(x);if(N)return T(N),"дверь";const H=A(b);if(H)return k(H),"шкаф"}return""}function rt(x){if(!x)return"";if(x.kind==="static")return o.breakers.has(x.id)?"breaker":x.box&&x.box.kind==="wheel"?"wheel":I(x)?"lift":o.doors.has(x.id)?o.doors.get(x.id).want?"shut":"open":o.opens.has(x.id)?o.opens.get(x.id).want?"shut":"open":"";if(x.kind==="note")return"read";if(x.kind==="part"){const b=v(x);if(b)return o.doors.get(b).want?"shut":"open";const N=A(x.id);if(N)return o.opens.get(N).want?"shut":"open"}return""}const Bt=x=>!!x&&!o.held&&!o.noteHeld&&(x.kind==="note"||x.kind==="plate"&&K.loose(x.id)&&!Xt(x.id)||x.kind==="part"&&rn(x.id)||en(x)),en=x=>!!x&&x.kind==="static"&&!!x.box&&x.box.kind==="scrap",Ht=x=>en(x)&&u.thaw(x.id)?{...x,kind:"part",box:void 0}:x,tt=x=>!!x&&(en(x)||x.kind==="part"&&u.canSplit(x.id)||x.kind==="bolt"||x.kind==="cable"||x.kind==="plate"&&K.view(x.id).bolts.some(b=>!b)||x.kind==="static"&&o.windows.has(x.id)&&!o.windows.get(x.id).broken||x.kind==="part"&&(o.tanks.has(x.id)||u.nearJoint(x.id,x.at)));function Kt(x){if(!x)return null;if(x.kind==="bolt")return{verb:"снять"};if(x.kind==="plate")return x.seated?{verb:"прихватить"}:K.view(x.id).bolts.some(N=>!N)?{verb:"болты",n:K.view(x.id).bolts.filter(N=>!N).length}:{verb:"сорвать"};if(x.kind==="cable")return{verb:"перерезать"};if(x.kind==="note")return null;if(en(x))return{verb:"резать"};if(x.kind==="static"){const N=o.windows.get(x.id);return N&&!N.broken?{verb:"разбить"}:{verb:"нет",shell:!!x.box&&["wall","floor","ceil","stub","truss","gate"].includes(x.box.kind)}}if(x.kind==="hatch")return{verb:"нет"};if(o.tanks.has(x.id))return{verb:"взорвётся"};const b=u.nearJoint(x.id,x.at);return b&&!(o.stroke&&o.stroke.id===x.id)?{verb:"снять",j:b}:qt(x.id)?{verb:"сорвать"}:{verb:u.canSplit(x.id)?"резать":"нет"}}function bt(x){if(!x||x.kind!=="part"||!t.has(x.id))return null;const b=u.assembly(x.id);if(!rn(x.id)){const N=u.jointsOf(x.id).filter(_e=>_e.kind!=="hook"),H=N.length?N:[...b.js],q=H.length?u.jointKind(H[0]):"";return q?{why:"держится",kind:q,n:H.length}:null}return yn(x.id)?{why:"тяжело"}:null}function mt(x){if(!x)return 0;if(x.kind==="part"&&o.tanks.has(x.id))return o.tanks.get(x.id).heat/o.tanks.get(x.id).fuse;if(o.weld&&x.kind==="part")return o.weld.prog;if(o.stroke&&o.stroke.id===x.id)return o.stroke.prog;if(x.kind==="part"){const b=u.nearJoint(x.id,x.at);return b?(o.cutProg.get(b.id)||0)/b.strength:0}if(x.kind==="cable")return Math.max(o.cutProg.get("cable:"+x.id+":"+x.panel)||0,o.cutProg.get("cweld:"+x.id+":"+x.panel)||0)/Ft.cableCut;if(x.kind==="static"&&o.windows.has(x.id)){const b=o.windows.get(x.id);return 1-b.hp/b.strength}return 0}const Xt=x=>{const b=d.get(x);if(!b)return!1;const N=Ps(b,-.05,.06);return[...o.joints.values()].some(H=>H.b==="world"&&u.jointKind(H)==="seam"&&(q=>q[0]>N.x0&&q[0]<N.x1&&q[1]>N.y0&&q[1]<N.y1&&q[2]>N.z0&&q[2]<N.z1)(u.worldAt(H)))},qt=x=>o.screens.has(x)&&!le.mounted(x)&&u.jointsOf(x).every(b=>b.kind==="hook")&&u.jointsOf(x).length>0,rn=x=>{if(!x||!t.has(x)||z.has(x))return!1;if(qt(x))return!0;const b=u.assembly(x);return!b.world&&(b.ids.length===1||b.piece||!b.bolts)},yn=x=>{const b=u.assembly(x);return b.mass>Ft.lift&&(b.ids.length>1||o.pieces.has(x))&&t.kind==="rapier"},gs=x=>!u.jointsOf(x).length;function xs(x,b){o.held=x,o.turn=-1,o.drag=!b,o.carry=new Set(u.assembly(x).ids);for(const N of o.carry)t.carry(N,!0)}function bn(){for(const N of o.carry)t.carry(N,!1);const x=o.held,b=o.drag;o.carry=new Set,o.held=null,o.drag=!1,x&&t.has(x)&&!b&&t.setKinematic(x,!1)}function qn(x){if(o.noteHeld)return!1;if(o.held)return ki();if(!x)return!1;if(x=Ht(x),x.kind==="note")return p.take(x.id);if(x.kind==="plate"&&K.loose(x.id)&&Xt(x.id))return f("plate_welded",{id:x.id}),!1;if(x.kind==="plate"&&K.loose(x.id)){K.take(x.id);const b=ne.get(x.id),N="plate:"+x.id,H=b.tile||b.face==="+y"||b.face==="-y"?[0,0,0,1]:b.face[1]==="x"?Qu(ju):[0,0,0,1],q=b.tile?Zo(b):b.face[1]==="y"?[sn.w/2,.012,sn.w/2]:b.face[1]==="x"?[.012,sn.w/2,sn.w/2]:[sn.w/2,sn.w/2,.012];return t.addPart({id:N,kind:"plate",shape:"box",h:q,p:b.tile?[0,1,2].map(_e=>[b.x,b.y,b.z][_e]+ar(b)[_e]*.03):[b.x,b.y+.02,b.z],q:H,mass:b.tile?Math.max(2,si.mass*(b.u1-b.u0)*(b.v1-b.v0)):3},{}),b.tile&&ye(b.id),o.partKind.set(N,"plate"),o.partSm.set(N,Ir.plate),o.plates.set(N,x.id),f("panel_off",{id:x.id}),xs(N,!0),t.setKinematic(N,!0,s.has("ghostplate")&&b.tile),!0}if(x.kind==="part"&&rn(x.id)){const b=x.id;if(qt(b)){for(const H of u.jointsOf(b))Mt(H.id,"захват");le.calm(b)}const N=yn(b);return xs(b,!N),N||t.setKinematic(b,!0,!!(o.pieces.get(b)||{}).mate&&!s.has("rambo")),f(N?"drag":"grab",{id:b}),!0}return!1}function ki(x=null){const b=o.held,N=[...o.carry],H=o.drag;if(!b)return!1;if(bn(),H)return f("drop",{id:b}),!0;const q=o.plates.get(b);if(q&&!x){const $=t.pose(b);if(!(ne.get(q)||{}).hull&&K.seat(q,$.p))return t.remove(b),o.plates.delete(b),f("panel_seat",{id:q}),!0}if(!x&&o.screens.has(b)&&le.seat(b))return!0;o.screens.has(b)&&le.calm(b);const _e=!x&&u.snapPose(b);return _e?(t.setPose(b,_e.p,_e.q,!1),t.velocity(b,[0,0,0]),f("snap",{id:b,to:o.pieces.get(b).mate.id}),!0):(_.eject(N.length?N:[b],"отпущен"),x&&t.velocity(b,x),f(x?"throw":"drop",{id:b}),!0)}function Fs(x,b=1){if(!o.held)return!1;const N=o.held;return ki(r1(x,o.partSm.get(N)??.3,b))}function vs(x){const b=Math.cos(x.pitch),N=[-Math.sin(x.yaw)*b,Math.sin(x.pitch),-Math.cos(x.yaw)*b],H=t.half(o.held)||[.2,.2,.2],q=Math.max(...H),_e=ku.dist+q,$=Math.max(_e*b,xn.r+Math.hypot(H[0],H[2])*.75+.05),G=Math.max(x.y+Math.min(...H),x.y+x.eye-ku.drop+N[1]*_e);return[x.x-Math.sin(x.yaw)*$,G,x.z-Math.cos(x.yaw)*$]}function Os(x,b){const N=x.hinge,H=[x.p[0]-N.at[0],x.p[1]-N.at[1],x.p[2]-N.at[2]],q=w(N,b),_e=Wt(q,H);return{p:[N.at[0]+_e[0],N.at[1]+_e[1],N.at[2]+_e[2]],q:gi(q,x.q||[0,0,0,1])}}function es(x,b){const N=o.held,H=t.pose(N),q=vs(b);if(!H)return bn();const _e=[q[0]-H.p[0],q[2]-H.p[2]],$=Math.hypot(..._e);if($>Ft.dragFar)return f("drop",{id:N,why:"далеко"}),bn();const G=u.assembly(N).mass,Me=Math.min(Ft.drag,$*4),oe=$>.02?Me/$:0,Ve=[_e[0]*oe-H.v[0],_e[1]*oe-H.v[2]],Je=Math.hypot(...Ve)*G/x,Fe=Math.min(1,Ft.dragForce/(Je||1));t.impulse(N,[Ve[0]*G*Fe,0,Ve[1]*G*Fe])}function Mi(x,b){o.t+=x;for(const G of o.doors.values()){const Me=G.open,oe=G.box;!G.want&&G.open>.5&&b&&b.x>oe.x0-xn.r&&b.x<oe.x1+xn.r&&b.z>oe.z0-xn.r&&b.z<oe.z1+xn.r&&(G.want=1,f("door_blocked",{id:G.id}));const Ve=[...o.slide].filter(([Je,Fe])=>Fe.door===G.id&&t.has(Je)&&C(Je));if(Ve.some(([Je])=>u.jointsOf(Je).some(Fe=>Fe.kind!=="rail"))&&G.want!==G.open&&(G.want=G.open,f("door_welded",{id:G.id})),G.open+=Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/(G.manual&&!vt(G.id)?Ft.wheel:Ft.doorTime)),Me!==G.open)for(const[Je,Fe]of Ve)t.moveKinematic(Je,m(Fe,G.open),Fe.q);Me>.5!=G.open>.5&&t.setStatic(G.box.id,G.open<=.5)}for(const G of o.opens.values()){const Me=G.open+Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/Ft.cabTime),oe=[];let Ve=!1;for(const[Je,Fe]of o.leaf)Fe.cab===G.id&&t.has(Je)&&E(Je)&&(M(Je)&&(Ve=!0),oe.push([Je,Fe,Os(Fe,Me)]));if(Ve){G.want=G.open;continue}if(!(b&&Me!==G.open&&!s.has("thruleaf")&&oe.some(([,Je,Fe])=>ec([b.x,Math.max(Fe.p[1]-Je.h[1],Math.min(Fe.p[1]+Je.h[1],b.y+.6)),b.z],Fe,Je.h)<xn.r-.02))){G.open=Me;for(const[Je,,Fe]of oe)t.moveKinematic(Je,Fe.p,Fe.q)}}if(u.idle(),u.calm(),Xe(),Be(),Y(x,b),j(b),W(x,b),ct(b),n.climb&&b&&!o.exit){const G=n.portals.find(oe=>oe.id===n.climb.exit),Me=G&&{W:-b.x,E:b.x-n.size[0],S:-b.z,N:b.z-n.size[2]}[G.side];G&&Me>.2&&b.y>G.y0-.1&&(o.exit=!0,f("exit",{id:G.id}))}o.held&&b&&(o.drag?es(x,b):t.moveKinematic(o.held,_.hold([o.held,...[...o.carry].filter(G=>G!==o.held)],vs(b)),null));let N=0,H=0;for(const G of o.windows.values())G.broken&&!G.sealed&&(N+=(G.a1-G.a0)*(G.y1-G.y0)*(1-.8*(G.cover||0)));for(const G of n.portals){const Me=o.doors.get(G.id);!Me||Me.open>.5?H+=(G.a1-G.a0)*(G.y1-G.y0):Me.cut&&(H+=.4)}const q=2.4*N*o.p,_e=2.4*H*(1-o.p)*.3;if(o.p=Math.max(0,Math.min(1,o.p+(_e-q)*x*8/ht)),N===0&&o.p<1&&!s.has("nolife")&&(o.p=Math.min(1,o.p+Ft.life*x)),o.flow=q,N>0&&o.p>.02)for(const G of o.windows.values()){if(!G.broken||G.sealed)continue;const Me=G.box||n.statics.find(oe=>oe.id===G.id);for(const oe of t.bodies()){if(oe===o.held||o.anchored.has(oe))continue;const Ve=t.pose(oe),Je=[Math.max(Me.x0,Math.min(Ve.p[0],Me.x1)),Math.max(Me.y0,Math.min(Ve.p[1],Me.y1)),Math.max(Me.z0,Math.min(Ve.p[2],Me.z1))],Fe=[Je[0]-Ve.p[0],Je[1]-Ve.p[1]+.25,Je[2]-Ve.p[2]],y=Math.hypot(...Fe)||1,F=Ft.pull*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+y*y);F<Ft.pullMin||(Dt(oe)||t.release(oe),t.impulse(oe,Fe.map(X=>X/y*F*x*(t.mass(oe)||1))),Math.hypot(Je[0]-Ve.p[0],Je[1]-Ve.p[1],Je[2]-Ve.p[2])<Ft.eject&&Ze(oe,G)&&(de(oe),o.ejected.push(oe),f("ejected",{id:oe,window:G.id})))}if(b){const oe=[G.at[0]-b.x,G.at[2]-b.z],Ve=Math.hypot(...oe)||1,Je=Ft.pull*.35*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+Ve*Ve);b.kx=(b.kx||0)+oe[0]/Ve*Je*x,b.kz=(b.kz||0)+oe[1]/Ve*Je*x}}for(const G of o.windows.values()){if(G.broken)continue;const Me=n.statics.find(oe=>oe.id===G.id);for(const oe of t.bodies()){if(oe===o.held)continue;const Ve=t.pose(oe),Je=Math.hypot(...Ve.v),Fe=t.aabb(oe);if(Je>5&&Fe.x0<Me.x1+.05&&Fe.x1>Me.x0-.05&&Fe.y0<Me.y1&&Fe.y1>Me.y0&&Fe.z0<Me.z1+.05&&Fe.z1>Me.z0-.05){ze(G.id,"удар "+oe);break}}}for(const G of n.hatches){if(!O.has(G.id)&&!s.has("alltrap"))continue;let Me=o.hatchOpen.get(G.id)||0;for(const oe of t.bodies()){if(oe===o.held)continue;const Ve=t.pose(oe);Ve.p[0]>G.x0&&Ve.p[0]<G.x1&&Ve.p[2]>G.z0&&Ve.p[2]<G.z1&&Ve.p[1]<.6&&(Me||f("hatch_open",{id:G.id,by:oe}),Me=Math.max(Me,.01),(Ve.p[1]<-.05||o.t-(o.hatchSeen?.[oe]??o.t)>Ft.hatchBurn)&&(de(oe),o.burned.push({id:oe,hatch:G.id}),o.flash=Math.max(o.flash,.6),f("burned",{id:oe,hatch:G.id})),o.hatchSeen=o.hatchSeen||{},oe in o.hatchSeen||(o.hatchSeen[oe]=o.t))}b&&b.x>G.x0&&b.x<G.x1&&b.z>G.z0&&b.z<G.z1&&b.y<.1&&(Me||f("hatch_open",{id:G.id,by:"player"}),Me=Math.max(Me,.01),o.deaths++,f("death",{cause:"hatch",id:G.id}),b.respawn&&b.respawn()),Me&&(Me=Math.min(1,Me+x/.35)),Me&&Me>=1&&![...t.bodies()].some(oe=>{const Ve=t.pose(oe);return Ve.p[0]>G.x0&&Ve.p[0]<G.x1&&Ve.p[2]>G.z0&&Ve.p[2]<G.z1})&&o.t-(o.hatchClose?.[G.id]??0)>2&&(o.hatchClose=o.hatchClose||{},o.hatchClose[G.id]=o.t,Me=0,f("hatch_close",{id:G.id})),o.hatchOpen.set(G.id,Me)}if(b){const G=b.input||{},Me=Math.abs(G.forward||0)+Math.abs(G.strafe||0)>.1,oe=G.forward||0,Ve=G.strafe||0,Je=Math.sin(b.yaw),Fe=Math.cos(b.yaw),y=[-Je*oe+Fe*Ve,-Fe*oe-Je*Ve];if(Me)for(const F of t.bodies()){if(F===o.held||(o.partSm.get(F)??1)>Ft.light||!gs(F))continue;const X=t.aabb(F);if(!X||X.y0>b.y+.6||X.y1<b.y+.02||X.x0>b.x+.6||X.x1<b.x-.6||X.z0>b.z+.6||X.z1<b.z-.6)continue;const se=t.pose(F),he=Math.max(X.y0,Math.min(X.y1,b.y+.3));if(ec([b.x,he,b.z],se,t.half(F),ae(F))>xn.r+.05)continue;const ve=se.p[0]-b.x,me=se.p[2]-b.z,Ie=Math.hypot(ve,me)||1,ce=[ve/Ie,me/Ie];if(ce[0]*y[0]+ce[1]*y[1]<.2)continue;const ee=se.v[0]*ce[0]+se.v[2]*ce[1];ee<Ft.push&&!s.has("nopush")&&t.velocity(F,[se.v[0]+ce[0]*(Ft.push-ee),Math.max(se.v[1],.3),se.v[2]+ce[1]*(Ft.push-ee)])}t.setPlayer({x:b.x,y:b.y,z:b.z,h:b.h||xn.stand})}const $=t.step(x);if(le.step(),o.kicks.length)for(const G of o.kicks.splice(0))t.has(G.id)&&t.impulseAt(G.id,G.v,G.at);for(const G of t.bodies()){if(G===o.held||o.carry.has(G)&&!o.drag)continue;const Me=t.aabb(G);if(!Me||Me.x0>-.01&&Me.z0>-.01&&Me.x1<n.size[0]+.01&&Me.z1<n.size[2]+.01&&Me.y0>-.06&&Me.y1<n.size[1]+.01||_.depth(G)<.02)continue;const oe=u.assembly(G);!oe.world&&!o.ejected.includes(G)&&_.eject(oe.ids,"сеть")}for(const G of t.bodies())t.pose(G).p[1]<-3&&(de(G),f("lost",{id:G}));return o.flash=Math.max(0,o.flash-x*2),$}function U(x){const b=n.statics.filter(H=>!(H.kind==="glass"&&(o.windows.get(H.id)||{}).broken)&&!(H.kind==="door"&&(o.doors.get(H.door)||{}).open>.5)&&H.kind!=="note"),N=[];if(!s.has("ghost"))for(const H of t.bodies()){if((H===o.held||o.carry.has(H))&&!s.has("rideheld"))continue;const q=t.aabb(H);q&&N.push(...Ql(H,t.pose(H),t.half(H),q,x?x.x:0,x?x.z:0,ae(H)))}for(const H of o.merged)H.bb=H.bb||Re(H),N.push(...Ql(H.id,H,null,H.bb,x?x.x:0,x?x.z:0,H.poly.cells?H.poly:H.poly.faces));return o.extra=N,{col:{boxes:b,circles:[]},extra:N,soft:[]}}const ae=x=>{const b=t.poly(x);return b?b.cells?b:b.faces:null};function Re(x){const b={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const N of x.poly.faces)for(const H of N.v){const q=ln(x,H);b.x0=Math.min(b.x0,q[0]),b.x1=Math.max(b.x1,q[0]),b.y0=Math.min(b.y0,q[1]),b.y1=Math.max(b.y1,q[1]),b.z0=Math.min(b.z0,q[2]),b.z1=Math.max(b.z1,q[2])}return b}function Ee(){return{v:1,room:n.id,t:+o.t.toFixed(3),p:+o.p.toFixed(4),joints:[...o.joints.keys()],cut:[...o.cutProg].map(([x,b])=>[x,+b.toFixed(3)]),panels:[...n.panels.map(x=>x.id),...h.filter(x=>{const b=K.view(x.id);return b.plate!=="on"||b.seated||b.bolts.some(N=>N)}).map(x=>x.id)].map(x=>({id:x,...K.view(x)})),tiles:o.openTiles.slice(),filled:[...o.filled],hulls:[...o.hulls.keys()],screens:le.snapshot(),cables:[...o.cablesCut],cablesNet:$e.snapshot(),lifts:[...z].map(([x,b])=>[x,+b.y.toFixed(4),b.want]),manual:[...o.doors].filter(([,x])=>x.manual).map(([x])=>x),breakers:[...o.breakers],doors:[...o.doors].map(([x,b])=>[x,b.want]),opens:[...o.opens].map(([x,b])=>[x,b.want]),windows:[...o.windows].filter(([,x])=>x.broken).map(([x])=>x),tanks:[...o.tanks].map(([x,b])=>[x,+b.heat.toFixed(3),b.gone]),hp:Math.round(o.hp),exit:o.exit,cut2:u.snapshot(),notes:p.snapshot(),leaf:[...o.leaf].filter(([x])=>o.pieces.has(x)).map(([x,b])=>[x,b.cab,b.hinge,b.p,b.q]),slide:[...o.slide].filter(([x])=>o.pieces.has(x)),removed:o.removed.slice(),burned:o.burned.slice(),ejected:o.ejected.slice(),plates:[...o.plates],bodies:t.bodies().map(x=>{const b=t.pose(x);return{id:x,p:b.p.map(N=>+N.toFixed(4)),q:b.q.map(N=>+N.toFixed(5)),sleep:b.sleep,free:rn(x)}})}}function Ae(x){if(!x||x.room!==n.id)throw new Error("снимок другой комнаты");o.t=x.t,o.p=x.p;for(const b of[...o.joints.keys()])x.joints.includes(b)||(o.joints.delete(b),t.unjoint(b));o.cutProg=new Map(x.cut);for(const b of x.panels){for(let N=0;N<4;N++)b.bolts[N]&&K.cut(b.id,N,99);b.plate==="off"&&K.take(b.id),b.plate==="off"&&b.seated}for(const b of x.filled||[]){o.filled.add(b),Ne(d.get(b));for(const N of[...o.joints.values()].filter(H=>H.prefab===b))x.joints.includes(N.id)||(o.joints.delete(N.id),t.unjoint(N.id))}o.openTiles=(x.tiles||[]).slice(),be();for(const b of x.hulls||[])Ue(b),t.remove("plate:"+b),o.plates.delete("plate:"+b);le.restore(x.screens);for(const[b,N,H]of x.lifts||[]){const q=z.get(b);q&&(q.y=N,q.want=H,t.moveKinematic(b,[q.pt.p[0],N,q.pt.p[2]],[0,0,0,1]))}for(const b of x.manual||[]){const N=o.doors.get(b);N&&(N.manual=!0)}x.cablesNet?$e.restore(x.cablesNet):(o.cableBreaks=new Map((x.cables||[]).map(b=>[b,[[0,-.16,0]]])),o.cablesCut=new Set(x.cables)),o.breakers=new Map(x.breakers);for(const[b,N]of x.doors){const H=o.doors.get(b);H&&(H.want=H.open=N,t.setStatic(H.box.id,N<=.5))}for(const[b,N]of x.opens){const H=o.opens.get(b);H&&(H.want=H.open=N)}for(const b of x.windows)(x.hulls||[]).includes(b)||je(b);for(const[b,N,H]of x.tanks){const q=o.tanks.get(b);q&&(q.heat=N,q.gone=H)}o.removed=x.removed.slice(),o.burned=x.burned.slice(),o.ejected=x.ejected.slice();for(const b of x.removed)t.has(b)&&t.remove(b);for(const[b,N]of x.plates){const H=x.bodies.find(_e=>_e.id===b),q=ne.get(N);!H||!q||(t.addPart({id:b,kind:"plate",shape:"box",h:q.tile?Zo(q):q.face[1]==="y"?[sn.w/2,.012,sn.w/2]:q.face[1]==="x"?[.012,sn.w/2,sn.w/2]:[sn.w/2,sn.w/2,.012],p:H.p,q:H.q,mass:3},{}),o.partKind.set(b,"plate"),o.partSm.set(b,Ir.plate),o.plates.set(b,N))}u.restoreBodies(x.cut2);for(const b of x.bodies)t.has(b.id)&&(b.free&&t.release(b.id),t.setPose(b.id,b.p,b.q));u.restoreJoints(x.cut2);for(const b of x.bodies)t.has(b.id)&&t.setPose(b.id,b.p,b.q);p.restore(x.notes),Be(!0),x.hp!==void 0&&(o.hp=x.hp),o.exit=!!x.exit;for(const b of[...o.leaf.keys()])t.has(b)||o.leaf.delete(b);for(const b of[...o.slide.keys()])t.has(b)||(o.doors.get(o.slide.get(b).door).cut=!0,o.slide.delete(b));for(const[b,N]of x.slide||[])t.has(b)&&o.slide.set(b,N);for(const[b,N,H,q,_e]of x.leaf||[])t.has(b)&&o.leaf.set(b,{cab:N,hinge:H,p:q,q:_e,h:t.half(b)});It(),f("restored",{bodies:x.bodies.length,joints:x.joints.length})}function je(x){const b=o.windows.get(x);b&&(b.broken=!0,b.hp=0,t.setStatic(x,!1))}return{S:o,C:n,phys:t,panels:K,danger:O,weld:(x,b)=>u.weld(x,b),cutter:u,notes:p,shell:_,doorOf:v,anchors:Be,standing:Ke,seamLoads:zt,seamCap:ie,fallRule:yt,burden:L,turnHeld:R,grabbable:rn,heavy:yn,grabInfo:bt,cutInfo:Kt,aimGrip:ke,aimWeld:Ye,isScrap:en,boltAt:(x,b)=>te(ne.get(x),b),tiles:h,tileOf:x=>d.get(x),monitors:le,screenOn:x=>vt(x)&&le.on(x),coverOf:Oe,blowHull:Ue,letGo:bn,powered:()=>it,isOn:vt,aim:Q,cut:Le,use:at,grab:qn,drop:ki,throwHeld:Fs,step:Mi,playerCol:U,usable:rt,canGrab:Bt,canCut:tt,progress:mt,explode:Ce,cutJoint:Mt,toggleDoor:T,toggleBreaker:P,toggleCab:k,breakWindow:ze,snapshot:Ee,restore:Ae,exposedCables:He,holdPoint:vs,cableInfo:x=>$e.info(x,vt),cables:$e,lifts:z,toggleLift:B,crank:Se,liftOf:I}}const c_={lineH:.085},nf=7,sf=n=>Object.keys(n.attributes).sort().join(",");function u_(n,e=new Set){const t=new Map,i=new Map,s=new WeakMap;let r=!0;function a(v){let w=s.get(v);return w||(w=v.index?v.toNonIndexed():v,s.set(v,w)),w}function l(v,w){let E=t.get(v);if(E&&E.attrs!==sf(w))return null;if(!E){const M=new Hh(16,4096,0,v);M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,M.perObjectFrustumCulled=!1,M.sortObjects=!1,M.userData.batch=!0,n.add(M),E={bm:M,attrs:sf(w),geo:new Map,n:0,verts:0,cap:16,vcap:4096},t.set(v,E)}return E}function c(v,w){if(v.n+1>v.cap&&(v.cap*=2,v.bm.setInstanceCount(v.cap)),v.verts+w>v.vcap){for(;v.verts+w>v.vcap;)v.vcap*=2;v.bm.setGeometrySize(v.vcap,0)}}function o(v){if(!v.isMesh||v.isInstancedMesh||v.userData.batch||i.has(v)||Array.isArray(v.material)||!v.geometry)return;const w=a(v.geometry),E=l(v.material,w);if(!E)return;let M=E.geo.get(w);M===void 0?(c(E,w.attributes.position.count),M=E.bm.addGeometry(w),E.geo.set(w,M),E.verts+=w.attributes.position.count):c(E,0);const A=E.bm.addInstance(M);E.n++,i.set(v,{b:E,iid:A,g:w}),e.has("twice")||v.layers.set(nf)}const f=v=>v.traverse(o);function h(v){const w=i.get(v);if(w){if(w.b.bm.deleteInstance(w.iid),w.b.n--,![...i.values()].some(E=>E!==w&&E.g===w.g)){const E=w.b.geo.get(w.g);E!==void 0&&(w.b.bm.deleteGeometry(E),w.b.geo.delete(w.g),w.b.verts-=w.g.attributes.position.count)}i.delete(v),v.layers.set(0)}}const d=v=>v.traverse(h),p=v=>{for(let w=v;w;w=w.parent)if(!w.visible)return!1;return!0};function u(){if(r){n.updateMatrixWorld();for(const[v,w]of i)w.b.bm.setMatrixAt(w.iid,v.matrixWorld),w.b.bm.setVisibleAt(w.iid,p(v))}}function _(){r=!1;for(const v of t.values())v.bm.visible=!1;for(const v of i.keys())v.layers.set(0)}function g(){r=!0;for(const v of t.values())v.bm.visible=!0;if(!e.has("twice"))for(const v of i.keys())v.layers.set(nf);u()}const m=()=>r?[...i.keys()].filter(v=>v.layers.isEnabled(0)).length:0;return{adopt:f,drop:d,sync:u,off:_,on:g,stats:()=>({batches:[...t.values()].filter(v=>v.n>0).length,members:i.size,doubled:m()}),has:v=>i.has(v)}}const sl={move:.012,turn:.02};function f_(n,e=new Set){const t=new Map;let i=0;const s=r=>{i++,n(r[0],r[2])};return{see(r,a){const l=t.get(r);if(!a){l&&(t.delete(r),e.has("stillshadow")||s(l.p));return}if(!l){t.set(r,{p:a.p.slice(),q:a.q.slice()}),e.has("stillshadow")||s(a.p);return}const c=Math.hypot(a.p[0]-l.p[0],a.p[1]-l.p[1],a.p[2]-l.p[2]),o=1-Math.abs(a.q[0]*l.q[0]+a.q[1]*l.q[1]+a.q[2]*l.q[2]+a.q[3]*l.q[3]);c<sl.move&&o<sl.turn*sl.turn/8||(e.has("stillshadow")||(s(l.p),c>.5&&s(a.p)),l.p=a.p.slice(),l.q=a.q.slice())},sweep(r){for(const a of[...t.keys()])if(!r(a)){const l=t.get(a);t.delete(a),e.has("stillshadow")||s(l.p)}},touched:()=>i}}const jt={bevel:0},kn=Math.PI/2,sc=new _n,ko=new _n,rl=new ue,d_={wood:9071173,orange:13132830,teal:3112838,white:14276559,steel:11910338,steelDark:4869458,pad:10129258,copper:11036474,yellow:13672480,glass:10470616,O2:3108792,N2:3948356,H2:12071978};function nn(n,e,t){Cs(e[2],n.quaternion),t&&n.quaternion.multiply(sc.set(t[0],t[1],t[2],t[3])),Zn(e[0],e[1],e[2],n.position)}function gr(n,e,t){const i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new Xo(i);return s.colorSpace=Gn,s.anisotropy=4,s}function rf(n,e,t,i){const r=Math.round(e*256),a=Math.round(t*256);return gr(r,a,(l,c,o)=>{if(l.fillStyle=i?"#06121a":"#020304",l.fillRect(0,0,c,o),!i||!n)return;const f=c_.lineH*256,h=Math.round(f*.72);l.font=`600 ${h}px ui-monospace, Menlo, monospace`,l.textBaseline="top",l.fillStyle="#ffcf6a",l.fillText(n.title,10,6),l.fillStyle="#9fe3e6",(n.rows||[]).forEach((d,p)=>l.fillText(d,10,6+f*(p+1))),l.fillStyle="rgba(160,230,255,0.05)";for(let d=0;d<o;d+=4)l.fillRect(0,d,c,1)})}function h_(n,e){return gr(Math.round(n*200),Math.round(e*200),(t,i,s)=>{t.fillStyle="#05070a",t.fillRect(0,0,i,s),t.strokeStyle="rgba(190,215,230,0.55)",t.lineWidth=1.5;const r=[i*.56,s*.54];for(let a=0;a<14;a++){const l=a/14*Math.PI*2+Math.sin(a*5)*.2;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[0]+Math.cos(l)*i*.7,r[1]+Math.sin(l)*i*.7),t.stroke()}for(const a of[.08,.17])t.beginPath(),t.arc(r[0],r[1],i*a,0,7),t.stroke()})}function p_(n){return gr(256,360,(e,t,i)=>{e.fillStyle="#e8e0c8",e.fillRect(0,0,t,i),e.fillStyle="rgba(80,60,30,0.15)";for(let l=0;l<18;l++)e.fillRect(14,30+l*18,t-28,1);e.fillStyle="#2a2a33",e.font="15px Georgia, serif";const s=String(n||"").split(" ");let r="",a=34;for(const l of s){const c=r?r+" "+l:l;if(e.measureText(c).width>t-30){if(e.fillText(r,16,a),a+=18,r=l,a>i-12)break}else r=c}a<=i-12&&e.fillText(r,16,a)})}function m_(n){return gr(256,256,(e,t,i)=>{e.fillStyle="#4a4d52",e.fillRect(0,0,t,i),e.strokeStyle="#c9a227",e.lineWidth=10,e.strokeRect(12,12,t-24,i-24),e.fillStyle="#d8b030",e.font="bold 92px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function g_(n,e,{scene:t,lang:i="ru",tier:s={},mut:r=new Set}={}){const a=eo[n.kit],[l,c,o]=n.size,f=e.texts[i]||e.texts.ru,h=Sv([0,0,0],[l,c,o]),d={lamp:Gi(13624063,3.2),lampWarm:Gi(16765600,3),emerg:Gi(16722458,2.6),glowWarm:Gi(16756832,4),lampOff:new Mn({color:1776671,roughness:.6,metalness:.2})},p=r.has("nichelamp")?{emissive:2303788,emissiveIntensity:1}:{},u={niche:new Mn({color:9080982,roughness:.65,metalness:.3,...p}),nicheFrame:new Mn({color:11055288,roughness:.45,metalness:.5})},_={...Ev(h),lamp:d.lamp,emerg:d.emerg,glowWarm:d.glowWarm,...u},g=new or,m=u_(g,r);g.userData.room=n.id,t.add(g);const S=[],C=new ii,v=n.hatches.map(y=>({x0:y.x0,x1:y.x1,y0:-.36,y1:.001,z0:y.z0,z1:y.z1,id:y.id})),w=y=>[...n.portals.filter(F=>F.side===y).map(F=>({a0:F.a0,a1:F.a1,y0:F.y0,y1:F.y1})),...n.windows.filter(F=>F.side===y).map(F=>({a0:F.a0,a1:F.a1,y0:F.y0,y1:F.y1}))],E=a.dado,M=(n.base||n.statics).filter(y=>["floor","ceil","wall","stub"].includes(y.kind));let A=null;function z(y){const F=y&&y.S,X=F?F.openTiles.map(y.tileOf):[],se=new ii;ii.holes=[...n.niches.map(re=>({...re})),...v,...X.map(re=>({...fa(re),id:re.id})),...F?[...F.hulls.values()].map(re=>({...re.through,id:re.id})):[]];try{for(const re of M)re.kind==="floor"||re.kind==="stub"&&re.id.endsWith("_floor")?se.slab("floor",re.x0,re.y0,re.z0,re.x1,re.y1,re.z1,{bevel:0}):re.kind==="ceil"||re.kind==="stub"&&re.id.endsWith("_ceil")?se.slab("ceil",re.x0,re.y0,re.z0,re.x1,re.y1,re.z1,{bevel:0}):(re.kind==="wall"||re.kind==="stub")&&se.slab("wall",re.x0,re.y0,re.z0,re.x1,re.y1,re.z1,{bevel:0})}finally{ii.holes=null}for(const[re,ve,me,Ie]of[["W","x",.012,o],["E","x",l-.012,o],["S","z",.012,l],["N","z",o-.012,l]]){const ce=X.filter(et=>et.side===re).map(et=>({a0:et.u0+.02,a1:et.u1-.02,y0:0,y1:9,v0:et.v0,v1:et.v1})),ee=et=>{const _t=et.sort((st,At)=>st.a0-At.a0),Tt=[];for(const st of _t){const At=Tt[Tt.length-1];At&&st.a0<=At.a1+.02?(At.a1=Math.max(At.a1,st.a1),At.y1=Math.max(At.y1,st.y1)):Tt.push({...st})}return Tt},De=w(re).filter(et=>et.y0<E).map(et=>({...et,a0:et.a0-.1,a1:et.a1+.1,y0:0,y1:E+.1})),Qe=(et,_t,Tt)=>ee([...et,...ce.filter(st=>st.v0<Tt&&st.v1>_t)]);se.wall("wallDark",ve,me,0,Ie,.08,E,.024,Qe(De,.08,E)),se.wall("steelDark",ve,me,0,Ie,0,.08,.03,Qe(De.map(et=>({...et,y1:.2})),0,.08)),se.wall("steel",ve,me,0,Ie,E,E+.03,.03,Qe(w(re).filter(et=>et.y0<E+.03).map(et=>({...et,a0:et.a0-.12,a1:et.a1+.12,y0:0,y1:9})),E,E+.03))}for(const re of X){const ve=fa(re),me=ar(re),Ie=.012,ce=y.tileOf(re.id+".hull"),ee=ce&&F.hulls.has(ce.id);for(const[gt,hn]of[["x",0],["y",1],["z",2]]){const $n=ve[gt+"0"],cn=ve[gt+"1"],oi=(Ni,ts)=>{const ns={...ve};ns[gt+"0"]=Ni,ns[gt+"1"]=ts,se.slab("niche",ns.x0,ns.y0,ns.z0,ns.x1,ns.y1,ns.z1,{bevel:0})};if(me[hn]){const Ni=me[hn]>0?$n:cn;ee||oi(Ni-Ie/2,Ni+Ie/2)}else oi($n,$n+Ie),oi(cn-Ie,cn)}if(ce&&!ee){const gt=Ps(ce,.004,.02);se.slab("steel",gt.x0,gt.y0,gt.z0,gt.x1,gt.y1,gt.z1,{bevel:0})}const De=me.findIndex(gt=>gt),Qe="xyz"[De],et=me[De]>0?ve[Qe+"1"]:ve[Qe+"0"],_t=["x","y","z"].filter(gt=>gt!==Qe),Tt=.04,st=.035,At=(gt,hn,$n)=>{const cn={...ve};cn[Qe+"0"]=me[De]>0?et-st:et,cn[Qe+"1"]=me[De]>0?et:et+st,cn[gt+"0"]=hn,cn[gt+"1"]=$n,se.slab("nicheFrame",cn.x0,cn.y0,cn.z0,cn.x1,cn.y1,cn.z1,{bevel:0})};for(const gt of _t)At(gt,ve[gt+"0"]+Ie,ve[gt+"0"]+Ie+Tt),At(gt,ve[gt+"1"]-Ie-Tt,ve[gt+"1"]-Ie);if(!me[1]&&r.has("nichelamp")){const gt={...ve},hn=_t.find($n=>$n!=="y");gt.y0=ve.y1-Ie-.016,gt.y1=ve.y1-Ie,gt[hn+"0"]=ve[hn+"0"]+.05,gt[hn+"1"]=ve[hn+"1"]-.05,gt[Qe+"0"]=me[De]>0?et-.05:et+.03,gt[Qe+"1"]=me[De]>0?et-.03:et+.05,se.slab("lamp",gt.x0,gt.y0,gt.z0,gt.x1,gt.y1,gt.z1,{bevel:0})}}const he=se.build(_);he.userData.room=n.id,A&&(g.remove(A),A.traverse(re=>{re.isMesh&&re.geometry.dispose()})),A=he,g.add(he)}z(null);for(let y=a.beam/2;y<l;y+=a.beam)C.box("steelDark",y,c-.06,o/2,.14,.12,o,jt);C.pipe("steel",[.25,c-.22,.2],[.25,c-.22,o-.2],.05,{seg:10}),C.pipe("copper",[.42,c-.18,.2],[.42,c-.18,o-.2],.03,{seg:8});for(const y of n.portals){const se=(y.a0+y.a1)/2,he=y.a1-y.a0,re=(me,Ie,ce,ee)=>{if(y.along==="z"){const De=y.side==="W"?.025:l-.025;C.box("orange",De,Ie,me,.05,ee,ce,jt)}else{const De=y.side==="S"?.025:o-.025;C.box("orange",me,Ie,De,ce,ee,.05,jt)}};re(y.a0-.12/2,(y.y0+y.y1)/2,.12,y.y1-y.y0),re(y.a1+.12/2,(y.y0+y.y1)/2,.12,y.y1-y.y0),re(se,y.y1+.12/2,he+2*.12,.12);const ve=y.along==="z"?[y.side==="W"?.03:l-.03,y.y0+.3,y.a0-.3]:[y.a0-.3,y.y0+.3,y.side==="S"?.03:o-.03];C.box("emerg",ve[0],ve[1],ve[2],y.along==="z"?.02:.2,.05,y.along==="z"?.2:.02,jt)}for(const y of n.windows){const X=y.side==="W"||y.side==="E"?"z":"x",se={W:0,E:l,S:0,N:o}[y.side],he=y.side==="W"||y.side==="S"?1:-1,re=.04,ve=(y.a0+y.a1)/2,me=y.a1-y.a0,Ie=(ce,ee,De,Qe)=>X==="z"?C.box("steel",se+he*re/2,ee,ce,re,Qe,De,jt):C.box("steel",ce,ee,se+he*re/2,De,Qe,re,jt);Ie(y.a0-.06/2,(y.y0+y.y1)/2,.06,y.y1-y.y0+2*.06),Ie(y.a1+.06/2,(y.y0+y.y1)/2,.06,y.y1-y.y0+2*.06),Ie(ve,y.y0-.06/2,me+2*.06,.06),Ie(ve,y.y1+.06/2,me+2*.06,.06),Ie(ve,y.y0-.1,me+.3,.05)}for(const y of n.statics)y.kind==="screen"&&C.slab("steelDark",y.x0-(y.x1-y.x0>.2?.03:0),y.y0-.03,y.z0-(y.z1-y.z0>.2?.03:0),y.x1+(y.x1-y.x0>.2?.03:0),y.y1+.03,y.z1+(y.z1-y.z0>.2?.03:0),jt),y.kind==="cabinet"&&C.slab(y.mat,y.x0,y.y0,y.z0,y.x1,y.y1,y.z1,jt);for(const y of n.parts)if(y.hinge){const F=y.hinge,X=F.sg;((he,re,ve)=>{for(const me of F.ys){const Ie=(F.along==="x"?F.at[0]:F.at[2])+he,ce=F.along==="x"?F.at[2]:F.at[0],ee=ce-X*.036,De=ee+X*ve;F.along==="x"?C.slab("steel",Ie-re/2,F.at[1]+me-.05,Math.min(ee,De),Ie+re/2,F.at[1]+me+.05,Math.max(ee,De),jt):C.slab("steel",Math.min(ee,De),F.at[1]+me-.05,Ie-re/2,Math.max(ee,De),F.at[1]+me+.05,Ie+re/2,jt)}})(F.side===0?-.006:.006,.012,.04)}for(const y of n.joints)y.kind==="rivet"&&C.box("steelDark",y.at[0],y.at[1],y.at[2],.05,.05,.05,jt);for(const y of n.fixtures)C.box("steelDark",y.x,y.y-.04,y.z,y.w+.1,.08,y.l+.1,jt);const I=new Set(n.keys.map(y=>y.id)),B=new Map,D=y=>{const F=I.has(y.id)?y.id:I.has(y.prefab)?y.prefab:null;if(!F)return C;B.has(F)||B.set(F,new ii);const X=B.get(F),se=.002;return{slab:(he,re,ve,me,Ie,ce,ee,De)=>{C.slab(he,re,ve,me,Ie,ce,ee,De),X.slab(he,re-se,ve-se,me-se,Ie+se,ce+se,ee+se,De)}}};for(const y of n.statics){const F=D(y);if(y.kind==="shelf"&&C.slab(y.mat||"steel",y.x0,y.y0,y.z0,y.x1,y.y1,y.z1,{bevel:.006}),y.kind==="button"&&(F.slab("steelDark",y.x0+.03,y.y0,y.z0+.03,y.x1-.03,y.y1-.1,y.z1-.03,jt),F.slab("red",y.x0,y.y1-.1,y.z0,y.x1,y.y1,y.z1,jt)),y.kind==="wheel"){const X=[y.x1-y.x0,y.y1-y.y0,y.z1-y.z0],se=X.indexOf(Math.min(...X)),[he,re]=[0,1,2].filter(Qe=>Qe!==se),ve=[y.x0,y.y0,y.z0],me=[y.x1,y.y1,y.z1],Ie=.035,ce=(Qe,et,_t,Tt)=>{const st=ve.slice(),At=me.slice();st[he]=Qe,At[he]=et,st[re]=_t,At[re]=Tt,F.slab("yellow",st[0],st[1],st[2],At[0],At[1],At[2],jt)},ee=(ve[he]+me[he])/2,De=(ve[re]+me[re])/2;ce(ve[he],me[he],ve[re],ve[re]+Ie),ce(ve[he],me[he],me[re]-Ie,me[re]),ce(ve[he],ve[he]+Ie,ve[re],me[re]),ce(me[he]-Ie,me[he],ve[re],me[re]),ce(ee-.012,ee+.012,ve[re],me[re]),ce(ve[he],me[he],De-.012,De+.012)}if(y.kind==="rail"){const X=y.x1-y.x0>y.z1-y.z0?"x":"z",se=y[X+"0"],he=y[X+"1"],re=y.draw||"steel",ve=(me,Ie,ce,ee)=>X==="x"?F.slab(re,me,ce,y.z0,Ie,ee,y.z1,jt):F.slab(re,y.x0,ce,me,y.x1,ee,Ie,jt);ve(se,he,y.y1-.05,y.y1),ve(se,he,y.y0+.48,y.y0+.52);for(let me=se;me<=he-.03+1e-6;me+=Math.max(.3,(he-se)/Math.max(1,Math.round((he-se)/.5))))ve(me,Math.min(he,me+.04),y.y0,y.y1);ve(he-.04,he,y.y0,y.y1)}else y.draw&&F.slab(y.draw,y.x0,y.y0,y.z0,y.x1,y.y1,y.z1,y.bevel?{bevel:y.bevel}:jt);if(y.kind==="pipe"){const X={W:[y.off,null],E:[l-y.off,null],S:[null,y.off],N:[null,o-y.off]}[y.side],se=he=>X[0]!==null?[X[0],y.y,he]:[he,y.y,X[1]];C.pipe(y.mat==="copper"?"copper":y.mat,se(y.a0),se(y.a1),y.r,{seg:10});for(let he=y.a0+.25;he<y.a1;he+=1){const re=se(he),ve={W:[0,null],E:[l,null],S:[null,0],N:[null,o]}[y.side];ve[0]!==null?C.slab("steelDark",Math.min(ve[0],re[0]),y.y-.02,he-.03,Math.max(ve[0],re[0]),y.y+.02,he+.03,jt):C.slab("steelDark",he-.03,y.y-.02,Math.min(ve[1],re[2]),he+.03,y.y+.02,Math.max(ve[1],re[2]),jt)}}}for(const y of n.hatches){const X=v.find(se=>se.id===y.id);C.slab("steel",y.x0-.05,-.004,y.z0-.05,y.x1+.05,.006,y.z0,jt),C.slab("steel",y.x0-.05,-.004,y.z1,y.x1+.05,.006,y.z1+.05,jt),C.slab("steel",y.x0-.05,-.004,y.z0,y.x0,.006,y.z1,jt),C.slab("steel",y.x1,-.004,y.z0,y.x1+.05,.006,y.z1,jt);for(const[se,he,re,ve]of[[X.x0,X.x1,X.z0,X.z0+.012],[X.x0,X.x1,X.z1-.012,X.z1],[X.x0,X.x0+.012,X.z0,X.z1],[X.x1-.012,X.x1,X.z0,X.z1]])C.slab("steelDark",se,X.y0,re,he,-.004,ve,jt);C.slab("steelDark",X.x0,X.y0,X.z0,X.x1,X.y0+.012,X.z1,jt)}for(const y of n.panels){const F=ga(y),X={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]}[y.face],se=.012;for(const[he,re]of[["x",0],["y",1],["z",2]]){const ve=F[he+"0"],me=F[he+"1"],Ie=(ce,ee)=>{const De={...F};De[he+"0"]=ce,De[he+"1"]=ee,C.slab("steelDark",De.x0,De.y0,De.z0,De.x1,De.y1,De.z1,{bevel:0})};if(X[re]){const ce=X[re]>0?ve:me;Ie(ce-se/2,ce+se/2)}else Ie(ve,ve+se),Ie(me-se,me)}}const Y=C.build(_);Y.userData.room=n.id,g.add(Y);const O=new Map;for(const[y,F]of B){const X=F.build(_);X.userData.room=n.id,X.userData.key=y,X.visible=!1,g.add(X),O.set(y,X)}const K=y=>{for(const F of O.values())F.visible=y},ne=new Nv(t,{spots:3,points:3});s.spots&&ne.setTier(s);const te=new Map;for(const y of n.lights)te.set(y.id,ne.add({...y,pos:y.pos.slice(),to:y.to.slice(),reach:30}));for(const y of n.portals){const F={W:[-1.2,y.y1-.2,(y.a0+y.a1)/2],E:[l+1.2,y.y1-.2,(y.a0+y.a1)/2],S:[(y.a0+y.a1)/2,y.y1-.2,-1.2],N:[(y.a0+y.a1)/2,y.y1-.2,o+1.2]}[y.side];ne.add({kind:"point",pos:F,color:a.stub.light,power:3,dist:5,reach:30})}if(c>5)for(let y=1.6;y<c-1;y+=3.2)ne.add({kind:"point",pos:[l/2,y,o-.25],color:13623551,power:4,dist:6,reach:30});ne.add({kind:"point",pos:[l/2,.4,o/2],color:16724e3,power:1.6,dist:9,reach:30,prio:.5,name:"emergency"});const Pe=y=>{const F=(n.voids||[]).find(X=>y.x0>=X.x0-.1&&y.x1<=X.x1+.1);return F?(F.z0+F.z1)/2:(y.z0+y.z1)/2},le=r.has("ductdark")?[]:n.statics.filter(y=>y.kind==="ductlamp").map(y=>ne.add({kind:"point",pos:[(y.x0+y.x1)/2,y.y0-.12,Pe(y)],color:16738888,power:3.2,dist:3.2,reach:30,prio:5,name:"duct",off:!0})),be=y=>!!y&&(n.voids||[]).some(F=>y[0]>F.x0&&y[0]<F.x1&&y[2]>F.z0&&y[2]<F.z1&&y[1]>F.y0-.2&&y[1]<F.y1+.5),ye=new Map;for(const y of n.fixtures){const F=n.lights.find(se=>se.id===y.id),X=new Pt(new $t(y.w-.06,.02,y.l-.06),F&&F.color===16765600?d.lampWarm:d.lamp);nn(X,[y.x,y.y-.09,y.z]),g.add(X),ye.set(y.id,{m:X,on:X.material})}const ge=new Map,Ne=new Map,fe=ud(),Ue=y=>{if(Ne.has(y))return Ne.get(y);const F=d_[y]??(aa[y]?aa[y][1]:9080726),X=["steel","steelDark","O2","N2","H2"].includes(y),se=new Mn({color:F,roughness:X?.45:.7,metalness:X?.7:.1,map:X?fe.metal.map:fe.paint.map,normalMap:X?fe.metal.normalMap:fe.paint.normalMap});return Ne.set(y,se),se},Oe={wood:["#b98d55","#7d5a30","#d9b27a"],board:["#cbb488","#8f7a52","#e6d4a8"],metal:["#9aa3ab","#5c646c","#dfe6ea"]},We=new Map;function Xe(y){if(We.has(y))return We.get(y);const[F,X,se]=Oe[y],he=gr(128,128,(re,ve,me)=>{re.fillStyle=F,re.fillRect(0,0,ve,me);let Ie=7;const ce=()=>(Ie=Ie*16807%2147483647,Ie/2147483647);if(y==="metal")for(let ee=0;ee<260;ee++)re.fillStyle=ce()<.5?X:se,re.globalAlpha=.12+ce()*.25,re.fillRect(ce()*ve,Math.floor(ce()*me),10+ce()*50,1);else for(let ee=0;ee<420;ee++)re.fillStyle=ce()<.6?X:se,re.globalAlpha=.2+ce()*.4,y==="wood"?re.fillRect(ce()*ve,ce()*me,1+ce()*2,8+ce()*26):re.fillRect(ce()*ve,ce()*me,2+ce()*6,1+ce()*3);re.globalAlpha=1});return he&&(he.wrapS=he.wrapT=Yr,S.push(he)),We.set(y,he),he}const Ze=y=>["steel","steelDark","copper","glass"].includes(y)?"metal":y==="white"?"board":"wood",ht=new Map;function $e(y){if(ht.has(y))return ht.get(y);const F=Ue(y).clone(),X=Xe(Ze(y));return F.onBeforeCompile=se=>{se.uniforms.uCutMap={value:X},se.vertexShader=`attribute float aCut;
varying float vCut;
varying vec2 vCutUv;
`+se.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vCut = aCut; vCutUv = uv;`),se.fragmentShader=`uniform sampler2D uCutMap;
varying float vCut;
varying vec2 vCutUv;
`+se.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if (vCut > 0.5) diffuseColor.rgb = texture2D(uCutMap, vCutUv).rgb;`)},F.customProgramCacheKey=()=>"roomcut",ht.set(y,F),F}function pt(y){const F=[],X=[],se=[],he=[],re=new Rt,ve=new ue;for(const{poly:Ie,m:ce}of y){ce&&re.getNormalMatrix(ce);for(const ee of Ie.faces){const De=ve.set(...ee.n);ce&&De.applyMatrix3(re).normalize();const Qe=De.x,et=De.y,_t=De.z;for(let Tt=1;Tt+1<ee.v.length;Tt++)for(const st of[ee.v[0],ee.v[Tt],ee.v[Tt+1]])ve.set(st[0],st[1],st[2]),ce&&ve.applyMatrix4(ce),F.push(ve.x,ve.y,ve.z),X.push(Qe,et,_t),se.push(st[3],st[4]),he.push(ee.cut?1:0)}}const me=new fn;return me.setAttribute("position",new Ct(F,3)),me.setAttribute("normal",new Ct(X,3)),me.setAttribute("uv",new Ct(se,2)),me.setAttribute("aCut",new Ct(he,1)),me}const it=new Map;let ot=!1;const vt=new Set;function It(y){let F;if(y.shape==="cyl"){const se=y.h[0],he=y.h[1],re=[new Ai(se,se,he*2-.1,18,1),new ds(se,18,8,0,Math.PI*2,0,kn),new Ai(.025,.03,.08,10)];re[1].translate(0,he-.05,0),re[2].translate(0,he+.03,0),F=new fn;const ve=re.map(ee=>ee.toNonIndexed()),me=[],Ie=[],ce=[];for(const ee of ve)me.push(...ee.attributes.position.array),Ie.push(...ee.attributes.normal.array),ce.push(...ee.attributes.uv.array);F.setAttribute("position",new Ct(me,3)),F.setAttribute("normal",new Ct(Ie,3)),F.setAttribute("uv",new Ct(ce,2))}else{const se=y.h.map(he=>he.toFixed(3)).join(",");F=ge.get(se),F||(F=new $t(y.h[0]*2,y.h[1]*2,y.h[2]*2),F.setAttribute("aCut",new Ct(new Float32Array(F.attributes.position.count),1))),ge.set(se,F)}const X=new Pt(F,tc.has(y.kind)?$e(y.mat||y.kind):Ue(y.mat||y.kind));return X.castShadow=!0,X.receiveShadow=!0,X.userData.part=y.id,X.userData.prefab=y.prefab,g.add(X),it.set(y.id,X),X}function Dt(y,F){const X=y.hinge,se=X.along==="x",he=se?y.h[0]:y.h[2],re=y.h[1],ve=X.sg,me=y.h[se?2:0],Ie=X.side===0?1:-1,ce=gt=>{const hn=[],$n=[],cn=[];for(const Ni of gt){const ts=Ni.toNonIndexed();hn.push(...ts.attributes.position.array),$n.push(...ts.attributes.normal.array),cn.push(...ts.attributes.uv.array)}const oi=new fn;return oi.setAttribute("position",new Ct(hn,3)),oi.setAttribute("normal",new Ct($n,3)),oi.setAttribute("uv",new Ct(cn,2)),oi},ee=(gt,hn,$n,cn,oi,Ni)=>{const ts=se?new $t(cn,oi,Ni):new $t(Ni,oi,cn);return ts.translate(se?gt:$n,hn,se?$n:gt),ts},De=ve*(me+.004),Qe=.035,et=ce([ee(0,re-Qe,De,2*he,2*Qe,.008),ee(0,-re+Qe,De,2*he,2*Qe,.008),ee(-he+Qe,0,De,2*Qe,2*re,.008),ee(he-Qe,0,De,2*Qe,2*re,.008)]),_t=new Pt(et,F.material);_t.castShadow=!1,_t.receiveShadow=!0,F.add(_t);const Tt=se?X.at[0]-y.p[0]:X.at[2]-y.p[2];se?X.at[2]-y.p[2]:X.at[0]-y.p[0];const st=[ee(Ie*(he-.07),.05,ve*(me+.035),.018,.16,.018),ee(Ie*(he-.07),.12,ve*(me+.018),.014,.014,.036),ee(Ie*(he-.07),-.02,ve*(me+.018),.014,.014,.036)];for(const gt of X.ys)st.push(ee(Tt+Ie*.035,gt,ve*(me+.004),.06,.09,.006));const At=new Pt(ce(st),Ue("yellow"));At.castShadow=!1,At.receiveShadow=!0,F.add(At)}for(const y of n.parts){const F=It(y);y.hinge&&Dt(y,F),m.adopt(F)}const Mt=new Map;for(const y of n.doors){if(n.parts.some(se=>se.prefab===y.id&&se.kind==="door"))continue;const F=y.box,X=new Pt(new $t(F.x1-F.x0,F.y1-F.y0,F.z1-F.z0),Ue(y.kind==="sealed"?"red":"steelDark"));X.castShadow=!0,X.receiveShadow=!0,X.userData.door=y.id,g.add(X),m.adopt(X),Mt.set(y.id,{m:X,d:y})}const Jt=new Map,Be=a.wallT;for(const y of n.portals){const F=y.a1-y.a0,X=y.along==="z"?new $t(Be+.1,.012,F):new $t(F,.012,Be+.1),se={W:[-Be/2,(y.a0+y.a1)/2],E:[l+Be/2,(y.a0+y.a1)/2],S:[(y.a0+y.a1)/2,-Be/2],N:[(y.a0+y.a1)/2,o+Be/2]}[y.side],he=y.y0>0,re=he?y.along==="z"?new $t(.05,.16,F):new $t(F,.16,.05):X,ve=new Pt(re,he?d.lampWarm:Ue("yellow"));ve.receiveShadow=!0,nn(ve,he?y.along==="z"?[y.side==="W"?.02:l-.02,y.y0-.09,se[1]]:[se[0],y.y0-.09,y.side==="S"?.02:o-.02]:[se[0],.006,se[1]]),g.add(ve),Jt.set(y.id,ve)}const Ke=new Mn({color:10470616,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),lt=new Map;for(const y of n.windows){const F=n.statics.find(se=>se.id===y.id),X=new Pt(new $t(F.x1-F.x0,F.y1-F.y0,F.z1-F.z0),Ke);nn(X,[(F.x0+F.x1)/2,(F.y0+F.y1)/2,(F.z0+F.z1)/2]),X.userData.window=y.id,g.add(X),lt.set(y.id,X)}const ut=gr(512,256,(y,F,X)=>{y.fillStyle="#01030a",y.fillRect(0,0,F,X);for(let se=0;se<260;se++){const he=Math.random();y.fillStyle=`rgba(${200+he*55},${210+he*45},255,${.3+he*.7})`,y.fillRect(Math.random()*F,Math.random()*X,he>.92?2:1,he>.92?2:1)}});for(const y of n.windows){const F=new Pt(new qi((y.a1-y.a0)*3,(y.y1-y.y0)*3),new Ls({map:ut,toneMapped:!1})),X=3,se={W:[-X,null],E:[l+X,null],S:[null,-X],N:[null,o+X]}[y.side],he=(y.a0+y.a1)/2,re=(y.y0+y.y1)/2,ve=se[0]!==null?[se[0],re,he]:[he,re,se[1]],me={W:kn,E:-kn,S:0,N:Math.PI}[y.side];nn(F,ve,[0,Math.sin(me/2),0,Math.cos(me/2)]),g.add(F)}const ie=new Map;for(const y of n.texts){const F=n.statics.find(ce=>ce.id===y.id)||(n.screenBoxes||[]).find(ce=>ce.id===y.id),X=n.prefabOf[y.id],se=X.wall,he={W:kn,E:-kn,S:0,N:Math.PI}[se],re=.004,ve={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[se],me=se==="W"?F.x1:se==="E"?F.x0:(F.x0+F.x1)/2,Ie=se==="S"?F.z1:se==="N"?F.z0:(F.z0+F.z1)/2;if(y.kind==="screen"){const ce=rf(f[y.key],y.w,y.h,!0),ee=new Pt(new qi(y.w,y.h),new Ls({map:ce,toneMapped:!1,color:16777215}));nn(ee,[me+ve[0]*re,(F.y0+F.y1)/2,Ie+ve[1]*re],[0,Math.sin(he/2),0,Math.cos(he/2)]),ee.userData.screen=y.id,g.add(ee),ie.set(y.id,{m:ee,texOn:ce,texOff:rf(null,y.w,y.h,!1),texBad:h_(y.w,y.h),t:y,at:[me+ve[0]*re,(F.y0+F.y1)/2,Ie+ve[1]*re],yaw:[0,Math.sin(he/2),0,Math.cos(he/2)],body:n.parts.some(De=>De.id===y.id&&De.kind==="monitor")?y.id:null,home:[(F.x0+F.x1)/2,(F.y0+F.y1)/2,(F.z0+F.z1)/2]}),ce&&S.push(ce)}else{const ce=p_(f[y.key]),ee=new Pt(new qi(.21,.3),new Mn({map:ce,roughness:.9,metalness:0,emissive:2761750,emissiveIntensity:.4}));nn(ee,[me+ve[0]*re,(F.y0+F.y1)/2,Ie+ve[1]*re],[0,Math.sin(he/2),0,Math.cos(he/2)]),ee.userData.note=y.id,g.add(ee),ie.set(y.id,{m:ee,note:!0,t:y})}}const zt=new Map,ft=new Map;for(const y of n.statics.filter(F=>F.kind==="breaker")){const F=new Pt(new $t(.05,.16,.05),Ue("red")),X=n.prefabOf[y.prefab],se={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[X.wall],he=X.wall==="W"?y.x1:X.wall==="E"?y.x0:(y.x0+y.x1)/2,re=X.wall==="S"?y.z1:X.wall==="N"?y.z0:(y.z0+y.z1)/2;F.userData.base=[he+se[0]*.04,(y.y0+y.y1)/2,re+se[1]*.04],F.userData.side=X.wall;const ve=new Pt(new $t(X.wall==="W"||X.wall==="E"?.005:y.x1-y.x0,.04,X.wall==="W"||X.wall==="E"?y.z1-y.z0:.005),Ue("yellow"));nn(ve,[he+se[0]*.003,y.y1-.05,re+se[1]*.003]),g.add(ve),g.add(F),zt.set(y.prefab,F);const me=new Pt(new $t(y.x1-y.x0,y.y1-y.y0,y.z1-y.z0),Ue("steelDark"));nn(me,[(y.x0+y.x1)/2,(y.y0+y.y1)/2,(y.z0+y.z1)/2]),me.castShadow=!0,me.receiveShadow=!0,g.add(me),ft.set(y.prefab,me)}const ct=new Map;for(const y of n.hatches){const F=m_(y.number),X=new Pt(new $t(y.x1-y.x0-.02,.03,y.z1-y.z0-.02),new Mn({map:F,roughness:.6,metalness:.5}));X.receiveShadow=!0,X.userData.hatch=y.id,g.add(X),ct.set(y.id,{m:X,h:y})}const qe=new Pt(new qi(.85,.85),d.glowWarm);qe.visible=!1,g.add(qe);const yt={plate:new Mn({color:8094344,metalness:.55,roughness:.5,vertexColors:!0}),bolt:new Mn({color:11910338,metalness:.8,roughness:.35}),head:new Mn({color:2369323,metalness:.4,roughness:.5})},W=(()=>{const y=sn.w,F=.03,X=[[y,y,.018,0,0,.009,8094344]];for(const ce of[-1,1])X.push([y+2*F,F,.004,0,ce*(y/2+F/2),.002,14856732]),X.push([F,y,.004,ce*(y/2+F/2),0,.002,14856732]);const se=[],he=[],re=[],ve=[],me=new St;for(const[ce,ee,De,Qe,et,_t,Tt]of X){const st=new $t(ce,ee,De).toNonIndexed();st.translate(Qe,et,_t),se.push(...st.attributes.position.array),he.push(...st.attributes.normal.array),ve.push(...st.attributes.uv.array),me.set(Tt);for(let At=0;At<st.attributes.position.count;At++)re.push(me.r/.48,me.g/.51,me.b/.53)}const Ie=new fn;return Ie.setAttribute("position",new Ct(se,3)),Ie.setAttribute("normal",new Ct(he,3)),Ie.setAttribute("uv",new Ct(ve,2)),Ie.setAttribute("color",new Ct(re,3)),Ie})(),j=(()=>{const y=sn.w,F=.035,X=[[y,F,.02,0,y/2-F/2,.01],[y,F,.02,0,-y/2+F/2,.01],[F,y,.02,y/2-F/2,0,.01],[F,y,.02,-y/2+F/2,0,.01]];for(let ce=0;ce<5;ce++)X.push([y-2*F,.022,.012,0,-y/2+F+(ce+.5)*(y-2*F)/5,.012,!0]);const se=[],he=[],re=[],ve=[],me=new St(6120555);for(const[ce,ee,De,Qe,et,_t,Tt]of X){const st=new $t(ce,ee,De).toNonIndexed();Tt&&st.rotateX(.6),st.translate(Qe,et,_t),se.push(...st.attributes.position.array),he.push(...st.attributes.normal.array),ve.push(...st.attributes.uv.array);for(let At=0;At<st.attributes.position.count;At++)re.push(me.r/.48,me.g/.51,me.b/.53)}const Ie=new fn;return Ie.setAttribute("position",new Ct(se,3)),Ie.setAttribute("normal",new Ct(he,3)),Ie.setAttribute("uv",new Ct(ve,2)),Ie.setAttribute("color",new Ct(re,3)),Ie})(),L=new Map,R=y=>{if(y&&y.tile){const F=Zo(y),X=F.map(se=>se.toFixed(3)).join();if(!L.has(X)){const se=new $t(F[0]*2,F[1]*2,F[2]*2);se.setAttribute("color",new Ct(new Float32Array(se.attributes.position.count*3).fill(1),3)),L.set(X,se)}return L.get(X)}return y&&y.panel==="vent"?j:W},J=(y,F)=>n.panels.find(X=>X.id===F)||y.tileOf(F),we={"+y":[-kn,0],"-y":[kn,0],"+x":[0,kn],"-x":[0,-kn],"+z":[0,0],"-z":[0,Math.PI]},de=new Map;for(const y of n.panels){const F=new Pt(R(y),yt.plate),[X,se]=we[y.face],he=new In(X,se,0,"YXZ"),re=new _n().setFromEuler(he),ve={"+y":[0,.003,0],"-y":[0,-.003,0],"+x":[.003,0,0],"-x":[-.003,0,0],"+z":[0,0,.003],"-z":[0,0,-.003]}[y.face];nn(F,[y.x+ve[0],y.y+ve[1],y.z+ve[2]],[re.x,re.y,re.z,re.w]),F.receiveShadow=!0,F.userData.panel=y.id,g.add(F),m.adopt(F),de.set(y.id,{m:F,q:[re.x,re.y,re.z,re.w]})}const Ce=new fi(new Ai(sn.bolt*.6,sn.bolt*.72,.014,6),yt.head,Math.max(1,n.panels.length*4));Ce.count=n.panels.length*4,g.add(Ce);const ze=n.tiles||[];ze.filter(y=>!y.hull);const Se=new fi(new Ai(.017,.021,.012,6),yt.head,Math.max(1,ze.length*4));Se.castShadow=!1,Se.frustumCulled=!1,g.add(Se);const T=new ue(0,1,0),k=new ue;let P="";function Z(y){const F=y.S,X=`${F.evN}:${F.carveN||0}`;if(X===P)return;P=X;let se=0;for(const he of ze){if(he.hull&&!(F.openTiles.includes(he.tileOf)&&!F.hulls.has(he.id)))continue;const re=y.panels.view(he.id);if(re.plate==="on")for(let ve=0;ve<4;ve++){if(re.bolts[ve])continue;const me=Jo(he,ve),Ie=ar(he);Le.position.copy(Zn(me[0]-Ie[0]*.014,me[1]-Ie[1]*.014,me[2]-Ie[2]*.014,rl)),Le.quaternion.copy(Cs(me[2])).multiply(sc.setFromUnitVectors(T,k.set(Ie[0],Ie[1],Ie[2]))),Le.scale.setScalar(1),Le.updateMatrix(),Se.setMatrixAt(se++,Le.matrix)}}Se.count=se,Se.instanceMatrix.needsUpdate=!0,V!==(F.carveN||0)&&(V=F.carveN||0,z(y),en=!0)}let V=0;const xe={pad:[new $t(1,1,1),"pad"],tray:[new $t(1,1,1),"steelDark"],jbox:[new $t(1,1,1),"yellow"],tubeC:[new Ai(.5,.5,1,8),"copper"],tubeS:[new Ai(.5,.5,1,8),"steel"]},pe={};for(const y of Object.keys(xe)){const F=new fi(xe[y][0],Ue(xe[y][1]),160);F.frustumCulled=!1,F.castShadow=!1,F.receiveShadow=!0,F.visible=!1,F.count=0,g.add(F),pe[y]=F}function Q(y){const F={};for(const X of Object.keys(xe))F[X]=0;for(const X of n.parts){if(!X.fill)continue;const se=y.phys.pose(X.id);if(!se)continue;const he=X.kind==="tube"?X.mat==="copper"?"tubeC":"tubeS":X.kind;if(F[he]>=160)continue;nn(Le,se.p,se.q);const re=X.h;if(X.kind==="tube"){const ve=re.indexOf(Math.max(...re));ve===0&&Le.quaternion.multiply(ko.setFromAxisAngle(b,-kn)),ve===2&&Le.quaternion.multiply(ko.setFromAxisAngle(k.set(1,0,0),kn));const me=Math.min(...re)*2;Le.scale.set(me,Math.max(...re)*2,me)}else Le.scale.set(re[0]*2,re[1]*2,re[2]*2);Le.updateMatrix(),pe[he].setMatrixAt(F[he]++,Le.matrix)}for(const X of Object.keys(xe))pe[X].count=F[X],pe[X].visible=F[X]>0,F[X]&&(pe[X].instanceMatrix.needsUpdate=!0)}const Te=new Map;function Ye(y){for(const[F]of y.S.hulls){if(Te.has(F))continue;const X=y.S.windows.get(F),se=new Pt(new qi((X.a1-X.a0)*6,(X.y1-X.y0)*6),new Ls({map:ut,toneMapped:!1})),he=3,re={W:[-he,null],E:[l+he,null],S:[null,-he],N:[null,o+he]}[X.side],ve=(X.a0+X.a1)/2,me=(X.y0+X.y1)/2,Ie={W:kn,E:-kn,S:0,N:Math.PI}[X.side];nn(se,re[0]!==null?[re[0],me,ve]:[ve,me,re[1]],[0,Math.sin(Ie/2),0,Math.cos(Ie/2)]),g.add(se),Te.set(F,se)}}const ke={live:new Mn({color:12071978,roughness:.5,metalness:.1}),dead:new Mn({color:2761252,roughness:.8})};let He=null;function Ge(y=new Map,F=[]){He&&(g.remove(He),He.geometry.dispose());const X=new ii,se=(re,ve,me)=>Math.abs((re[0]===ve[0]?re[0]:me[0])-me[0])<.001&&Math.abs((re[2]===ve[2]?re[2]:me[2])-me[2])<.001&&me[0]>=Math.min(re[0],ve[0])-.001&&me[0]<=Math.max(re[0],ve[0])+.001&&me[2]>=Math.min(re[2],ve[2])-.001&&me[2]<=Math.max(re[2],ve[2])+.001;for(const re of n.cables){const ve=re.pts,me=y.get(re.id)||[];for(let Ie=1;Ie<ve.length;Ie++){const ce=ve[Ie-1],ee=ve[Ie],De=[ee[0]-ce[0],0,ee[2]-ce[2]],Qe=Math.hypot(De[0],De[2])||1,et=[De[0]/Qe,0,De[2]/Qe],_t=me.filter(st=>se(ce,ee,st)).map(st=>(st[0]-ce[0])*et[0]+(st[2]-ce[2])*et[2]).sort((st,At)=>st-At);let Tt=0;for(const st of[..._t,Qe+.04]){const At=Math.min(Qe,st-.04);At>Tt+.001&&X.pipe("rubber",[ce[0]+et[0]*Tt,ce[1],ce[2]+et[2]*Tt],[ce[0]+et[0]*At,ce[1],ce[2]+et[2]*At],.022,{seg:8}),Tt=st+.04}}}for(const re of F)re.a&&re.b&&X.pipe("rubber",[re.a[0],re.a[1]+.03,re.a[2]],[re.b[0],re.b[1]+.03,re.b[2]],.016,{seg:6});const he=X.build({cloth:ke.live});He=he.children[0]||null,He&&(he.remove(He),He.castShadow=!1,g.add(He))}Ge(),new Gt;const Le=new dn;let at="",rt="",Bt=0,en=!1;const Ht=f_((y,F)=>ne.touch(y,F),r),tt=[],Kt=new Mn({color:11121079,roughness:.45,metalness:.3,emissive:2759180,emissiveIntensity:.8}),bt=Gi(16756832,5),mt=Math.max(1,n.joints.filter(y=>y.kind==="hinge").length),Xt=Math.max(1,n.joints.filter(y=>y.kind!=="hinge"&&y.kind!=="rivet").length),qt=new fi(new Ai(.013,.013,.1,10),Ue("yellow"),mt),rn=new fi(new ds(.011,8,6),yt.bolt,Xt),yn=new fi(new ds(.021,12,8),Gi(16753722,6),64);for(const y of[qt,rn,yn])y.frustumCulled=!1,y.castShadow=!1,y.visible=!1,y.count=0,g.add(y);let gs=[];const xs=y=>{gs=y},bn=120,qn=new fi(new ds(.016,6,4),Gi(16760944,9),bn);qn.frustumCulled=!1,qn.castShadow=!1,qn.visible=!1,qn.count=0,g.add(qn);function ki(y){const F=y.S;let X=0;for(const se of F.sparks){const he=F.t-se.t;if(!(he<0||he>.9))for(let re=0;re<se.n&&X<bn;re++){const ve=De=>{const Qe=Math.sin((re+1)*12.9898+se.seed*78.233+De*37.719)*43758.5453;return Qe-Math.floor(Qe)},me=ve(0)*Math.PI*2,Ie=.6+ve(1)*2.2,ce=-.5+ve(2)*2.6,ee=.35+ve(3)*.55;he>ee||(nn(Le,[se.at[0]+Math.cos(me)*Ie*he,se.at[1]+ce*he-4.9*he*he,se.at[2]+Math.sin(me)*Ie*he],null),Le.scale.setScalar(1.2-he/ee),Le.updateMatrix(),qn.setMatrixAt(X++,Le.matrix))}}qn.count=X,qn.visible=X>0,X&&(qn.instanceMatrix.needsUpdate=!0)}function Fs(y,F){const X=(ve,me,Ie,ce,ee)=>{nn(Le,Ie,ce),Le.scale.setScalar(ee),Le.updateMatrix(),ve.setMatrixAt(me,Le.matrix)};let se=0,he=0,re=0;for(const ve of y.S.joints.values())vt.has(ve.prefab)||(ve.kind==="hinge"&&se<mt?X(qt,se++,y.cutter.worldAt(ve),null,1):ve.kind==="dowel"&&he<Xt&&X(rn,he++,y.cutter.worldAt(ve),null,1));for(const ve of gs)re<64&&X(yn,re++,ve.at,null,ve.hot?1.35+.25*Math.sin(F*9):.85);for(const[ve,me]of[[qt,se],[rn,he],[yn,re]])ve.count=me,ve.visible=me>0,me&&(ve.instanceMatrix.needsUpdate=!0)}const vs=new ds(.0075,8,6),Os=480,es=96,Mi=new fi(vs,Kt,Os),U=new fi(new ds(.006,6,4),bt,es);for(const y of[Mi,U])y.frustumCulled=!1,y.castShadow=!1,y.visible=!1,y.count=0,g.add(y);const ae=480,Re=new fi(new $t(1,1,1),Gi(5832602,4),ae),Ee=Gi(13623551,2.2),Ae=Re.material;Re.frustumCulled=!1,Re.castShadow=!1,Re.visible=!1,Re.count=0,g.add(Re);const je=new ue,x=new ue,b=new ue(0,0,1),N=new ue,H={ok:{k:.0075,dash:0,gap:0},short:{k:.0035,dash:.018,gap:.016}};let q="";function _e(y){const F=y.cutter.preview?y.cutter.preview():null,X=F&&y.phys.pose(F.id),se=H[F&&F.ok?"ok":"short"];let he=0;const re=(ve,me)=>{const Ie=ve.distanceTo(me);Ie<1e-4||he>=ae||(Le.position.copy(ve).add(me).multiplyScalar(.5),Le.quaternion.setFromUnitVectors(b,N.copy(me).sub(ve).normalize()),Le.scale.set(se.k,se.k,Ie),Le.updateMatrix(),Re.setMatrixAt(he++,Le.matrix))};if(X)for(const[ve,me]of F.plan){const Ie=ln(X,ve),ce=ln(X,me);if(Zn(Ie[0],Ie[1],Ie[2],je),Zn(ce[0],ce[1],ce[2],x),!se.dash){re(je,x);continue}const ee=je.distanceTo(x),De=se.dash+se.gap,Qe=je.clone(),et=x.clone();for(let _t=0;_t<ee&&he<ae;_t+=De)re(je.copy(Qe).lerp(et,_t/ee),x.copy(Qe).lerp(et,Math.min(ee,_t+se.dash)/ee))}Re.material=F&&F.ok?Ae:Ee,q=he?F.ok?"ok":"short":"",Re.count=he,Re.visible=he>0,he&&(Re.instanceMatrix.needsUpdate=!0)}function $(y){const F=y.S;for(const[Ie,ce]of F.pieces)if(!it.has(Ie)){const ee=new Pt(pt([{poly:ce.poly}]),$e(ce.mat));ee.castShadow=!0,ee.receiveShadow=!0,ee.userData.part=Ie,ee.userData.prefab=ce.prefab,ee.userData.piece=!0,g.add(ee),m.adopt(ee),it.set(Ie,ee)}for(const[Ie,ce]of it)ce.userData.piece&&!F.pieces.has(Ie)&&(m.drop(ce),g.remove(ce),ce.geometry.dispose(),it.delete(Ie));if(F.merged.length!==Bt){Bt=F.merged.length,en=!0;for(const ee of tt.splice(0))g.remove(ee),ee.geometry.dispose();const Ie=new Map,ce=new dn;for(const ee of F.merged){nn(ce,ee.p,ee.q),ce.updateMatrix();const De=$e(ee.mat);Ie.has(De)||Ie.set(De,[]),Ie.get(De).push({poly:ee.poly,m:ce.matrix.clone()})}for(const[ee,De]of Ie){const Qe=new Pt(pt(De),ee);Qe.receiveShadow=!0,Qe.castShadow=!0,g.add(Qe),tt.push(Qe)}}const X=(Ie,ce,ee)=>{Le.position.copy(Zn(ee[0],ee[1],ee[2],rl)),Le.quaternion.identity(),Le.scale.setScalar(1),Le.updateMatrix(),Ie.setMatrixAt(ce,Le.matrix)};let se=0;const he=(Ie,ce)=>{const ee=y.phys.pose(Ie);if(ee)for(let De=0;De<ce.length;De++){const Qe=ce[De],et=ce[De+1]||Qe,_t=Math.hypot(Qe[0]-et[0],Qe[1]-et[1],Qe[2]-et[2]),Tt=Math.max(1,Math.round(_t/.004));for(let st=0;st<Tt&&se<Os;st++)X(Mi,se++,ln(ee,[0,1,2].map(At=>Qe[At]+(et[At]-Qe[At])*st/Tt)))}};for(const[,Ie]of F.beads)he(Ie.a,Ie.pts);Mi.count=se,Mi.visible=se>0,se&&(Mi.instanceMatrix.needsUpdate=!0),se=0;const re=F.stroke,ve=F.weld,me=re?y.phys.pose(re.id):ve?y.phys.pose(ve.a):null;if(_e(y),re&&me){const Ie=Math.max(1,Math.ceil(re.path.length/es));for(let ce=0;ce<re.path.length&&se<es;ce+=Ie)X(U,se++,ln(me,re.path[ce]))}else if(ve&&me)for(const Ie of ve.path)se<es&&X(U,se++,ln(me,Ie));U.count=se,U.visible=se>0,se&&(U.instanceMatrix.needsUpdate=!0)}function G(y,F,X,se){const he=y.S,re=y.phys;$(y),Fs(y,F),ki(y),Z(y),Q(y),Ye(y);for(const[ce,ee]of ie)if(ee.body){const De=re.pose(ce);if(!De){ee.m.visible=!1;continue}ee.m.visible=!vt.has(ce);const Qe=ln(De,[0,1,2].map(st=>ee.at[st]-ee.home[st])),et=new _n(...De.q).multiply(ko.set(...ee.yaw));nn(ee.m,Qe,[et.x,et.y,et.z,et.w]);const _t=he.screens.get(ce),Tt=_t&&_t.broken?"b":y.screenOn(ce)?"1":"0";ee.st!==Tt&&(ee.st=Tt,ee.m.material.map=Tt==="b"?ee.texBad:Tt==="1"?ee.texOn:ee.texOff,ee.m.material.needsUpdate=!0)}for(const ce of y.notes.ids()){const ee=ie.get(ce),De=y.notes.pose(ce);if(ee)if(he.noteHeld===ce&&X&&se){const Qe=Math.cos(se.pitch),et=[-Math.sin(se.yaw)*Qe,Math.sin(se.pitch),-Math.cos(se.yaw)*Qe],_t=[Math.cos(se.yaw),0,-Math.sin(se.yaw)],Tt=new _n().setFromEuler(new In(se.pitch,se.yaw,0,"YXZ"));ee.m.visible=!0,nn(ee.m,[0,1,2].map(st=>X[st]+et[st]*.5+_t[st]*.16-(st===1?.14:0)),[Tt.x,Tt.y,Tt.z,Tt.w])}else ee.m.visible=!!De&&!vt.has(ce),De&&nn(ee.m,De.p,De.q)}for(const[ce,ee]of it){const De=re.pose(ce);if(!De||vt.has(ee.userData.prefab)){ee.visible=!1;continue}ee.visible=!0,nn(ee,De.p,De.q)}for(const[ce]of he.plates)if(!it.has(ce)){const ee=new Pt(R(J(y,he.plates.get(ce))),yt.plate);ee.castShadow=!0,g.add(ee),m.adopt(ee),it.set(ce,ee),ee.userData.part=ce,ee.userData.plateLocal=!0}for(const[ce,ee]of it)if(ee.userData.plateLocal){const De=re.pose(ce);if(!De){m.drop(ee),g.remove(ee),it.delete(ce);continue}const Qe=J(y,he.plates.get(ce));if(Qe.tile){ee.visible=!0,nn(ee,De.p,De.q);continue}const et=de.get(Qe.id).q,_t=new _n(...De.q).multiply(ko.set(...et));ee.visible=!0,nn(ee,De.p,[_t.x,_t.y,_t.z,_t.w])}for(const[ce,{m:ee,d:De}]of Mt){const Qe=he.doors.get(ce),et=De.box,_t=Qe.open*((De.along==="z"?et.z1-et.z0:et.x1-et.x0)-.1);nn(ee,[(et.x0+et.x1)/2+(De.along==="x"?_t:0),(et.y0+et.y1)/2,(et.z0+et.z1)/2+(De.along==="z"?_t:0)])}for(const[ce,ee]of lt)ee.visible=!he.windows.get(ce).broken;const ve=[...y.powered()].sort().join(",")+"|"+[...he.breakers].map(([ce,ee])=>ce+ee).join(",");if(ve!==at){at=ve;for(const[ce,ee]of te)ee.off=ot||!y.isOn(ce);for(const[ce,ee]of ye)ee.m.material=y.isOn(ce)?ee.on:d.lampOff;for(const[ce,ee]of ie)!ee.note&&!ee.body&&(ee.m.material.map=y.isOn(ce)?ee.texOn:ee.texOff,ee.m.material.needsUpdate=!0);for(const[ce,ee]of zt){const De=he.breakers.get(ce)?-.5:.5,Qe=ee.userData.side;nn(ee,ee.userData.base,Qe==="W"||Qe==="E"?[0,0,Math.sin(De/2),Math.cos(De/2)]:[Math.sin(De/2),0,0,Math.cos(De/2)])}}const me=JSON.stringify([[...he.cableBreaks||[]],(he.cableLinks||[]).length]);me!==rt&&(rt=me,Ge(he.cableBreaks||new Map,he.cableLinks||[]));for(const[ce,{m:ee,h:De}]of ct){const Qe=he.hatchOpen.get(ce)||0,et=De.x0+.01,_t=Qe*1.75,Tt=(De.x0+De.x1)/2,st=(De.z0+De.z1)/2,At=(De.x1-De.x0)/2,gt=[0,0,Math.sin(-_t/2),Math.cos(-_t/2)];if(nn(ee,[et+Math.cos(_t)*At,-.016-Math.sin(_t)*At,st],gt),y.danger.has(ce)){qe.visible=Qe>.05;const hn=new _n().setFromEuler(new In(-kn,0,0));nn(qe,[Tt,-.34,st],[hn.x,hn.y,hn.z,hn.w])}}let Ie=0;for(const ce of n.panels){const ee=y.panels.view(ce.id),De=de.get(ce.id);De.m.visible=ee.plate==="on";for(let Qe=0;Qe<4;Qe++){const et=ee.plate==="on"&&!ee.bolts[Qe],_t=Yl(ce,Qe),[Tt,st]=we[ce.face],At={"+y":[0,1,0],"-y":[0,-1,0],"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]}[ce.face],gt=.0075;Le.position.copy(Zn(_t[0]+At[0]*gt,_t[1]+At[1]*gt,_t[2]+At[2]*gt,rl)),Le.quaternion.copy(Cs(_t[2])).multiply(sc.setFromEuler(new In(Tt+kn,st,0,"YXZ"))),Le.scale.setScalar(et?1:1e-4),Le.updateMatrix(),Ce.setMatrixAt(Ie++,Le.matrix)}}if(Ce.instanceMatrix.needsUpdate=!0,ne.spots.some(ce=>ce.castShadow&&ce.visible)){for(const[ce,ee]of it)ee.castShadow&&Ht.see(ce,ee.visible?re.pose(ce):null);Ht.sweep(ce=>it.has(ce)||ce.startsWith("door:")||ce.startsWith("lid:"));for(const[ce]of Mt){const ee=he.doors.get(ce),De=ee.box;Ht.see("door:"+ce,{p:[(De.x0+De.x1)/2+ee.open*(De.x1-De.x0),0,(De.z0+De.z1)/2+ee.open*(De.z1-De.z0)],q:[0,0,0,1]})}for(const[ce,{h:ee}]of ct)Ht.see("lid:"+ce,{p:[(ee.x0+ee.x1)/2,-(he.hatchOpen.get(ce)||0),(ee.z0+ee.z1)/2],q:[0,0,0,1]});en&&(en=!1,r.has("stillshadow")||ne.touch(l/2,o/2))}if(m.sync(),le.length&&!ot){const ce=be(X)?le.map(ee=>[Math.hypot(ee.pos[0]-X[0],ee.pos[1]-X[1],ee.pos[2]-X[2]),ee]).sort((ee,De)=>ee[0]-De[0]).slice(0,3).map(ee=>ee[1]):[];for(const ee of le)ee.off=!ce.includes(ee)}ne.update(X?X[0]:l/2,X?X[2]:o/2,F)}function Me(){const y=new Map,F=(X,se)=>{se&&(y.has(X)||y.set(X,[]),y.get(X).push(se))};for(const X of n.keys){X.portal&&(F(X.id,(Mt.get(X.id)||{}).m),F(X.id,Jt.get(X.id)));for(const[ee,De]of it)De.userData.prefab===X.id&&F(X.id,De);const se=ie.get(X.id);se&&F(X.id,se.m);const he=ct.get(X.id);he&&F(X.id,he.m);const re=lt.get(X.id);re&&F(X.id,re);const ve=zt.get(X.id);ve&&F(X.id,ve);const me=de.get(X.id);me&&F(X.id,me.m);const Ie=ft.get(X.id);Ie&&F(X.id,Ie);const ce=O.get(X.id);ce&&ce.traverse(ee=>{ee.isMesh&&F(X.id,ee)})}return y}function oe(){let y=0,F=0;return g.traverse(X=>{if(X.isMesh&&X.visible&&!X.userData.batch){F++;const se=X.geometry,he=se.index?se.index.count/3:se.attributes.position.count/3;y+=X.isInstancedMesh?he*X.count:he}}),{tris:Math.round(y),meshes:F,plan:q,planN:Re.count,...m.stats()}}function Ve(){t.remove(g),g.traverse(y=>{y.isMesh&&y.geometry.dispose()});for(const y of S)y.dispose();for(const y of[...ne.spots,...ne.points])t.remove(y),y.target&&t.remove(y.target),y.shadow&&y.shadow.map&&y.shadow.map.dispose()}function Je(){ot=!0;for(const y of ne.defs)y.off=!0;g.traverse(y=>{y.isMesh&&y.material&&(y.material.isMeshBasicMaterial||y.material.userData.unlit)&&(y.visible=!1)}),Y.traverse(y=>{y.isMesh&&y.material.userData.unlit&&(y.visible=!1)})}function Fe(y){for(const F of y){vt.add(F);for(const X of Me().get(F)||[])X.visible=!1,X.userData.gateHidden=!0}}return{group:g,staticGroup:Y,pool:ne,update:G,keyMeshes:Me,stats:oe,dispose:Ve,marks:xs,shade:Ht,partMesh:it,mats:_,darken:Je,hide:Fe,batch:m,idOnly:K}}const pi={cutter:'<svg viewBox="0 0 40 40"><path d="M8 26 L22 12 L28 18 L14 32 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 10 l6 -4 M30 14 l6 -2 M24 6 l2 -4" stroke="#ffb060" stroke-width="2.4" stroke-linecap="round"/></svg>',jump:'<svg viewBox="0 0 40 40"><path d="M20 30 V10 M11 18 L20 9 L29 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',crouch:'<svg viewBox="0 0 40 40"><path d="M20 9 V29 M11 21 L20 30 L29 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 34 H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',kick:'<svg viewBox="0 0 40 40"><path d="M12 8 L16 22 L28 26 L30 31 L14 31 L8 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M31 14 l4 -3 M32 19 h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 40 40"><path d="M14 11 V29 M26 11 V29" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 40 40"><path d="M9 16 V9 H16 M24 9 H31 V16 M31 24 V31 H24 M16 31 H9 V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 40 40"><path d="M12 22 V12 a2.5 2.5 0 0 1 5 0 V20 V9 a2.5 2.5 0 0 1 5 0 V20 V11 a2.5 2.5 0 0 1 5 0 V22 V16 a2.5 2.5 0 0 1 5 0 V25 c0 6 -4 10 -10 10 h-2 c-4 0 -7 -2 -9 -6 l-4 -7 a2.4 2.4 0 0 1 4 -2.5 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',use:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="3.5" fill="currentColor"/></svg>',throwI:'<svg viewBox="0 0 40 40"><path d="M9 30 Q14 12 31 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7 L32 10 L28 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',put:'<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 V31 M15 27 L20 32 L25 27 M8 35 H32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},x_=`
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
`;function vn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function of(n,e,t,i){const s=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 ${2*n+i+2} ${2*n+i+2}"><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="rgba(223,230,238,.18)"/><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="${t}" stroke-dasharray="${(s*e).toFixed(1)} ${s.toFixed(1)}" stroke-linecap="round"/></svg>`}function v_(n,e,{sim:t=null}={}){if(!document.getElementById("thud-css")){const r=vn("style");r.id="thud-css",r.textContent=x_,document.head.appendChild(r)}const i=vn("div");if(i.id="thud",t){const[r,a,l,c]=t;for(const[o,f]of[["l",r],["r",a],["b",l],["t",c]])n.style.setProperty("--sim-"+o,f+"px")}const s={cut:vn("div","tbn cut",pi.cutter),jmp:vn("div","tbn jmp",pi.jump),cro:vn("div","tbn cro",pi.crouch),kck:vn("div","tbn kck",pi.kick),pz:vn("div","tbn pz",pi.pause),ghost:vn("div","ghost"),ctx:vn("div","ctx")};s.cut.dataset.act="cutter",s.jmp.dataset.act="jump",s.cro.dataset.act="crouch",s.kck.dataset.act="kick",s.pz.dataset.act="pause";for(const[r,a]of[["fire",s.cut],["jump",s.jmp],["crouch",s.cro],["kick",s.kck],["pause",s.pz]])a.dataset.key=r,a.classList.add("tb");return i.append(s.ghost,s.ctx,s.kck,s.cro,s.jmp,s.cut,s.pz),n.appendChild(i),{hud:i,E:s}}const lr={key:"drift.mob.v1",def:{sens:1,inv:!1,k:1,op:.9,mir:!1,txt:1},lim:{sens:[.4,2.5],k:[.85,1.3],op:[.35,1],txt:[.9,1.5]}};function af(n){const e={...lr.def};try{const t=JSON.parse(n&&n.getItem(lr.key)||"null");if(t&&typeof t=="object")for(const i of Object.keys(e))typeof t[i]==typeof e[i]&&(e[i]=t[i])}catch{}for(const[t,[i,s]]of Object.entries(lr.lim))e[t]=Math.max(i,Math.min(s,+e[t]||lr.def[t]));return e}const Ln={radius:56,deadIn:.12,deadOut:.08,runOn:.92,runOff:.8,runHold:.25,look:1.6,accel:.6,accelV:1500,ladderCone:.6,dbl:.3},lf="drift.mob.tut.v1",Dr=["move","look","jump","crouch","use"];function __(n,e,{input:t,onPause:i,onFull:s=null,haptic:r=()=>{},store:a=null,sim:l=null,mut:c=[]}={}){const o=new Set(c),{hud:f,E:h}=v_(n,e,{sim:o.has("nosafe")?null:l}),d=vn("div","szone",'<div class="stick"></div>'),p=vn("div","stk","<i></i>"),u=p.firstChild;h.ghost.remove(),f.prepend(d),f.appendChild(p);const _=vn("div","",of(43,0,"#ffb060",4)).firstChild;_.setAttribute("class","hr"),h.cut.appendChild(_);const g=_.lastChild,m=2*Math.PI*43,S=vn("span","tag");S.hidden=!0,h.cro.appendChild(S);const C=vn("div","hpb","<i></i>");f.appendChild(C);const v=vn("div","tbn fsb off",pi.full);v.dataset.act="full",v.dataset.key="full",v.classList.add("tb"),f.appendChild(v);const w=Be=>{Be.stopPropagation(),Be.cancelable&&Be.preventDefault(),!v.classList.contains("off")&&s&&s()};v.addEventListener("pointerdown",Be=>{Be.stopPropagation(),t.setDevice("touch"),Be.cancelable&&Be.preventDefault()}),v.addEventListener("pointerup",w),v.addEventListener("click",w);let E=af(a);const M=()=>{o.has("noset")||(f.style.setProperty("--k",o.has("smallbtn")?.5:E.k),f.style.setProperty("--op",E.op),n.style.setProperty("--txt",E.txt),f.classList.toggle("mir",!!E.mir),n.classList.toggle("mir",!!E.mir))};M();const A={act:"",text:"",hold:!1,ring:0,held:!1,ladder:!1,heat:0,over:!1,kickCd:0,slow:1,hp:1},z=new Map,I={downs:0,cancels:0,roles:{}};let B=!1,D=!1,Y=-1,O=-1,K=!1,ne=[0,0];const te=()=>performance.now()/1e3,Pe=(Be,Ke)=>{try{Be.setPointerCapture(Ke)}catch{}};function le(Be){let Ke=(Be.x-Be.ox)/Ln.radius,lt=(Be.y-Be.oy)/Ln.radius,ut=Math.hypot(Ke,lt);ut>1&&(Ke/=ut,lt/=ut,ut=1),u.style.transform=`translate(${(Ke*Ln.radius).toFixed(1)}px, ${(lt*Ln.radius).toFixed(1)}px)`,!K&&ut>Ln.deadIn?K=!0:K&&ut<Ln.deadOut&&(K=!1),o.has("nodead")&&(K=ut>0);const ie=K?Math.min(1,(ut-Ln.deadOut)/(1-Ln.deadOut))/Math.max(ut,1e-6):0;let zt=Ke*ie*ut,ft=-lt*ie*ut;A.ladder&&Math.abs(zt)<Ln.ladderCone&&!o.has("noladdersnap")&&(zt=0),ne=[zt,ft];const ct=te();ut>=Ln.runOn?O<0&&(O=ct):ut<Ln.runOff&&(O=-1);const qe=O>=0&&ct-O>=Ln.runHold&&!o.has("norun");p.classList.toggle("run",qe),t.stick(zt,ft,qe)}function be(){K=!1,O=-1,ne=[0,0],t.stick(0,0,!1),p.classList.remove("on","run"),u.style.transform=""}function ye(Be,Ke,lt){const ut=te(),ie=Math.max(.001,ut-Be.t),zt=Ke-Be.x,ft=lt-Be.y,ct=Math.hypot(zt,ft)/ie,qe=1+Ln.accel*Math.min(1,ct/Ln.accelV),yt=Ln.look*E.sens*qe*(o.has("noslow")?1:A.slow);t.look(zt*yt,(E.inv?-ft:ft)*yt),ot+=Math.abs(zt)+Math.abs(ft),Be.t=ut}function ge(Be,Ke,lt){if(Be.pointerType==="mouse"||o.has("onefinger")&&z.size)return;t.setDevice("touch"),I.downs++,I.roles[Ke]=(I.roles[Ke]||0)+1;const ut={role:Ke,el:lt,x:Be.clientX,y:Be.clientY,t:te(),ox:Be.clientX,oy:Be.clientY};if(z.set(Be.pointerId,ut),lt&&Pe(lt,Be.pointerId),Ke==="stick"){const ie=innerWidth,zt=innerHeight,ft=64;ut.ox=Math.max(ft+20,Math.min(ie-ft-20,Be.clientX)),ut.oy=Math.max(ft+20,Math.min(zt-ft-20,Be.clientY)),p.style.left=ut.ox+"px",p.style.top=ut.oy+"px",p.classList.add("on"),le(ut)}if(Ke==="cutter"&&(t.hold("cutter",!0),h.cut.classList.add("on")),Ke==="jump"&&(t.press("jump"),Ue(h.jmp)),Ke==="kick"&&(t.press("kick"),Ue(h.kck),r("kick")),Ke==="crouch"){const ie=te();D?(D=!1,B=!1):B&&Y>=0&&ie-Y<Ln.dbl&&!o.has("nocrawl")?D=!0:B=!B,Y=ie,t.hold("crouch",B),t.hold("crawl",D),Oe()}Ke==="pause"&&i&&i(),Ke==="use"&&($e.used=!0,A.hold?t.hold("interactHold",!0):t.press("interact"),lt.classList.add("on")),(Ke==="grab"||Ke==="put")&&(t.press("grab"),Ke==="put"&&r("throw")),Ke==="throw"&&(t.press("throw"),t.hold("throwHold",!0),r("throw")),Ke==="off"&&t.press("jump"),Be.preventDefault()}function Ne(Be){const Ke=z.get(Be.pointerId);if(Ke){if(Ke.role==="stick"){Ke.x=Be.clientX,Ke.y=Be.clientY,le(Ke);return}(Ke.role==="look"||Ke.role==="cutter")&&(ye(Ke,Be.clientX,Be.clientY),Ke.x=Be.clientX,Ke.y=Be.clientY)}}function fe(Be){const Ke=z.get(Be.pointerId);Ke&&(Be.type==="pointercancel"&&I.cancels++,z.delete(Be.pointerId),Ke.role==="stick"&&be(),Ke.role==="cutter"&&(t.hold("cutter",!1),h.cut.classList.remove("on")),Ke.role==="use"&&(t.hold("interactHold",!1),Ke.el&&Ke.el.classList.remove("on")),Ke.role==="throw"&&t.hold("throwHold",!1))}function Ue(Be){Be.classList.add("on"),setTimeout(()=>Be.classList.remove("on"),140)}function Oe(){S.hidden=!(B||D),S.textContent=e(D?"mob.tag.crawl":"mob.tag.crouch"),h.cro.classList.toggle("on",B||D)}d.addEventListener("pointerdown",Be=>ge(Be,"stick",d));for(const[Be,Ke]of[[h.cut,"cutter"],[h.jmp,"jump"],[h.cro,"crouch"],[h.kck,"kick"],[h.pz,"pause"]])Be.addEventListener("pointerdown",lt=>{lt.stopPropagation(),ge(lt,Ke,Be)});addEventListener("pointerdown",Be=>{Be.pointerType!=="touch"||z.has(Be.pointerId)||(t.setDevice("touch"),!(Be.target.closest&&Be.target.closest("#thud .szone, #thud .tbn, #thud .pill, #thud .tut, .panel, .mscr, button, a, input"))&&(!n.classList.contains("mob")||n.classList.contains("paused")||ge(Be,"look",null)))},!0),addEventListener("pointermove",Ne,!0),addEventListener("pointerup",fe,!0),o.has("nocancel")||addEventListener("pointercancel",fe,!0);const We=()=>{if(!o.has("noreset"))for(const[Be]of[...z])fe({pointerId:Be,type:"pointercancel"})};for(const Be of["dblclick","contextmenu"])f.addEventListener(Be,Ke=>Ke.preventDefault());let Xe="";function Ze(Be,Ke,lt,ut,ie,zt){const ft=vn("div","pill tb "+Be,`<span class="ic">${Ke}${zt?of(18,0,"#84cbcd",3.5):""}</span><span>${lt}${ut?`<span class="pv">${ut}</span>`:""}</span>`);return ft.dataset.key=ie==="use"?"e":ie,ft.dataset.act=ie,ft.addEventListener("pointerdown",ct=>{ct.stopPropagation(),ge(ct,ie,ft)}),ft}function ht(){const Be=[A.act,A.text,A.hold,A.held,A.ladder].join("|");if(Be!==Xe){Xe=Be;for(const[Ke,lt]of[...z])(lt.role==="use"||lt.role==="grab"||lt.role==="throw"||lt.role==="put"||lt.role==="off")&&fe({pointerId:Ke,type:"pointerup"});h.ctx.textContent="",!o.has("noctx")&&(A.act==="e"&&A.text&&h.ctx.appendChild(Ze(A.hold?"hold":"",pi.use,A.text,A.hold?e("mob.btn.hold"):"","use",A.hold)),A.held?(h.ctx.appendChild(Ze("",pi.throwI,e("mob.btn.throw"),"","throw")),h.ctx.appendChild(Ze("alt",pi.put,e("mob.btn.put"),"","put"))):A.act==="grip"&&h.ctx.appendChild(Ze("alt",pi.hand,e("mob.btn.grab"),A.text,"grab")),A.ladder&&h.ctx.appendChild(Ze("alt",pi.jump,e("mob.btn.off"),"","off")))}}const $e={i:-1,done:!1,log:[]};try{$e.done=!!(a&&a.getItem(lf))}catch{$e.done=!1}let pt=null,it=0,ot=0,vt=0;function It(){if(pt&&pt.remove(),$e.i>=Dr.length){$e.done=!0,pt=null;try{a&&a.setItem(lf,"1")}catch{}return}pt=vn("div","tut",`<p>${e("mob.tut."+Dr[$e.i])}</p>`),pt.dataset.step=Dr[$e.i];const Be=vn("button","",e("mob.tut.skip"));Be.type="button",Be.addEventListener("pointerdown",Ke=>{Ke.stopPropagation(),$e.log.push("skip"),$e.i=Dr.length,It()}),pt.appendChild(Be),f.appendChild(pt),it=ot=vt=0}function Dt(Be){if($e.done||o.has("notut"))return;if($e.i<0){$e.i=0,It();return}const Ke=Dr[$e.i];let lt=!1;vt+=Be,Ke==="move"&&(Math.hypot(ne[0],ne[1])>.3&&(it+=Be),lt=it>1),Ke==="look"&&(lt=ot>120),Ke==="jump"&&(lt=!!$e.jumped),Ke==="crouch"&&(lt=!!$e.crouched),Ke==="use"&&(lt=!!$e.used||vt>25),lt&&($e.log.push(Ke),$e.i++,It())}d.addEventListener("pointerdown",()=>{},!0),h.jmp.addEventListener("pointerdown",()=>{$e.jumped=!0}),h.cro.addEventListener("pointerdown",()=>{$e.crouched=!0});let Mt=te();return{hud:f,E:h,zone:d,update(Be){Object.assign(A,Be);const Ke=te(),lt=Math.min(.5,Ke-Mt);if(Mt=Ke,ht(),A.act==="e"&&A.hold){const ut=h.ctx.querySelector(".pill.hold .ring circle:last-child");if(ut){const ie=2*Math.PI*18;ut.setAttribute("stroke-dasharray",`${(ie*Math.max(0,Math.min(1,A.ring))).toFixed(1)} ${ie.toFixed(1)}`)}}g.setAttribute("stroke-dasharray",`${(m*Math.max(0,Math.min(1,A.heat))).toFixed(1)} ${m.toFixed(1)}`),g.setAttribute("stroke",A.over?"#ff5a3a":"#ffb060"),h.cut.classList.toggle("over",!!A.over),h.cut.classList.toggle("hint",A.act==="cut"),h.kck.classList.toggle("cd",A.kickCd>0),C.firstChild.style.width=(Math.max(0,Math.min(1,A.hp))*100).toFixed(0)+"%";for(const ut of z.values())ut.role==="stick"&&le(ut);A.used&&($e.used=!0),n.classList.contains("mob")&&!n.classList.contains("paused")&&Dt(lt),f.dataset.ctx=h.ctx.children.length?[...h.ctx.children].map(ut=>ut.dataset.act).join(","):"",f.dataset.touches=String(z.size),f.dataset.crouch=D?"crawl":B?"1":"0"},settings:()=>({...E}),set(Be,Ke){Be==="reset"?E={...lr.def}:E={...E,[Be]:Ke},E=af({getItem:()=>JSON.stringify(E)}),M();try{a&&a.setItem(lr.key,JSON.stringify(E))}catch{}},releaseAll:We,setFull(Be){const Ke=o.has("fsbtnalways")?!1:!Be||o.has("nofsbtn");v.classList.toggle("off",Ke),n.style.setProperty("--fsw",Ke?"0px":"60px"),f.dataset.full=Ke?"":"1"},crouchState:()=>({crouch:B,crawl:D}),clearCrouch(){B=D=!1,t.hold("crouch",!1),t.hold("crawl",!1),Oe()},tut:$e,stats:()=>({...I,touches:z.size,roles:[...z.values()].map(Be=>Be.role),stick:ne.slice()})}}const y_={"mob.mock.zone.move":"стик: где лёг палец","mob.mock.zone.look":"обзор: веди пальцем","mob.mock.verb.use":"Открыть","mob.mock.verb.use.sub":"торговый терминал","mob.mock.verb.wheel":"Крутить","mob.mock.verb.wheel.sub":"держи палец","mob.mock.crouch.tag":"вкл","mob.btn.grab":"Схватить","mob.btn.throw":"Бросить","mob.btn.put":"Положить","mob.btn.use":"Взаимодействовать","mob.btn.off":"Слезть","mob.btn.hold":"держи","mob.tag.crouch":"вкл","mob.tag.crawl":"ползу","mob.start.title":"Нажми, чтобы начать","mob.start.sub":"Касание включит звук и полный экран","mob.resume":"Нажми, чтобы продолжить","mob.rotate.title":"Поверни устройство","mob.rotate.sub":"ДРЕЙФ играется в альбомной ориентации","mob.a2hs":"Полный экран в Safari: «Поделиться», потом «На экран Домой», и открывай игру оттуда","mob.a2hs.close":"Понятно","mob.inapp":"Для полного экрана откройте игру кнопкой ▶️ в боте или в Safari","mob.tut.move":"Стик слева: положи палец и веди, чтобы идти. До упора - бег","mob.tut.look":"Правая половина экрана: веди пальцем, чтобы оглядеться","mob.tut.jump":"Кнопка со стрелкой вверх: прыжок","mob.tut.crouch":"Кнопка со стрелкой вниз: присесть. Двойное касание: ползти","mob.tut.use":"Когда рядом что-то можно сделать, над кнопками появится кнопка с действием","mob.tut.skip":"Пропустить","tab.controls":"Управление","mob.set.title":"Управление","mob.set.sens":"Чувствительность обзора","mob.set.inv":"Инверсия по вертикали","mob.set.size":"Размер кнопок","mob.set.alpha":"Прозрачность кнопок","mob.set.mirror":"Кнопки слева, стик справа","mob.set.text":"Размер текста","mob.set.on":"вкл","mob.set.off":"выкл","mob.set.reset":"Сбросить управление","mob.lost.title":"Картинка остановилась","mob.lost.sub":"Видеокарта сбросила игру. Прогресс сохранён на входе в последнюю комнату","mob.lost.restart":"Перезапустить","mob.lost.wait":"Восстанавливаю картинку…"},b_={"mob.mock.zone.move":"stick: wherever your thumb lands","mob.mock.zone.look":"look: drag","mob.mock.verb.use":"Open","mob.mock.verb.use.sub":"trade terminal","mob.mock.verb.wheel":"Turn","mob.mock.verb.wheel.sub":"keep holding","mob.mock.crouch.tag":"on","mob.btn.grab":"Grab","mob.btn.throw":"Throw","mob.btn.put":"Put down","mob.btn.use":"Interact","mob.btn.off":"Let go","mob.btn.hold":"hold","mob.tag.crouch":"on","mob.tag.crawl":"crawl","mob.start.title":"Tap to start","mob.start.sub":"This tap turns on sound and full screen","mob.resume":"Tap to continue","mob.rotate.title":"Rotate your device","mob.rotate.sub":"DRIFT is played in landscape","mob.a2hs":"Full screen in Safari: tap Share, then Add to Home Screen, and open the game from there","mob.a2hs.close":"Got it","mob.inapp":"For full screen, open the game with the ▶️ button in the bot or in Safari","mob.tut.move":"Stick on the left: put your thumb down and slide to walk. All the way: run","mob.tut.look":"Right half of the screen: drag to look around","mob.tut.jump":"Button pointing up: jump","mob.tut.crouch":"Button pointing down: crouch. Double tap: crawl","mob.tut.use":"When there is something to do nearby, a button with the action appears above the others","mob.tut.skip":"Skip","tab.controls":"Controls","mob.set.title":"Controls","mob.set.sens":"Look sensitivity","mob.set.inv":"Invert vertical look","mob.set.size":"Button size","mob.set.alpha":"Button opacity","mob.set.mirror":"Buttons left, stick right","mob.set.text":"Text size","mob.set.on":"on","mob.set.off":"off","mob.set.reset":"Reset controls","mob.lost.title":"The picture stopped","mob.lost.sub":"The graphics card reset the game. Progress is saved at the entrance to the last room","mob.lost.restart":"Restart","mob.lost.wait":"Restoring the picture…"},cf={ru:{grip:"Захват",cut:"Резак",weld:"Сварка",toWeld:"Режим: рез",toCut:"Режим: сварка",snap:"отпусти: встанет на место среза",refuse:{мелко:"слишком мелко","много кусков":"много обрезков - убери лишние на пол или в люк","в руках":"сначала положи",контур:"контур сам себя пересекает",объёмная:"вырез - только в плоской детали",сложно:"слишком сложный рез: веди линию проще",сбой:"рез не вышел, деталь цела"},short:"мало - доведи линию до края детали",cablev:{join:"кабель - сварить концы",link:"кабель - сварить с кабелем «{with}»",цел:"кабель цел","не здесь":"разрыв не здесь"},cutv:{снять:"снять",резать:"резать",прихватить:"прихватить",сорвать:"болты сняты: сорви захватом ({F})",перерезать:"перерезать",разбить:"разбить",взорвётся:"нагреть, взорвётся",нет:"не режется",болты:"болтов осталось {n}, они светятся"},shell:"не режется",weldv:"варить",seamHere:"стык: {R} - сварка",keyR:"R",keyF:"F",touchR:"«Режим»",touchF:"«Схватить»",world:"неподвижное",tooFar:"далеко",lead:"веди резаком: линия будущего реза",release:"отпусти - разрежет по линии",poly:"отпусти - разрежет по ломаной",hole:"отпусти - вырежет отверстие",weldno:{"нет касания":"не варится: нет касания","далеко от стыка":"не варится: далеко от стыка","не тот режим":"не тот режим: {R} - рез","не варится":"это не варится",окно:"к окну не варится",дверь:"к двери не варится",люк:"к люку не варится",прижми:"прижми деталь к стене или к другой детали",сварено:"сварено",держится:"уже держится",далеко:"не варится: далеко"},holds:"держится на {k} ({n})",heavy:"тяжело: потащишь волоком",dragging:"тяжело: тащишь волоком",strain:"шов трещит: {k} %",broke:"Шов порвался",fell:"Падение с {h} м: -{d}",died:"Разбилась. Начать сначала.",exit:"Выход. Отсек пройден.",done:"Отсек пройден",doneT:"Время {t} · путь: {p}",again:"Ещё раз",route:{weld:"сварка вверх",duct:"воздуховод",power:"питание",other:"свой"},ride:"На своей ноше не стоят: отпущена",turn:"Повернуть",hint:"WASD ход · мышь взгляд · F инструмент · R рез или сварка, с ношей - повернуть · ЛКМ действие · Q бросок · E взаимодействие · любая панель снимается с четырёх болтов",dead:"нет питания",close:"E или касание: закрыть",dying:"Люк открылся. Начать сначала.",touch:"слева ход, справа взгляд, Резак - срезать болты панелей, бросок на люк - проверить его",v:{open:"Открыть",shut:"Закрыть",breaker:"Рубильник",read:"Читать",wheel:"Крутить штурвал",lift:"Платформа"}},en:{grip:"Grab",cut:"Cutter",weld:"Welder",toWeld:"Mode: cut",toCut:"Mode: weld",snap:"release: it fits back on the cut",refuse:{мелко:"too small to cut","много кусков":"too many offcuts - clear some to the floor or the hatch","в руках":"put it down first",контур:"the outline crosses itself",объёмная:"holes only in flat parts",сложно:"too complex a cut: draw a simpler line",сбой:"the cut failed, the part is intact"},short:"too short - take the line to the edge of the part",cablev:{join:"cable - weld the ends",link:"cable - weld to «{with}»",цел:"the cable is whole","не здесь":"the break is not here"},cutv:{снять:"remove",резать:"cut",прихватить:"tack",сорвать:"bolts are off: pull it with the grip ({F})",перерезать:"sever",разбить:"break",взорвётся:"heat it, it will blow",нет:"cannot be cut",болты:"bolts left {n}, they glow"},shell:"cannot be cut",weldv:"weld",seamHere:"seam: {R} to weld",keyR:"R",keyF:"F",touchR:'"Mode"',touchF:'"Grab"',world:"fixed structure",tooFar:"too far",lead:"move the cutter: the line of the cut",release:"release to cut along the line",poly:"release to cut along the path",hole:"release to cut the hole out",weldno:{"нет касания":"no weld: not touching","далеко от стыка":"no weld: far from the seam","не тот режим":"wrong mode: {R} to cut","не варится":"cannot be welded",окно:"no weld to a window",дверь:"no weld to a door",люк:"no weld to a hatch",прижми:"press the part against a wall or another part",сварено:"welded",держится:"already held",далеко:"no weld: too far"},holds:"held by {k} ({n})",heavy:"heavy: you will drag it",dragging:"heavy: dragging",strain:"the seam is cracking: {k}%",broke:"The seam tore",fell:"Fell {h} m: -{d}",died:"The fall was fatal. Starting over.",exit:"Exit. The compartment is cleared.",done:"Compartment cleared",doneT:"Time {t} · route: {p}",again:"Again",route:{weld:"welded steps",duct:"air duct",power:"power",other:"your own"},ride:"You cannot stand on what you carry: dropped",turn:"Rotate",hint:"WASD move · mouse look · F tool · R cut or weld, rotate when carrying · LMB act · Q throw · E use · panels come off after four bolts",dead:"no power",close:"E or tap to close",dying:"The hatch opened. Starting over.",touch:"left side moves, right side looks, Cutter cuts panel bolts, throw something on a hatch to test it",v:{open:"Open",shut:"Close",breaker:"Breaker",read:"Read",wheel:"Turn the wheel",lift:"Lift"}}},uf="drift.room.hint.v1",ff="drift.mob.tut.v1";function M_(n,e,{fps:t=!1,input:i,coarse:s=!1,sim:r=null}={}){const a=cf[e]||cf.ru,l=n.createElement("div");l.id="rhud",l.innerHTML=`<div id="rx"></div><div id="rtgt"></div><div id="rbar"><i></i></div><div id="rhp"><i></i></div><div id="rtool"></div><div id="rhelp">${a.hint}</div>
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
  html,body,canvas{touch-action:none;overscroll-behavior:none}`,n.head.appendChild(o);const f=n.createElement("div");f.id="ui",n.body.appendChild(f);const h=e==="en"?b_:y_,d=(()=>{try{return localStorage}catch{return null}})(),p={getItem:v=>v===ff?"1":d?d.getItem(v):null,setItem:(v,w)=>{v!==ff&&d&&d.setItem(v,w)}},u=n.documentElement,_=()=>!!(u.requestFullscreen&&n.fullscreenEnabled&&!n.fullscreenElement),g=__(f,v=>h[v]??v,{input:i,onPause:()=>{},onFull:()=>{const v=u.requestFullscreen&&u.requestFullscreen();v&&v.catch&&v.catch(()=>{})},store:p,sim:r});g.setFull(_()),n.addEventListener("fullscreenchange",()=>g.setFull(_()));const m=v=>{const w=v==="touch";f.classList.toggle("mob",w),l.classList.toggle("mob",w),n.documentElement.dataset.roomInput=v};if(m(i.device),i.onDevice(m),s){let v=!1;try{v=!!(d&&d.getItem(uf))}catch{}if(!v){const w=c("rhint");w.textContent=a.touch,w.hidden=!1,setTimeout(()=>{w.hidden=!0},14e3);try{d&&d.setItem(uf,"1")}catch{}}}let S=!1;const C={root:l,ui:f,touch:g,tool(v,w){c("rtool").textContent=v==="cut"?w==="weld"?a.weld:a.cut:a.grip,c("rmode").textContent=w==="weld"?a.toCut:a.toWeld,c("rmode").classList.toggle("weld",w==="weld")},onMode(v){c("rmode").addEventListener("click",v)},target(v,w,E,M){c("rtgt").classList.toggle("no",!!M);const A=v?v+(E?" · "+a.dead:w&&i.device!=="touch"?" · E: "+w.toLowerCase():""):"";c("rtgt").textContent!==A&&(c("rtgt").textContent=A)},bar(v){const w=c("rbar");w.style.display=v>0&&v<1?"block":"none",w.firstChild.style.width=Math.round(v*100)+"%"},note(v){S=!!v,c("rnote").hidden=!v,c("rnotet").textContent=v||""},get noteOpen(){return S},hp(v){c("rhp").style.display=v<99.5?"block":"none",c("rhp").firstChild.style.width=Math.max(0,v)+"%"},carry(v){C.carrying!==v&&(C.carrying=v,l.classList.toggle("carry",v))},onTurn(v){c("rturn").addEventListener("click",v)},flash(v){c("rflash").style.opacity=String(Math.min(.85,v))},msg(v){const w=c("rmsg");w.hidden=!v,w.textContent=v||""},done(v,w){const E=Math.floor(v/60),M=Math.floor(v%60);c("rdonet").textContent=a.done,c("rdones").textContent=a.doneT.replace("{t}",E+":"+String(M).padStart(2,"0")).replace("{p}",a.route[w]||a.route.other),c("rdone").hidden=!1},fps(v){c("rfps").textContent=v},L:a};return c("rnote").addEventListener("click",()=>C.note("")),c("rdoneb").addEventListener("click",()=>location.reload()),C}const df={ru:{flight:"пролёт трапа",gallery:"пол галереи",rail:"перила галереи",stairstub:"остаток трапа",coldbox:"холодильная камера",grille:"решётка воздуховода",outerwall:"внешний лист",ductlamp:"аварийный огонь",lift:"грузовая платформа",button:"кнопка платформы",wheel:"штурвал гермодвери",hermetic:"гермодверь",duct:"воздуховод",ductwall:"стенка воздуховода",outersheet:"внешний лист",wall:"обшивка",floor:"пол",ceil:"потолок",stub:"обшивка тамбура",door:"дверь",glass:"окно",breaker:"щиток",screen:"табло",note:"записка",cabinet:"каркас шкафа",shelf:"стеллаж",pipe:"труба",crate:"ящик",crateL:"большой ящик",tank:"баллон",top:"столешница",leg:"ножка стола",rod:"обрезок ножки",monitor:"табло",shard:"осколок",pad:"утеплитель",tube:"труба",tray:"кабельный лоток",jbox:"распредкоробка",truss:"несущий каркас",gate:"рама шлюза",tileW:"панель стены",tileF:"панель пола",tileC:"панель потолка",hull:"внешняя обшивка",hullBolt:"болт внешней обшивки",leaf:"дверца шкафа",side:"стенка шкафа",pallet:"поддон",plate:"снятая панель",plank:"полка",sheet:"лист обшивки",scrap:"обломок",piece:"{s}, кусок",frame:"{s}, каркас",hatch:"люк {n}",bolt:"болт панели",panel:"панель",vent:"вентрешётка",ventBolt:"винт решётки",cable:"кабель"},en:{flight:"stair flight",gallery:"gallery deck",rail:"gallery rail",stairstub:"stair remains",coldbox:"cold chamber",grille:"duct grille",outerwall:"outer skin",ductlamp:"emergency light",lift:"cargo lift",button:"lift button",wheel:"blast door wheel",hermetic:"blast door",duct:"air duct",ductwall:"duct wall",outersheet:"outer skin",wall:"plating",floor:"floor",ceil:"ceiling",stub:"passage plating",door:"door",glass:"window",breaker:"breaker",screen:"screen",note:"note",cabinet:"cabinet frame",shelf:"rack",pipe:"pipe",crate:"crate",crateL:"large crate",tank:"gas tank",top:"table top",leg:"table leg",rod:"rod offcut",monitor:"screen",shard:"shard",pad:"insulation",tube:"pipe",tray:"cable tray",jbox:"junction box",truss:"load-bearing frame",gate:"gate frame",tileW:"wall panel",tileF:"floor panel",tileC:"ceiling panel",hull:"outer plating",hullBolt:"outer plating bolt",leaf:"cabinet door",side:"cabinet wall",pallet:"pallet",plate:"loose panel",plank:"shelf",sheet:"plating sheet",scrap:"scrap",piece:"{s}, piece",frame:"{s}, frame",hatch:"hatch {n}",bolt:"panel bolt",panel:"panel",vent:"vent grille",ventBolt:"grille screw",cable:"cable"}},No={ru:{hinge:"петля",rivet:"заклёпка",weld:"крепление",dowel:"крепление",seam:"шов",rail:"рельс",clip:"хомут",mount:"болт кронштейна",many:{hinge:"петлях",rivet:"заклёпках",weld:"креплениях",dowel:"креплениях",seam:"шве",rail:"рельсе",clip:"хомутах",mount:"болтах кронштейна"}},en:{hinge:"hinge",rivet:"rivet",weld:"fastening",dowel:"fastening",seam:"seam",rail:"rail",clip:"clip",mount:"bracket bolt",many:{hinge:"hinges",rivet:"rivets",weld:"fastenings",dowel:"fastenings",seam:"the seam",rail:"the rail",clip:"clips",mount:"bracket bolts"}}};function w_(n,e,t,i,s){if(!i)return"";const r=df[t]||df.ru,a=l=>{const c=((e.texts||{})[t]||{})["name."+l];return typeof c=="string"?c:""};if(i.kind==="hatch")return a(i.id)||r.hatch.replace("{n}",String(i.number));if((i.kind==="bolt"||i.kind==="plate")&&/^t[wesnfc]\d/.test(i.id)){const l=i.id.endsWith(".hull"),c=i.id[1];return i.kind==="bolt"?l?r.hullBolt:r.bolt:l?r.hull:c==="f"?r.tileF:c==="c"?r.tileC:r.tileW}if(i.kind==="bolt"||i.kind==="plate"){const l=n.panels.find(o=>o.id===i.id),c=l&&l.panel==="vent";return i.kind==="bolt"?c?r.ventBolt:r.bolt:a(i.id)||(c?r.vent:r.panel)}if(i.kind==="cable")return a(i.id)||r.cable;if(i.kind==="note")return a(i.id)||r.note;if(i.kind==="part"){const l=String(i.id).split("#")[0],c=s&&s.get(i.id)==="door"?n.parts.find(f=>f.id===l):null,o=a(l)||c&&a(c.prefab)||r[s&&s.get(i.id)]||"";return o&&l!==i.id?r.piece.replace("{s}",o):o}return i.kind==="static"&&i.box&&i.box.kind==="cabinet"?a(i.id)?r.frame.replace("{s}",a(i.id)):r.cabinet:i.kind==="static"&&i.box&&i.box.kind==="door"&&n.doors.some(l=>l.id===i.box.door&&l.kind==="hermetic")?a(i.id)||r.hermetic:i.kind==="static"&&(a(i.id)||r[i.box?i.box.kind:""])||""}const S_=["ring.sec07.coldstore"],yd=["panel_off","bolt_cut","joint_cut","split","part_free","cable_cut","cable_weld","weld","plate_welded","panel_weld","panel_seat","door_welded","grab","drop","turn","lift_go","lift_blocked","lift_dead","door_wheel","door_open","door_dead","hull_off","sealed","death","hatch_open","breaker","explode","window_broken","cut_refused","note_take","read"],ir={stall:180,stalls:4,seq:48,lift:1.5,duct:4,up:.25},E_=new Set(["bolt_cut","joint_cut","split","cable_cut"]),T_=new Set(["weld","cable_weld","plate_welded","panel_weld","door_welded"]),A_=new Set(yd.filter(n=>!["grab","drop","turn","read","note_take","cut_refused","door_dead","lift_dead","lift_blocked"].includes(n)));function R_({C:n,S:e,lifts:t=null,mut:i=new Set}){const s=!!(n&&n.climb&&Array.isArray(n.climb.paths)),r=s&&S_.includes(n.id),a=s&&n.portals.find(ge=>ge.id===n.climb.exit),l=s&&n.statics.find(ge=>ge.kind==="gallery"),c=s?l?l.y1:a&&a.y0||0:0,o=s&&n.voids||[];let f=0,h=0,d=-99,p=-99,u=!1,_="",g=0,m=0,S=0,C=0,v=0,w=0,E=0,M=null,A=!1;const z=[],I=[],B=new Uint32Array(201),D=(ge,Ne)=>Ne.x>ge.x0&&Ne.x<ge.x1&&Ne.z>ge.z0&&Ne.z<ge.z1&&Ne.y+.3>ge.y0&&Ne.y<ge.y1,Y=ge=>{if(!t)return!1;for(const Ne of t.values()){const fe=Ne.pt.p,Ue=Ne.pt.h;if(ge.x>fe[0]-Ue[0]-.1&&ge.x<fe[0]+Ue[0]+.1&&ge.z>fe[2]-Ue[2]-.1&&ge.z<fe[2]+Ue[2]+.1&&Math.abs(ge.y-(Ne.y+Ue[1]))<.2)return!0}return!1},O=()=>i.has("telpath")?"other":f-d<ir.lift?"power":f-p<ir.duct?"duct":g>0?"weld":"other";function K(ge){const Ne=ge.kind;if(E_.has(Ne)&&m++,T_.has(Ne)&&g++,Ne==="hull_off"&&S++,Ne==="sealed"&&C++,Ne==="death"&&v++,A_.has(Ne)&&ne(),!yd.includes(Ne))return;const fe=I[I.length-1];fe&&fe[0]===Ne?fe[1]++:(I.push([Ne,1]),I.length>ir.seq&&I.shift())}function ne(){E=f,M=null}function te(ge,Ne,fe){if(!s||A)return;f+=ge,fe>0&&B[Math.min(200,Math.round(fe))]++;const Ue=e.evN||0;if(Ue>h){const We=e.events.slice(-Math.min(Ue-h,e.events.length));h=Ue;for(const Xe of We)K(Xe)}if(!Ne)return;Y(Ne)&&(d=f),o.some(We=>D(We,Ne))&&(p=f);const Oe=Ne.y>c-ir.up;if(Oe&&!u&&(_=O()),u=Oe,Ne.y>w+.3&&(w=Ne.y,ne()),f-E>=ir.stall&&(!M&&z.length<ir.stalls&&(M=[Math.round(Ne.x*10),Math.round(Ne.y*10),Math.round(Ne.z*10),0],z.push(M)),M&&(M[3]=Math.min(86400,Math.round(f-E)))),e.exit)return ye("exit")}function Pe(){let ge=0;for(const fe of B)ge+=fe;if(!ge)return 0;let Ne=0;for(let fe=0;fe<=200;fe++)if(Ne+=B[fe],Ne>=.95*ge)return fe;return 200}function le(ge){const Ne={v:1,room:n.id,path:ge,sec:Math.min(86400,Math.round(f)),cuts:Math.min(1e5,m),welds:Math.min(1e5,g),breaches:Math.min(1e3,S),seals:Math.min(1e3,C),deaths:Math.min(1e3,v),fp95:Pe(),stalls:z.map(fe=>fe.slice())};return ge==="other"&&(Ne.seq=I.map(([fe,Ue])=>Ue>1?`${fe}*${Math.min(9999,Ue)}`:fe).join(",")),Ne}let be=null;function ye(ge){if(!s||A||ge!=="exit"&&f<5)return null;A=!0;const Ne=le(ge==="exit"?_||O():"none");return be&&be(Ne,ge),Ne}return{on:s,known:r,frame:te,packet:le,finish:ye,get sent(){return A},set onSend(ge){be=ge},path:()=>_}}function C_({cfg:n,dev:e,tier:t,send:i=null}){const s=String(n&&n.api||"").replace(/\/+$/,""),r=String(n&&n.bot||"");return!s||!r?null:(a,l)=>{const c=JSON.stringify({...a,bot:r,dev:e,tier:t});if(i)return i(s+"/drift/rev",c);try{l!=="exit"&&navigator.sendBeacon?navigator.sendBeacon(s+"/drift/rev",c):fetch(s+"/drift/rev",{method:"POST",body:c,keepalive:!0}).catch(()=>{})}catch{}return!0}}var ol={api:"https://rtc.harma.cc",bot:"theundertaker_test_bot",flavor:"test",url:"https://hara-apps.github.io/drift-test/",net:"https://net.harma.cc",ver:"605056c"};function P_(n=typeof location<"u"?location:null){const e=typeof ol<"u"&&ol?{...ol}:{api:"",bot:"",flavor:"none"};try{if(n&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname)){const t=new URLSearchParams(n.search);t.get("api")&&(e.api=t.get("api")),t.get("bot")&&(e.bot=t.get("bot"))}}catch{}return e.api=String(e.api||"").replace(/\/+$/,""),e}function L_(n=typeof location<"u"?location:null,{bench:e=!1,game:t=!0}={}){if(!t||!n)return!1;let i=!1;try{i=new URLSearchParams(n.search).has("api")}catch{i=!1}return/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname||"")||e?i:!0}const hf={g:14,gBody:9.8,jumpH:1.15,stand:1.3,crouch:.72,eye:1.2,eyeCrouch:.66,step:.28,ledge:.12,crouchSpeed:.5,crawl:Qa.body,eyeCrawl:Qa.eye,crawlSpeed:Qa.speed,squeeze:3},pf=Object.assign({"../rooms/ring.sec07.coldstore.json":()=>zr(()=>import("./ring.sec07.coldstore-BSIee7Kx.js"),[],import.meta.url),"../rooms/ring.sec07.corridor.json":()=>zr(()=>import("./ring.sec07.corridor-L7GKCMCB.js"),[],import.meta.url),"../rooms/ring.sec07.galley.json":()=>zr(()=>import("./ring.sec07.galley-DmIsS2DK.js"),[],import.meta.url),"../rooms/ring.sec07.shaft.json":()=>zr(()=>import("./ring.sec07.shaft-BROt9FpV.js"),[],import.meta.url)}),An=new URLSearchParams(location.search),Yi=document.documentElement,I_=An.get("room")||"ring.sec07.galley",cs=An.get("lang")==="en"?"en":"ru",mf=An.get("fps")==="1",Uo=An.get("bench")==="1",Fo=An.get("phys")==="box"?"box":"rapier",Qo=An.get("touch")==="1"||An.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches,Es=["high","medium","lite"].includes(An.get("q"))?An.get("q"):Qo?"lite":"high",D_=Math.max(0,Math.min(200,parseInt(An.get("pieces")||"0",10)||0)),z_={high:2,medium:1.5,lite:1},k_=Math.max(0,Math.min(5e3,parseInt(An.get("seam")||"0",10)||0)),Oo=(An.get("fall")||"").split(",").map(Number),N_=Oo.length===2&&Oo.every(Number.isFinite)?{safe:Oo[0],perM:Oo[1]}:null,Vi=new Set((An.get("mut")||"").split(",").filter(Boolean));Yi.dataset.room="loading";const U_=n=>{Yi.dataset.room="error",Yi.dataset.roomError=String(n&&n.message||n);const e=document.getElementById("err");e&&(e.hidden=!1,e.textContent="Комната не загрузилась: "+Yi.dataset.roomError),console.error(n)};async function F_(n){const e=`../rooms/${n}.json`;if(!pf[e])throw new Error("нет комнаты "+n);const t=await pf[e]();return JSON.parse(JSON.stringify(t.default||t))}async function O_(){const n=document.createElement("canvas");document.body.appendChild(n);const e=new cv({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Uo}),t={lost:0,restored:0};n.addEventListener("webglcontextlost",W=>{t.lost++,Yi.dataset.roomGlLost=String(t.lost),W.preventDefault()}),n.addEventListener("webglcontextrestored",()=>{t.restored++}),e.shadowMap.enabled=!0,e.shadowMap.type=Or,e.toneMapping=Di,e.autoClear=!1,e.info.autoReset=!1;const i={...Zv[Es]},s=Es==="lite"?Math.min(devicePixelRatio,1.5)*.8:Math.min(devicePixelRatio,2);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight);const r=new Of;r.fog=new mc(724242,.012);const a=new Zr(e),l=a.fromScene(new uv,.04).texture;a.dispose(),r.environment=Vi.has("dark")?null:l,r.environmentIntensity=.06;const c=new fp(16763024,2365970,Vi.has("dark")?0:.2);r.add(c);const o=new Jn(70,innerWidth/innerHeight,.05,200);r.add(o);const f=Jv(e,r,o,null);f.configure({msaa:i.msaa,bloom:i.bloom,hdr:i.hdr,prepass:!1,ldr:!1}),f.uniforms.uTint.value.set(1.05,1,.93);const h=t1({coarse:Qo});n1(window,document,h);const d=(An.get("sa")||"").split(",").map(Number),p=M_(document,cs,{fps:mf,input:h,coarse:Qo,sim:d.length===4&&d.every(Number.isFinite)?d:null});Uo&&An.get("hud")!=="1"&&(p.root.style.display="none",p.ui.style.display="none");let u=null,_=null,g=null,m=0;async function S(W,j=null){const L=performance.now(),R=w1(W);if(R.length)throw new Error("схема: "+R.slice(0,3).map(V=>V.path+" "+V.msg).join("; "));const J=m1(W),[we,de,Ce]=J.size,ze={x0:-2.4,x1:we+2.4,z0:-2.4,z1:Ce+2.4,h:de},Se=await U1(Fo,{bounds:ze,bind:!1});dd({PH:hf,playerR:xn.r,spawn:{x:J.spawn.x,z:J.spawn.z,yaw:J.spawn.yaw,pitch:0},speed:3.2,boundsAt:()=>ze,placeAt:()=>!0,roomHeight:()=>de});const T=l_(J,W,Se,{mut:Vi,pieces:D_,seam:k_,fall:N_,pieceScale:z_[Es]||1}),k=g_(J,W,{scene:r,lang:cs,mut:Vi,tier:Vi.has("dark")?{...i,spots:0,points:0}:i});Vi.has("dark")&&k.darken(),k.hide((An.get("hide")||"").split(",").filter(Boolean));const P=Ov(J.spawn.x,J.spawn.z);P.yaw=J.spawn.yaw,P.pitch=-.08,P.respawn=()=>{P.x=J.spawn.x,P.z=J.spawn.z,P.y=0,P.vy=0,P.yaw=J.spawn.yaw},j&&T.restore(j);const Z=performance.now()-L;return{room:W,C:J,phys:Se,sys:T,view:k,pl:P,buildMs:Z}}function C(){u&&(u.view.dispose(),u.phys.dispose(),u=null)}let v="grip",w=null;const E=o1();p.tool(v);let M="cut";const A=W=>{M=W,p.tool(v,M)},z=()=>{if(u&&v==="grip"&&u.sys.S.held){u.sys.turnHeld(u.pl);return}v!=="cut"&&(v="cut"),A(M==="cut"?"weld":"cut")};p.onMode(()=>A(M==="cut"?"weld":"cut")),p.onTurn(()=>{u&&u.sys.turnHeld(u.pl)});const I={press:new Set,fire:!1,rmb:!1},B=(W,j)=>{u&&(u.pl.yaw-=W*.0022,u.pl.pitch=Math.max(-1.45,Math.min(1.45,u.pl.pitch-j*.0022)))};addEventListener("keydown",W=>{W.repeat||(h.setDevice("kbm"),h.keyDown(W.code),W.code==="KeyR"&&z(),["Space","KeyQ","KeyF","KeyE"].includes(W.code)&&W.preventDefault())}),addEventListener("keyup",W=>h.keyUp(W.code)),addEventListener("pointermove",W=>{W.pointerType==="mouse"&&(W.movementX||W.movementY)&&h.setDevice("kbm")},{passive:!0}),n.addEventListener("mousedown",W=>{if(h.device!=="touch"){if(p.noteOpen){p.note("");return}if(document.pointerLockElement!==n){try{const j=n.requestPointerLock();j&&j.catch&&j.catch(()=>{})}catch{}return}W.button===0&&(I.fire=!0,I.press.add("fire")),W.button===2&&(I.press.add("throw"),I.rmb=!0)}}),addEventListener("mouseup",W=>{W.button===0&&(I.fire=!1),W.button===2&&(I.rmb=!1)}),addEventListener("blur",()=>{I.fire=!1,I.rmb=!1}),addEventListener("contextmenu",W=>W.preventDefault()),addEventListener("mousemove",W=>{document.pointerLockElement===n&&B(W.movementX,W.movementY)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),f.resize()});const D=W=>[W.x,W.y+W.eye,W.z],Y=W=>{const j=Math.cos(W.pitch);return[-Math.sin(W.yaw)*j,Math.sin(W.pitch),-Math.cos(W.yaw)*j]},O=W=>w_(u.C,u.room,cs,W,u.sys.S.partKind);function K(W,j,L){const{sys:R}=u,J=R.S,we=p.L,de=O(W);if(J.drag)return{text:we.dragging};if(J.held&&R.cutter.snapPose(J.held))return{text:we.snap};const Ce=!!(W&&W.kind==="static"&&W.box&&["truss","gate"].includes(W.box.kind));if(v==="grip"){const k=!J.held&&!J.noteHeld?R.grabInfo(W):null;return Ce?{text:`${de} - ${we.shell}`,no:!0}:k?k.why==="тяжело"?{text:`${de} · ${we.heavy}`}:{text:`${de} · ${we.holds.replace("{k}",No[cs].many[k.kind]||No[cs].many.weld).replace("{n}",k.n)}`,no:!0}:{text:de}}if(J.strain&&J.t-J.strain.t<.4)return{text:we.strain.replace("{k}",Math.round(J.strain.k*100)),no:!0};if(J.stroke&&I.fire&&M==="cut"){const k=J.stroke,P=O({kind:"part",id:k.id});return k.why?{text:`${P} · ${we.refuse[k.why]||k.why}`,no:!0}:k.ok?{text:`${P} · ${k.kind==="loop"?we.hole:k.kind==="open"?we.poly:we.release}`}:{text:`${P} · ${k.t>.45?we.short:we.lead}`,no:k.t>.45}}if(!W&&!(M==="weld"&&J.held)){const k=R.aim(j,L,6);return k&&k.kind==="part"?{text:`${O(k)} · ${M==="weld"?we.weldno.далеко:we.tooFar}`,no:!0}:{text:""}}if(M==="weld"&&W&&W.kind==="cable"){const k=R.cableInfo(W);return k.why?{text:`${de} · ${we.cablev[k.why]}`,no:!0}:{text:k.verb==="join"?we.cablev.join:we.cablev.link.replace("{with}",O({kind:"cable",id:k.with}))}}if(M==="weld"&&!(W&&W.kind==="plate"&&W.seated)){const k=R.cutter.weldInfo(W);return k.why?{text:`${J.held?O({kind:"part",id:J.held}):de} · ${we.weldno[k.why]}`,no:!k.done}:{text:`${O({kind:"part",id:k.id})} + ${k.with==="world"?k.box&&O({kind:"static",id:k.box.prefab||k.box.id,box:k.box})||we.world:O({kind:"part",id:k.with})} - ${we.weldv}`}}if(J.refused&&J.t-J.refused.t<1.2&&I.fire)return{text:`${de} · ${we.refuse[J.refused.why]}`,no:!0};const ze=R.cutInfo(W);if(!ze)return{text:de};if(ze.j)return{text:`${No[cs][R.cutter.jointKind(ze.j)]||No[cs].weld} - ${we.cutv[ze.verb]}`};if(ze.verb==="нет")return{text:`${de} ${Ce?"-":"·"} ${ze.shell?we.shell:we.cutv.нет}`,no:!0};if(ze.verb==="болты")return{text:`${de} · ${we.cutv.болты.replace("{n}",ze.n)}`};const Se=ze.verb==="резать"&&W.kind==="part"?R.cutter.weldInfo(W):null,T=Se&&!Se.why&&Se.with!=="world"&&Math.hypot(...Se.at.map((k,P)=>k-W.at[P]))<.05;return{text:`${de} - ${we.cutv[ze.verb]}${T?" · "+we.seamHere:""}`}}function ne(W){if(v!=="cut"||M!=="cut"||!W)return[];const{sys:j}=u,L=[];if(W.kind==="bolt"||W.kind==="plate"){const R=j.panels.view(W.id);if(R.plate==="on"&&!R.seated)for(let J=0;J<4;J++)R.bolts[J]||L.push({at:j.boltAt(W.id,J),hot:W.kind==="bolt"?W.i===J:J===R.bolts.findIndex(we=>!we)})}else if(W.kind==="part"){const R=j.cutter.nearJoint(W.id,W.at);for(const J of j.cutter.jointsOf(W.id))if(j.cutter.jointKind(J)!=="seam"||J===R)for(const we of j.cutter.spots(J))L.push({at:we,hot:J===R})}return L}let te="grip",Pe={text:""},le="",be=-1;const ye=W=>{const j=u.sys.usable(W);return j?p.L.v[j]:""},ge={frame:[],phys:[],gap:[]},Ne=(W,j)=>{W.push(j),W.length>240&&W.shift()},fe=W=>{if(!W.length)return 0;const j=W.slice().sort((L,R)=>L-R);return j[Math.floor(.95*(j.length-1))]},Ue=8,Oe={cut:null,blast:null};let We=0;function Xe(W,j){const L=u.sys.S;for(;We<L.evN;We++){const R=L.events[L.events.length-(L.evN-We)];if(!R)continue;const J=R.kind==="explode"?"blast":R.kind==="joint_cut"||R.kind==="split"?"cut":"";J&&(Oe[J]={until:L.t+Ue,f:Oe[J]&&L.t<Oe[J].until?Oe[J].f:[],p:Oe[J]&&L.t<Oe[J].until?Oe[J].p:[]})}for(const R of Object.values(Oe))R&&L.t<R.until&&R.f.length<2e3&&(R.f.push(W),R.p.push(j))}let Ze=0,ht=-9;const $e=W=>{p.msg(W),ht=u.sys.S.t};function pt(){const W=u.sys.S,j=p.L;for(Ze>W.evN&&(Ze=0);Ze<W.evN;Ze++){const L=W.events[W.events.length-(W.evN-Ze)];L&&(L.kind==="seam_broke"?$e(j.broke):L.kind==="fall"?$e(j.fell.replace("{h}",L.h.toFixed(1)).replace("{d}",L.dmg)):L.kind==="death"?$e(L.cause==="fall"?j.died:j.dying):L.kind==="exit"?_?p.done(W.t,_.path()||"other"):$e(j.exit):L.kind==="ride_off"?$e(j.ride):L.kind==="cut_short"&&!L.why?$e(j.short):L.kind==="cut_refused"?$e(j.refuse[L.why]||L.why):L.kind==="cut_error"&&$e(j.refuse.сбой))}ht>-5&&(W.t-ht>2.5||W.t<ht)&&(p.msg(""),ht=-9),p.hp(W.hp),p.carry(!!W.held&&!W.drag)}function it(W){if(!u)return;const{sys:j,pl:L}=u;h.frame(I,B),E.sense(I),p.noteOpen&&((I.press.has("e")||I.fireNew)&&p.note(""),I.press.clear(),I.fire=!1);for(const Q of E.modes(I,v))v=Q,p.tool(v,M);L.input.forward=I.fwd||0,L.input.strafe=I.strafe||0,L.input.jump=I.press.has("jump"),L.input.crouch=!!I.crouch,L.input.crawl=!!I.crawl;const R=j.burden(),J=j.S.stun>0;L.speed=(I.run?5.2:3.2)*R.speed*(J?.25:1),L.jumpH=hf.jumpH*R.jump,J&&(L.input.jump=!1),ot(W);const we=D(L),de=Y(L);if(w=v!=="cut"?j.aimGrip(we,de,2.3):M==="weld"?j.aimWeld(we,de,2.6):j.aim(we,de,2.6),I.press.has("e")&&j.use(w)==="запись"){const Te=u.C.prefabOf[w.id];p.note((u.room.texts[cs]||u.room.texts.ru)[Te.text])}const Ce=E.grip(I,{able:v==="grip"&&!p.noteOpen,holding:!!(j.S.held||j.S.noteHeld),t:j.S.t});I.fireNew&&(te=v);const ze=()=>j.S.noteHeld?j.notes.stick(w,de):j.drop();Ce==="take"?j.grab(w)&&E.took(j.S.t):Ce==="drop"&&te==="grip"&&ze();const Se=E.throw(I,{holding:!!(j.S.held||j.S.noteHeld),t:j.S.t});Se&&(j.S.noteHeld?ze():j.throwHeld(de,Se)),j.S.firing=E.cutting(I,v)&&M==="cut";const T=E.cutting(I,v)&&(w||M==="weld"&&j.S.held)?j.cut(w,W,{o:we,d:de},M):"",k=j.step(W,L);_&&_.frame(W,L,m),Ne(ge.phys,k),pt(),I.press.clear();const P=!!(w&&j.doorOf(w)&&!j.isOn(j.doorOf(w))),Z=O(w),V=ye(w),xe=j.canGrab(w),pe=[w&&w.kind+w.id+(w.i??""),v,M,j.S.held,j.S.drag].join("|");return(pe!==le||j.S.t-be>.1||j.S.t<be)&&(Pe=K(w,we,de),le=pe,be=j.S.t),p.target(Pe.text.replace(/\{([RF])\}/g,(Q,Te)=>p.L[(h.device==="touch"?"touch":"key")+Te]),V,P,Pe.no),u.view.marks(ne(w)),p.touch.update({act:V?"e":xe?"grip":w&&j.canCut(w)?"cut":"",text:V||(xe?Z:""),hold:!1,ring:0,held:!!(j.S.held||j.S.noteHeld),ladder:!1,heat:0,over:!1,kickCd:0,slow:w&&w.kind==="bolt"?.55:1,hp:1}),p.bar(T?j.S.stroke?j.S.stroke.prog:j.progress(w):0),p.flash(j.S.flash),k}function ot(W){const{sys:j,pl:L}=u,R=j.playerCol(L);if(Bv(L,R.col,W,R.extra,R.soft),L.kx||L.kz){const J=L.x,we=L.z;L.x+=L.kx*W,L.z+=L.kz*W,la(L,J,we,[R.col.boxes,R.extra],[],xn.r,de=>de.y1>L.y+xn.step&&de.y0<L.y+L.h),L.kx*=Math.pow(.05,W),L.kz*=Math.pow(.05,W)}}function vt(W){if(!u)return;const{pl:j,view:L}=u,R=D(j);return Zn(R[0],R[1],R[2],o.position),Cs(R[2],o.quaternion).multiply(new _n().setFromEuler(new In(j.pitch,j.yaw,0,"YXZ"))),L.update(u.sys,W,R,j),e.info.reset(),f.render(),e.info.render}function It(){const W=u.sys.S,j=W.last,L=W.work;let R="";return j&&(R+=`
последнее: ${j.what} · ${O({kind:"part",id:j.id})||j.id} (${j.id})${j.pts?` · точек ${j.pts}`:""}${j.cells?`, ячеек ${j.cells}`:""} -> ${j.out||"?"} · ${j.ms} мс, шагов ${j.n} · ${(W.t-j.t).toFixed(0)} с назад`),L&&L.ms>8&&(R+=`
расчёт: ${L.what} ${L.ms.toFixed(1)} мс, шагов ${L.n}`),Dt.n&&(R+=`
ошибка кадра (${Dt.n}): ${Dt.msg}`),R}const Dt={n:0,msg:""},Mt=W=>{Dt.n++,Dt.msg=String(W&&W.message||W).slice(0,120),Yi.dataset.roomFault=Dt.n,Dt.n<5&&console.error("[room] кадр:",W)};let Jt=0,Be=0,Ke=0,lt=0;function ut(W){if(Be++,W-Jt<500)return;Ke=Be*1e3/(W-Jt),Be=0,Jt=W;const j=u.phys.stats(),L=u.view.stats(),R=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" МБ":"н/д",J=(de,Ce)=>{const ze=Oe[de];return ze&&ze.f.length?`
после ${Ce} (${Ue} с): кадр p95 ${fe(ze.f).toFixed(1)}, худший ${Math.max(...ze.f).toFixed(1)} мс; физика p95 ${fe(ze.p).toFixed(2)}, худший ${Math.max(...ze.p).toFixed(2)} мс`:""},we=`${u.room.id} · ${Fo} · ${Es}
кадр ${Ke.toFixed(0)} к/с, p95 ${fe(ge.frame).toFixed(1)} мс · физика p95 ${fe(ge.phys).toFixed(2)} мс
тела: не спят ${j.awake}, спят ${j.asleep} из ${j.total} · куски ${u.sys.S.pieces.size} (ячеек ${u.sys.cutter.cellCount()}), запас ${u.sys.cutter.load().toFixed(1)} из ${u.sys.cutter.cap}, слито ${u.sys.S.merged.length}${It()}
вызовы ${lt}, треуг. ${L.tris}, память ${R}, геом. ${e.info.memory.geometries}, текст. ${e.info.memory.textures}
кадр в кадр p95 ${fe(ge.gap).toFixed(1)} мс, экран ${innerWidth}x${innerHeight} x${devicePixelRatio.toFixed(2)}${J("cut","реза")}${J("blast","взрыва")}`;p.fps(we),Yi.dataset.roomFps=Ke.toFixed(1)}const ie=An.get("src");u=await S(ie&&/^[a-z0-9_./-]+\.json$/i.test(ie)&&!ie.includes("..")?await(await fetch(ie,{cache:"no-store"})).json():await F_(I_));{const W=R_({C:u.C,S:u.sys.S,lifts:u.sys.lifts||null,mut:Vi}),j=W.known&&!Vi.has("notel")&&L_(location,{bench:Uo})&&C_({cfg:P_(),dev:Qo?"touch":"pc",tier:Es});W.on&&(_=W,_.onSend=(L,R)=>{g=L,j&&j(L,R)},j&&addEventListener("pagehide",()=>_.finish("leave"))),Yi.dataset.roomTel=_?j?"on":"local":"off"}p.note("");let zt=performance.now(),ft=zt,ct=0;if(!Uo){const W=j=>{const L=!Vi.has("noloopguard");L&&requestAnimationFrame(W);const R=Math.min(.05,(j-zt)/1e3);zt=j;const J=performance.now();Ne(ge.gap,j-ft),ft=j;let we=0;try{we=it(R),ct+=R;const Ce=vt(ct);lt=Ce?Ce.calls:0}catch(Ce){if(!L)throw Ce;Mt(Ce)}const de=performance.now()-J;if(Ne(ge.frame,de),Xe(de,we||0),m=de,mf)try{ut(j)}catch(Ce){Mt(Ce)}L||requestAnimationFrame(W)};requestAnimationFrame(W)}const qe=1/60,yt={get id(){return u&&u.room.id},tel(){return _?{path:_.path(),sent:g,now:_.packet(_.path()||"none")}:null},state(){const W=u.sys.S;return{id:u.room.id,phys:Fo,tier:Es,t:+W.t.toFixed(2),player:{x:+u.pl.x.toFixed(3),y:+u.pl.y.toFixed(3),ground:u.pl.ground,z:+u.pl.z.toFixed(3),yaw:+u.pl.yaw.toFixed(3),pitch:+u.pl.pitch.toFixed(3),crouch:!!u.pl.crouch,crawl:!!u.pl.crawl,eye:+u.pl.eye.toFixed(3)},tool:v,held:W.held,target:w&&{kind:w.kind,id:w.id},lit:u.C.lights.map(j=>[j.id,u.sys.isOn(j.id)]),joints:[...W.joints.keys()],cables:[...W.cablesCut],windows:[...W.windows].map(([j,L])=>[j,L.broken]),p:+W.p.toFixed(3),doors:[...W.doors].map(([j,L])=>[j,+L.open.toFixed(2)]),hp:+W.hp.toFixed(1),stun:+W.stun.toFixed(2),exit:W.exit,anchored:[...W.anchored],strain:W.strain,pieces:[...W.pieces.keys()],merged:W.merged.map(j=>j.id),noteHeld:W.noteHeld,notes:[...W.notes.values()].map(j=>[j.id,j.on]),panels:u.C.panels.map(j=>[j.id,u.sys.panels.view(j.id).plate]),burned:W.burned,ejected:W.ejected,deaths:W.deaths,events:W.events.slice(-40),bodies:u.phys.stats()}},put(W,j){const L=u.pl;if(L.x=W[0],L.z=W[1],L.y=W[2]||0,L.vy=0,L.ground=!W[2],u.sys.S.peak=null,j){const R=D(L),J=[j[0]-R[0],j[1]-R[1],j[2]-R[2]];L.yaw=Math.atan2(-J[0],-J[2]),L.pitch=Math.atan2(J[1],Math.hypot(J[0],J[2]))}return yt.aim()},frameIn(W){const j=u.pl;W.yaw!==void 0&&(j.yaw=W.yaw),W.pitch!==void 0&&(j.pitch=W.pitch),W.tool&&W.tool!==v&&(v=W.tool,p.tool(v,M)),W.mode&&W.mode!==M&&A(W.mode),W.turn&&u.sys.turnHeld(j);const L={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",crouch:"KeyC"};for(const J in L)W[J]?h.keyDown(L[J]):h.keyUp(L[J]);W.jump&&h.press("jump"),W.use&&h.press("interact");const R=I.fire;I.fire=!!W.fire,W.fire&&!R&&I.press.add("fire"),it(qe),ct+=qe},frameEnd(){for(const W of["KeyW","KeyS","KeyA","KeyD","KeyC"])h.keyUp(W);I.fire=!1},aim(){return w=u.sys.aim(D(u.pl),Y(u.pl),v==="cut"?2.6:2.3),w&&{kind:w.kind,id:w.id,t:+w.t.toFixed(2),i:w.i}},tool(W,j){return v=W,j&&(M=j),p.tool(W,M),v},act(W,j=0){const L=()=>D(u.pl),R=()=>Y(u.pl);if(W==="cut"){v="cut";let J=0;for(let we=0;we<Math.round(j/qe);we++)w=u.sys.aim(L(),R(),2.6),w&&(u.sys.cut(w,qe,{o:L(),d:R()},M),J++),u.sys.step(qe,u.pl);return J}return W==="grab"?(v="grip",w=u.sys.aimGrip(L(),R(),2.3),u.sys.grab(w)):W==="use"?(w=u.sys.aim(L(),R(),2.3),u.sys.use(w)):W==="throw"?u.sys.throwHeld(R(),j||1):null},advance(W){const j=Math.round(W/1e3/qe);for(let L=0;L<j;L++)u.pl.input.forward=0,u.pl.input.strafe=0,u.pl.input.jump=!1,ot(qe),u.sys.step(qe,u.pl);return ct+=j*qe,j},drive(W,j={}){const L=Math.max(1,Math.round(W/1e3/qe)),R={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",crouch:"KeyC"},J=Object.keys(R).filter(de=>j[de]);for(const de of J)h.keyDown(R[de]);j.fire&&(I.fire=!0,I.press.add("fire"));for(const de of j.press||[])h.press(de);const we=de=>{const Ce=D(u.pl),ze=[de[0]-Ce[0],de[1]-Ce[1],de[2]-Ce[2]];u.pl.yaw=Math.atan2(-ze[0],-ze[2]),u.pl.pitch=Math.atan2(ze[1],Math.hypot(ze[0],ze[2]))};for(let de=0;de<L;de++){if(j.from){const Ce=L>1?de/(L-1):1;we(j.to?j.from.map((ze,Se)=>ze+(j.to[Se]-ze)*Ce):j.from)}it(qe)}for(const de of J)h.keyUp(R[de]);return j.fire&&(I.fire=!1),ct+=L*qe,L},frame(){const W=vt(ct);return{calls:W.calls,triangles:W.triangles}},frameFrom(W,j){const L=u.pl;yt.ghost||(yt.ghost=new Pt(new gc(.26,.78,6,16),new Mn({color:14263361,roughness:.5,emissive:3810308})),r.add(yt.ghost));const R=yt.ghost;R.visible=!0,Zn(L.x,L.y+.65,L.z,R.position),Cs(L.z,R.quaternion),u.view.update(u.sys,ct,W,L),Zn(W[0],W[1],W[2],o.position);const J=Zn(j[0],j[1],j[2],new ue);o.up.set(0,1,0).applyQuaternion(Cs(W[2])),o.lookAt(J),e.info.reset(),f.render(),R.visible=!1,o.up.set(0,1,0)},idFrame(){u.view.batch.off(),u.view.idOnly(!0);try{return yt.idFrameRaw()}finally{u.view.idOnly(!1),u.view.batch.on()}},idFrameRaw(){const W=u.view.keyMeshes(),j=[],L=[...W.keys()],R=new Map;r.traverse(P=>{(P.isMesh||P.isInstancedMesh)&&j.push([P,P.material,P.visible])});const J=new Ls({color:0});for(const[P]of j)P.material=J;L.forEach((P,Z)=>{const V=new St().setHSL(Z/L.length,1,.5),xe=new Ls({color:V});R.set(P,V);for(const pe of W.get(P))pe.visible&&(pe.material=xe)});const we=r.fog;r.fog=null;const de=new dt;e.getDrawingBufferSize(de);const Ce=new Xn(Math.max(1,de.x>>1),Math.max(1,de.y>>1));e.setRenderTarget(Ce),e.setClearColor(0,1),e.clear();const ze=D(u.pl);Zn(ze[0],ze[1],ze[2],o.position),Cs(ze[2],o.quaternion).multiply(new _n().setFromEuler(new In(u.pl.pitch,u.pl.yaw,0,"YXZ"))),u.view.update(u.sys,ct,ze,u.pl);for(const[P]of j)P.isMesh&&P.material===J&&P.material.transparent&&(P.visible=!1);e.render(r,o);const Se=new Uint8Array(Ce.width*Ce.height*4);e.readRenderTargetPixels(Ce,0,0,Ce.width,Ce.height,Se),e.setRenderTarget(null),Ce.dispose(),r.fog=we;for(const[P,Z,V]of j)P.material=Z,P.visible=V;const T=Object.fromEntries(L.map(P=>[P,0])),k=L.map(P=>R.get(P)).map(P=>[P.r*255,P.g*255,P.b*255]);for(let P=0;P<Se.length;P+=4){if(Se[P]+Se[P+1]+Se[P+2]<30)continue;let Z=-1,V=1e9;k.forEach((xe,pe)=>{const Q=Math.abs(xe[0]-Se[P])+Math.abs(xe[1]-Se[P+1])+Math.abs(xe[2]-Se[P+2]);Q<V&&(V=Q,Z=pe)}),Z>=0&&V<60&&T[L[Z]]++}return{px:T,total:Ce.width*Ce.height}},passCalls(){vt(ct),e.info.reset(),e.setRenderTarget(null);const W=[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate];e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;for(const L of u.view.pool.spots)L.shadow.needsUpdate=!1;e.render(r,o),[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate]=W;const j={calls:e.info.render.calls,triangles:e.info.render.triangles};return vt(ct),j},weldMany(W,j=10){const L=u.sys,R=L.cutter,J=L.phys,we=L.S,[de,Ce,ze]=u.C.size;yt.cutMany(W+j);const Se=[...we.pieces.keys()].sort((xe,pe)=>Math.max(...J.half(xe))-Math.max(...J.half(pe))),T=Se.length&&W>30?.5:.8,k=Math.floor((de-.8)/T),P=Math.floor((ze-.8)/T);for(const xe of Se)for(const pe of R.jointsOf(xe))L.cutJoint(pe.id);u.sys.step(qe,null);let Z=0,V=0;for(const xe of Se){if(V>=W||Z>=k*P)break;const pe=J.half(xe),Q=.6+Z%k*T,Te=.6+Math.floor(Z/k)*T,Ye=J.pose(xe);Z++,J.setPose(xe,[Q,Ce-pe[1]-.004,Te],[0,0,0,1],!1);let ke={};for(let He=0;He<70&&!ke.id&&!ke.why;He++)ke=R.weld({kind:"part",id:xe,at:[Q,Ce-.001,Te]},qe),we.t+=qe;ke.id?V++:J.setPose(xe,Ye.p,Ye.q,!1)}return L.anchors(!0),V},stripRoom(W=10,j=3,L=!0){const R=u.sys,J=R.phys,we=R.S,de=R.tiles,Ce={panels:0,holes:0,breach:!1},ze=P=>{for(let V=0;V<4;V++)R.panels.cut(P.id,V,99);R.grab({kind:"plate",id:P.id});const Z=we.held;Z&&(R.letGo(),J.setPose(Z,[1.5+Ce.panels%5*1.05,.05+.03*Math.floor(Ce.panels/5),3.2],[0,0,0,1],!1),Ce.panels++)},Se=de.filter(P=>!P.hull&&P.u1-P.u0>.9&&P.v1-P.v0>.9),T=["W","N","E","F","C","S"].flatMap(P=>Se.filter(Z=>Z.side===P).slice(0,2));for(const P of T)Ce.panels<W&&ze(P);const k=(P,Z,V,xe,pe)=>[...Array(10).keys()].map(Q=>{const Te=Q/10*Math.PI*2;return[Math.cos(Te)*pe,Math.sin(Te)*pe]});for(const P of["sheet1","table.top","door_a.door","cupboard.leaf0","cupboard.l"]){if(Ce.holes>=j||!J.has(P))continue;const Z=J.half(P),V=Z.indexOf(Math.min(...Z)),xe=[0,0,0];xe[V]=1;const pe=[0,0,0];pe[V]=Z[V];const Q=Math.min(...Z.filter((Te,Ye)=>Ye!==V))*.55;R.cutter.holeAt(P,xe,pe,k(0,0,0,0,Q))&&Ce.holes++}if(L){const P=de.find(Z=>Z.hull&&we.openTiles.includes(Z.tileOf));P&&(R.blowHull(P.id),Ce.breach=!0)}return Ce},stats(){const W=u.phys.stats(),j=u.view.stats();return{phys:Fo,tier:Es,bodies:W,tris:j.tris,meshes:j.meshes,batches:j.batches,members:j.members,doubled:j.doubled,plan:j.plan,planN:j.planN,buildMs:+u.buildMs.toFixed(1),geometries:e.info.memory.geometries,textures:e.info.memory.textures,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,physP95:+fe(ge.phys).toFixed(3),frameP95:+fe(ge.frame).toFixed(2),fps:Ke?+Ke.toFixed(1):null}},nan(){const W=[];return r.updateMatrixWorld(!0),r.traverse(j=>{j.matrixWorld.elements.some(L=>!Number.isFinite(L))&&W.push(j.type+":"+(j.userData.part||j.userData.door||j.userData.hatch||j.name||""))}),{objects:W.slice(0,20),cam:o.matrixWorld.elements.every(Number.isFinite),lights:u.view.pool.spots.concat(u.view.pool.points).map(j=>[+j.intensity.toFixed(2),j.position.toArray().every(Number.isFinite)])}},gl(){return{lost:t.lost,restored:t.restored,programs:(e.info.programs||[]).length,shadows:u.view.pool.spots.map(W=>W.shadow.needsUpdate),calls:lt}},perfReset(){ge.frame.length=0,ge.phys.length=0},perfRun(W=120){const j=[];for(let L=0;L<W;L++)it(qe),ct+=qe,j.push(ge.phys[ge.phys.length-1]);return{physP95:+fe(j).toFixed(3),physMax:+Math.max(...j).toFixed(3)}},frameRun(W=10){const j=[],L=[],R=e.getContext(),J=new Uint8Array(4);for(let de=0;de<W;de++){const Ce=performance.now();it(qe),ct+=qe;const ze=vt(ct);L.push(performance.now()-Ce),R.readPixels(0,0,1,1,R.RGBA,R.UNSIGNED_BYTE,J),j.push(performance.now()-Ce),lt=ze.calls}const we=j.slice().sort((de,Ce)=>de-Ce);return{frameP95:+fe(j).toFixed(1),frameP50:+we[Math.floor(W/2)].toFixed(1),cpuP50:+L.slice().sort((de,Ce)=>de-Ce)[Math.floor(W/2)].toFixed(1),cpuP95:+fe(L).toFixed(1),calls:lt}},cutMany(W){const j=u.sys.cutter,L=u.sys.phys,R=u.sys.S;for(let J=0;J<400&&R.pieces.size<W;J++){const we=L.bodies().filter(Ce=>j.canSplit(Ce)).map(Ce=>({id:Ce,h:L.half(Ce)})).sort((Ce,ze)=>ze.h[0]*ze.h[1]*ze.h[2]-Ce.h[0]*Ce.h[1]*Ce.h[2]);if(!we.length)break;let de=!1;for(const{id:Ce,h:ze}of we){const Se=ze.indexOf(Math.max(...ze)),T=[.25,.2,.15];if(T[Se]=1,j.splitPart(Ce,T,0)){de=!0;break}}if(!de)break}return R.pieces.size},snapshot(){return JSON.stringify(u.sys.snapshot())},async reload(W){const j=u.room,L={x:u.pl.x,z:u.pl.z,yaw:u.pl.yaw,pitch:u.pl.pitch},R=performance.now();C();const J=performance.now();return u=await S(j,W?JSON.parse(W):null),Object.assign(u.pl,L),vt(ct),{unloadMs:+(J-R).toFixed(1),loadMs:+(performance.now()-J).toFixed(1)}},fpsNow(){return Jt=-1e9,Be=Math.max(Be,1),ut(performance.now()),document.getElementById("rfps").textContent},hud:()=>({target:document.getElementById("rtgt").textContent,hint:document.getElementById("rhint").hidden?"":document.getElementById("rhint").textContent,note:document.getElementById("rnote").hidden?"":document.getElementById("rnotet").textContent,msg:document.getElementById("rmsg").hidden?"":document.getElementById("rmsg").textContent,fps:(document.getElementById("rfps")||{}).textContent||"",fault:Dt.n}),sys:()=>u.sys,view:()=>u.view};window.__room=yt,vt(0),Yi.dataset.room="ready"}O_().catch(U_);
