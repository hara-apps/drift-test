import{V as Y,ap as Xe,aq as Ae,ar as be,C as _e,as as X,q as De,at as me,au as Ee,f as I,av as Le,e as J,aw as Me,D as Ye,Y as Qe,aa as Je,Q as le,I as Fe,g as he,ax as Ze,ay as et,az as tt,aA as at,a as it,aB as Ue,G as Oe,aC as ot,ae as nt,aD as rt,S as st,l as ke,p as pe,aE as lt,a3 as ct,R as dt,aF as ut,aG as ft}from"./room-D7XeDHMR.js";import{makeWorldSky as mt,readStars as ht}from"./sky-RXGuKlX9.js";import{A as de,i as pt,H as vt,E as se,f as We,a as He,r as gt,b as ee,c as ae,S as Ce,R as xt,d as yt}from"./ext_data-DbnMi5Xz.js";import"./scene-C3pHmcId.js";import{sunDir as wt}from"./schema-DRAt1R4v.js";import"./void_step-DIGSWBip.js";const ve={uniforms:{tDiffuse:{value:null},resolution:{value:new Y(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},St="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",bt=`
  uniform sampler2D tDiffuse; uniform float uCenter; uniform float uFloor; uniform vec2 uCell; uniform float uHotCut; varying vec2 vUv;
  void main() {
    float lg = 0.0, lm = 0.0, nm = 0.0;
    for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
      vec2 uv = vUv + (vec2(float(i), float(j)) - 1.5) * 0.25 * uCell;
      vec3 c = min(max(texture2D(tDiffuse, uv).rgb, vec3(0.0)), vec3(1000.0));
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      lg += log(l + uFloor);
      if (l < uHotCut) { lm += l; nm += 1.0; }
    }
    vec2 d = vUv - 0.5; float w = mix(1.0, exp(-dot(d, d) * 9.0), uCenter);
    gl_FragColor = vec4(lg / 16.0 * w, w, lm / max(nm, 1.0), 1.0);
  }`,_t=`
  uniform sampler2D tDiffuse; uniform vec2 uSrc; varying vec2 vUv;
  void main() {
    vec2 base = (floor(vUv * uSrc / 4.0) * 4.0 + 0.5) / uSrc; vec2 s = vec2(0.0); float mx = 0.0;
    for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { vec3 t = texture2D(tDiffuse, base + vec2(float(i), float(j)) / uSrc).rgb; s += t.rg; mx = max(mx, t.b); }
    gl_FragColor = vec4(s / 16.0, mx, 1.0);
  }`,Dt=`
  uniform sampler2D tAvg; uniform sampler2D tPrev; uniform float uK; uniform vec3 uKey; uniform float uHi; uniform float uMaxStep; varying vec2 vUv;
  void main() {
    vec3 a = texture2D(tAvg, vec2(0.5)).rgb; float avg = exp(a.r / max(a.g, 1e-6));
    float target = min(uKey.x / max(avg, 1e-5), uHi / max(a.b, 1e-5));
    target = clamp(target, uKey.y, uKey.z);
    float prev = texture2D(tPrev, vec2(0.5)).r;
    float e = target;
    if (prev > 0.0) { float st = (log(target) - log(prev)) * uK; e = exp(log(prev) + clamp(st, -uMaxStep, uMaxStep)); }
    gl_FragColor = vec4(e, avg, target, 1.0);
  }`,Lt=`
  uniform sampler2D tDiffuse; uniform sampler2D tEye; uniform vec2 uTexel; uniform vec2 uBloomFrom; varying vec2 vUv;
  // порог - ПОСЛЕ экспозиции глаза: снаружи грунт и металл до экспозиции на порядок ярче интерьера, а светиться должны
  // только диск Солнца и блики. Внутри глаз = 1, и формула та же, что в engine/post.js
  vec3 tap(vec2 o, float e) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb * e, vec3(0.0)), vec3(48.0)); }
  void main() {
    float e = texture2D(tEye, vec2(0.5)).r;
    vec3 c = (tap(vec2(-1.0, -1.0), e) + tap(vec2(1.0, -1.0), e) + tap(vec2(-1.0, 1.0), e) + tap(vec2(1.0, 1.0), e)) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(uBloomFrom.x, uBloomFrom.x * 1.8, l), 1.0);
  }`,Mt=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`,kt=`
  uniform sampler2D tDiffuse; uniform sampler2D tB0; uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tEye; uniform float uBloom;
  uniform float uExposure; uniform vec3 uTint; uniform float uTime; uniform float uGrain; uniform float uVig; uniform float uWake; uniform float uHurt; uniform float uFade; uniform float uWarp;
  uniform float uFxaa; uniform vec2 uTexel; uniform float uCool;
  varying vec2 vUv;
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec3 src(vec2 uv) { return min(max(texture2D(tDiffuse, uv).rgb, vec3(0.0)), vec3(4096.0)); }
  void main() {
    vec2 d = vUv - 0.5; float r2 = dot(d, d);
    vec2 uv = vUv;
    if (uWarp > 0.001) uv = clamp(vUv + vec2(sin(vUv.y * 46.0 + uTime * 23.0), sin(vUv.x * 31.0 - uTime * 17.0) * 0.4) * 0.006 * uWarp, 0.0, 1.0);
    float eye = texture2D(tEye, vec2(0.5)).r;
    float caK = 0.008 * uWake + 0.02 * uHurt + 0.05 * uWarp;
    vec3 c = src(uv);
    if (caK > 0.0005) { vec2 ca = d * r2 * (0.004 + caK) + vec2(0.004 * uWarp, 0.0); c = vec3(src(uv + ca).r, c.g, src(uv - ca).b); }
    c *= eye;      // свечение уже посчитано после экспозиции глаза
    if (uBloom > 0.0) c += (texture2D(tB0, vUv).rgb * 0.5 + texture2D(tB1, vUv).rgb * 0.34 + texture2D(tB2, vUv).rgb * 0.26) * uBloom;
    c *= uExposure * uTint;
    c *= 1.0 - uVig * smoothstep(0.12, 0.62, r2);
    c = mix(c, c * vec3(1.5, 0.35, 0.3), uHurt * smoothstep(0.05, 0.5, r2));
    c = aces(c);
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(c, c * vec3(0.94, 1.0, 1.08), (1.0 - l) * 0.35 * uCool);      // холодные тени: внутри как в игре, снаружи по файлу мира
    c = pow(c, vec3(1.0 / 2.2));
    // треугольный дизеринг в долю младшего разряда (полосы на тёмном градиенте неба) и прежнее зерно
    vec2 g = gl_FragCoord.xy + fract(uTime) * 61.0;
    c += (h(g) - h(g + 17.31)) / 255.0 + (h(vUv * 1000.0 + fract(uTime) * 17.0) - 0.5) * uGrain;
    gl_FragColor = vec4(c * uFade, 1.0);
  }`;function Pt(a,e,t,i){const n={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},tEye:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new I(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0},uFxaa:{value:0},uTexel:{value:new Y},uCool:{value:1}},o=U=>new Ae(new be({...U,vertexShader:St,depthTest:!1,depthWrite:!1})),d=o({uniforms:n,fragmentShader:kt}),r={tDiffuse:{value:null},tEye:{value:null},uTexel:{value:new Y},uBloomFrom:{value:new Y(.95,1)}},s={tDiffuse:{value:null},uDir:{value:new Y}},c={tDiffuse:{value:null},uCenter:{value:.6},uFloor:{value:1e-4},uCell:{value:new Y(1/64,1/64)},uHotCut:{value:200}},l={tDiffuse:{value:null},uSrc:{value:new Y}},y={tAvg:{value:null},tPrev:{value:null},uK:{value:1},uKey:{value:new I(.1,.5,1)},uHi:{value:1e9},uMaxStep:{value:1e9}},m=o({uniforms:r,fragmentShader:Lt}),w=o({uniforms:s,fragmentShader:Mt}),F=Xe.clone(ve.uniforms),h=new Ae(new be({uniforms:F,vertexShader:ve.vertexShader,fragmentShader:ve.fragmentShader,depthTest:!1,depthWrite:!1}));let E=null;const C=o({uniforms:c,fragmentShader:bt}),O=o({uniforms:l,fragmentShader:_t}),H=o({uniforms:y,fragmentShader:Dt}),D=new Y,T=new _e(0),N={type:me,depthBuffer:!1,minFilter:De,magFilter:De},W=[new X(64,64,N),new X(16,16,N),new X(4,4,N),new X(1,1,N)],A=[new X(1,1,{...N,type:Ee}),new X(1,1,{...N,type:Ee})];let B=0,M=null,S=null,k=[];const p={k:1,key:[.1,.5,1],floor:1e-4,center:.6,hi:1e9,hotCut:200,maxStep:1e9,scale:1,bloomFrom:.95,eyeReset:!0,fxaa:!1};let L=1;function f(){M&&M.dispose();for(const v of k)v.a.dispose(),v.b.dispose();k=[],a.getDrawingBufferSize(D);const U=S.ldr?Le:me;L=p.scale;const x=Math.max(16,Math.round(D.x*L)),g=Math.max(16,Math.round(D.y*L));M=new X(x,g,{type:U,samples:S.msaa||0}),c.uCell.value.set(1/64,1/64),n.uTexel.value.set(1/D.x,1/D.y),E&&E.dispose(),E=new X(D.x,D.y,{type:Le,depthBuffer:!1}),F.resolution.value.set(1/D.x,1/D.y);const P=S.bloomFrom||2;if(r.uTexel.value.set(P>1?1/x:0,P>1?1/g:0),S.bloom)for(let v=0;v<3;v++){const _=Math.max(8,x>>v+P),R=Math.max(8,g>>v+P),G={type:me,depthBuffer:!1};k.push({a:new X(_,R,G),b:new X(_,R,G),w:_,h:R})}}function u(U,x){s.tDiffuse.value=U.texture,s.uDir.value.set(1/x.w,0),a.setRenderTarget(x.b),w.render(a),s.tDiffuse.value=x.b.texture,s.uDir.value.set(0,1/x.h),a.setRenderTarget(x.a),w.render(a)}function b(){c.tDiffuse.value=M.texture,c.uFloor.value=p.floor,c.uCenter.value=p.center,c.uHotCut.value=p.hotCut,c.uCell.value.set(p.sparse?0:1/64,p.sparse?0:1/64),a.setRenderTarget(W[0]),C.render(a);for(let g=1;g<4;g++)l.tDiffuse.value=W[g-1].texture,l.uSrc.value.set(W[g-1].width,W[g-1].height),a.setRenderTarget(W[g]),O.render(a);const U=A[B],x=A[1-B];y.tAvg.value=W[3].texture,y.tPrev.value=U.texture,y.uK.value=p.eyeReset?1:p.k,y.uKey.value.set(...p.key),y.uHi.value=p.hi,y.uMaxStep.value=p.eyeReset?1e9:p.maxStep,a.setRenderTarget(x),H.render(a),B=1-B,p.eyeReset=!1,n.tEye.value=x.texture}const z=new Float32Array(4);return{uniforms:n,ctl:p,world:!0,configure(U){S={...U},f()},resize(){S&&f()},target:()=>M,eye(){return a.readRenderTargetPixels(A[B],0,0,1,1,z),{exposure:z[0],avg:z[1],target:z[2]}},render(){p.scale!==L&&f(),a.setRenderTarget(M),a.setClearColor(T,1),a.clear(),S.prepass&&i&&a.render(i,t),a.render(e,t),p.slow&&a.render(e,t),n.tDiffuse.value=M.texture,p.measure!==!1&&b(),k.length&&p.bloom!==!1?(r.tDiffuse.value=M.texture,r.tEye.value=n.tEye.value,r.uBloomFrom.value.set(p.bloomFrom,1),a.setRenderTarget(k[0].a),m.render(a),u(k[0].a,k[0]),u(k[0].a,k[1]),u(k[1].a,k[2]),n.tB0.value=k[0].a.texture,n.tB1.value=k[1].a.texture,n.tB2.value=k[2].a.texture,n.uBloom.value=.75):(n.tB0.value=n.tB1.value=n.tB2.value=M.texture,n.uBloom.value=0),p.fxaa?(a.setRenderTarget(E),d.render(a),F.tDiffuse.value=E.texture,a.setRenderTarget(null),h.render(a)):(a.setRenderTarget(null),d.render(a))}}}const ge=new J;class ue{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new I,new I,new I,new I],far:[new I,new I,new I,new I]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){const i=this.zNear,n=this.zFar,o=e.elements[11]===0;return ge.copy(e).invert(),this.vertices.near[0].set(1,1,i),this.vertices.near[1].set(1,-1,i),this.vertices.near[2].set(-1,-1,i),this.vertices.near[3].set(-1,1,i),this.vertices.near.forEach(function(d){d.applyMatrix4(ge)}),this.vertices.far[0].set(1,1,n),this.vertices.far[1].set(1,-1,n),this.vertices.far[2].set(-1,-1,n),this.vertices.far[3].set(-1,1,n),this.vertices.far.forEach(function(d){d.applyMatrix4(ge);const r=Math.abs(d.z);o?d.z*=Math.min(t/r,1):d.multiplyScalar(Math.min(t/r,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new ue);t.length=e.length;const i=this.vertices.near[0].z,n=this.vertices.far[0].z;for(let o=0;o<e.length;o++){const d=t[o];if(o===0)for(let r=0;r<4;r++)d.vertices.near[r].copy(this.vertices.near[r]);else{const r=(e[o-1]*n-i)/(n-i);for(let s=0;s<4;s++)d.vertices.near[s].lerpVectors(this.vertices.near[s],this.vertices.far[s],r)}if(o===e.length-1)for(let r=0;r<4;r++)d.vertices.far[r].copy(this.vertices.far[r]);else{const r=(e[o]*n-i)/(n-i);for(let s=0;s<4;s++)d.vertices.far[s].lerpVectors(this.vertices.near[s],this.vertices.far[s],r)}}}toSpace(e,t){for(let i=0;i<4;i++)t.vertices.near[i].copy(this.vertices.near[i]).applyMatrix4(e),t.vertices.far[i].copy(this.vertices.far[i]).applyMatrix4(e)}}const Te={lights_fragment_begin:`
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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

	#ifdef USE_LIGHT_PROBES_GRID

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+Me.lights_pars_begin},ze=new J,xe=new ue({webGL:!0}),Q=new I,At=new I,re=new Je,ye=[],we=[],Se=new J,Ne=new J,Et=new I(0,1,0);class Ct{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new I(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new ue({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){const t=new Ye(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){const e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){const e=this.frustums;for(let t=0;t<e.length;t++){const n=this.lights[t].shadow.camera,o=this.frustums[t],d=o.vertices.near,r=o.vertices.far,s=r[0];let c;s.distanceTo(r[2])>s.distanceTo(d[2])?c=r[2]:c=d[2];let l=s.distanceTo(c);if(this.fade){const y=this.camera,m=Math.max(y.far,this.maxFar),w=o.vertices.far[0].z/(m-y.near),F=.25*Math.pow(w,2)*(m-y.near);l+=F}n.left=-l/2,n.right=l/2,n.top=l/2,n.bottom=-l/2,n.updateProjectionMatrix()}}_getBreaks(){const e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":i(this.cascades,e.near,t,this.breaks);break;case"logarithmic":n(this.cascades,e.near,t,this.breaks);break;case"practical":o(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function i(d,r,s,c){for(let l=1;l<d;l++)c.push((r+(s-r)*l/d)/s);c.push(1)}function n(d,r,s,c){for(let l=1;l<d;l++)c.push(r*(s/r)**(l/d)/s);c.push(1)}function o(d,r,s,c,l){ye.length=0,we.length=0,n(d,r,s,we),i(d,r,s,ye);for(let y=1;y<d;y++)l.push(Qe.lerp(ye[y-1],we[y-1],c));l.push(1)}}update(){const e=this.camera,t=this.frustums;Se.lookAt(At,this.lightDirection,Et),Ne.copy(Se).invert();for(let i=0;i<t.length;i++){const n=this.lights[i],o=n.shadow.camera,d=(o.right-o.left)/this.shadowMapSize,r=(o.top-o.bottom)/this.shadowMapSize;ze.multiplyMatrices(Ne,e.matrixWorld),t[i].toSpace(ze,xe);const s=xe.vertices.near,c=xe.vertices.far;re.makeEmpty();for(let l=0;l<4;l++)re.expandByPoint(s[l]),re.expandByPoint(c[l]);re.getCenter(Q),Q.z=re.max.z+this.lightMargin,Q.x=Math.floor(Q.x/d)*d,Q.y=Math.floor(Q.y/r)*r,Q.applyMatrix4(Se),n.position.copy(Q),n.target.position.copy(Q),n.target.position.x+=this.lightDirection.x,n.target.position.y+=this.lightDirection.y,n.target.position.z+=this.lightDirection.z}}_injectInclude(){Me.lights_fragment_begin=Te.lights_fragment_begin,Me.lights_pars_begin=Te.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");const t=[],i=this,n=this.shaders;e.onBeforeCompile=function(o){const d=Math.min(i.camera.far,i.maxFar);i._getExtendedBreaks(t),o.uniforms.CSM_cascades={value:t},o.uniforms.cameraNear={value:i.camera.near},o.uniforms.shadowFar={value:d},n.set(e,o)},n.set(e,null)}_updateUniforms(){const e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(i,n){if(i!==null){const o=i.uniforms;this._getExtendedBreaks(o.CSM_cascades.value),o.cameraNear.value=this.camera.near,o.shadowFar.value=e}!this.fade&&"CSM_FADE"in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!("CSM_FADE"in n.defines)&&(n.defines.CSM_FADE="",n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new Y);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){const i=this.breaks[t],n=this.breaks[t-1]||0;e[t].x=n,e[t].y=i}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){const e=this.shaders;e.forEach(function(t,i){delete i.onBeforeCompile,delete i.defines.USE_CSM,delete i.defines.CSM_CASCADES,delete i.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),i.needsUpdate=!0}),e.clear()}}function Tt(a,e,{dir:t,irradiance:i,color:n,cascades:o,size:d}){const r=new I(...t).normalize(),s=new Ct({camera:e,parent:a,cascades:o,maxFar:260,mode:"practical",shadowMapSize:d,lightDirection:r.clone().negate(),lightIntensity:i,lightNear:1,lightFar:900,lightMargin:260,shadowBias:-25e-5});s.fade=!1;for(const m of s.lights)m.color.setRGB(...n),m.shadow.normalBias=.02,m.shadow.radius=1;for(const m of s.lights)a.remove(m),a.remove(m.target);let c=!1;const l=new WeakSet;function y(m){if(!m||l.has(m)||!(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial))return;l.add(m);const w=m.onBeforeCompile,F=m.customProgramCacheKey.bind(m);s.setupMaterial(m);const h=m.onBeforeCompile;m.onBeforeCompile=(E,C)=>{w&&w.call(m,E,C),h.call(m,E,C)},m.customProgramCacheKey=()=>F()+"|wk-csm",m.needsUpdate=!0}return{csm:s,toSun:r,adopt(m){m.traverse(w=>{w.isMesh&&(Array.isArray(w.material)?w.material:[w.material]).forEach(y)})},set(m){if(m!==c){c=m;for(const w of s.lights)c?(a.add(w),a.add(w.target)):(a.remove(w),a.remove(w.target))}},on:()=>c,shadows(m){for(const w of s.lights)w.castShadow=!!m},update(){c&&(e.updateMatrixWorld(),s.update())},resize(){s.updateFrustums()},dispose(){s.dispose()}}}const Re={big:.131,sat:.32},zt=[["uniform vec3 uSun; uniform float uFine;","uniform vec3 uSun; uniform float uFine; uniform vec4 uWk; uniform vec4 uWk2; uniform vec4 uWk3;"],["vec3 N = normalize(vN), bump = g(vP, 26.0) * 0.9 + g(vP, 70.0) * 0.35;",`vec3 N = normalize(vN), bump = vec3(0.0);
    #ifdef WK_LEAN
    if (uFine < 0.5)
    #endif
    bump = g(vP, 26.0) * 0.9 + g(vP, 70.0) * 0.35;      // у большого астероида ниже перезаписывается`],["      bump = (g(vP, 70.0) * 0.4 * f70 + g(vP, 190.0) * 0.8 * f190 + g(vP, 520.0) * 0.6 * f520) * (1.0 - 0.45 * dustA);",`      #ifdef WK_LEAN
      bump = vec3(0.0);
      #else
      bump = (g(vP, 70.0) * 0.4 * f70 + g(vP, 190.0) * 0.8 * f190 + g(vP, 520.0) * 0.6 * f520) * (1.0 - 0.45 * dustA) * uWk3.x;
      #endif`],["      if (nearG > 0.01) bump += g(vP, 1300.0) * 0.5 * nearG;",`      #ifndef WK_LEAN
      if (nearG > 0.01) bump += g(vP, 1300.0) * 0.5 * nearG;
      #endif`],["      vec4 s1 = w1 > 0.01 ? stones(vP + 3.7, 17.0) : vec4(0.0);",`      #ifdef WK_LEAN
      vec4 s1 = vec4(0.0), s2 = vec4(0.0), s3 = vec4(0.0);
      #else
      vec4 s1 = w1 > 0.01 ? stones(vP + 3.7, 17.0) : vec4(0.0);`],["      vec4 s3 = w3 > 0.01 ? stones(vP + 5.1, 170.0) : vec4(0.0);",`      vec4 s3 = w3 > 0.01 ? stones(vP + 5.1, 170.0) : vec4(0.0);
      #endif`],["grain = n3(x * 260.0, y * 260.0, z * 260.0);",`#ifdef WK_LEAN
      t = t0 * 0.3 + 0.35;
      #else
      grain = n3(x * 260.0, y * 260.0, z * 260.0);`],["+ 0.34 * nearG * fineT;",`+ 0.34 * nearG * fineT;
      #endif`],["      float rag = (n(vP * 23.0 + 1.7) * 0.6 + n(vP * 61.0) * 0.4 - 0.5) * 0.55;",`      #ifdef WK_LEAN
      float rag = 0.0;
      #else
      float rag = (n(vP * 23.0 + 1.7) * 0.6 + n(vP * 61.0) * 0.4 - 0.5) * 0.55;
      #endif`],["      float frost = smoothstep(0.52, 0.62, n(vP * 74.0 + 4.0)",`      #ifdef WK_LEAN
      float frost = 0.0;
      #else
      float frost = smoothstep(0.52, 0.62, n(vP * 74.0 + 4.0)`],["* shade * (1.0 - rk) * (1.0 - smoothstep(70.0, 150.0, dist));",`* shade * (1.0 - rk) * (1.0 - smoothstep(70.0, 150.0, dist));
      #endif`],["      tilt = -(s1.xyz * w1 * 0.8 + s2.xyz * w2 * 0.75 + s3.xyz * w3 * 0.6) * thin;","      tilt = -(s1.xyz * w1 * 0.8 + s2.xyz * w2 * 0.75 + s3.xyz * w3 * 0.6) * thin * uWk3.x;"],["      alb = mix(rock, dustC, reg) * (1.0 + 1.1 * stT);","      alb = mix(rock, dustC, reg) * (1.0 + 1.1 * stT * uWk3.y);"],["return clamp((ref - d) * uShP.y / 0.300 + 1.0, 0.0, 1.0); }","return clamp((ref - d) * uShP.y / (0.300 * max(uWk3.w, 1.0)) + 1.0, 0.0, 1.0); }"],["      ice = max(ice, frost);","      ice = max(ice, frost) * uWk3.z;"],["vec3 off = mat3(modelMatrix) * bump / length(modelMatrix[0].xyz);",`alb *= big > 0.0 ? uWk.x : uWk.y;
    vec3 wkDet = vec3(0.0);
    #ifdef WK_DETAIL
    if (big > 0.0) { wkDetail(vP * length(modelMatrix[0].xyz), N, dist, alb, ao, wkDet); }
    #endif
    vec3 off = mat3(modelMatrix) * bump / length(modelMatrix[0].xyz);`],["    vec3 nn = normalize(N - off);",`    vec3 nn = normalize(N - off + wkDet);
    nnF = normalize(nnF + wkDet);`],["float wrap = mix(0.12, 0.06, big), l = max(0.0, (dot(nn, uSun) + wrap) / (1.0 + wrap));",`float wrap = 0.0, l = max(0.0, dot(nn, uSun));
    #ifdef WK_LS
    { vec3 Ve = normalize(cameraPosition - vW); float ce = max(dot(nn, Ve), 0.0), ph = acos(clamp(dot(uSun, Ve), -1.0, 1.0));
      l = 2.0 * l / (l + ce + 1e-3) * (1.0 + uWk2.z * exp(-ph / max(uWk2.w, 1e-3))); }
    #endif`],["vec3 lit = mix(vec3(1.0, 0.86, 0.72), vec3(1.0), smoothstep(0.0, 0.45, l))",`key = uWk.z;
    vec3 lit = mix(vec3(1.0, 0.86, 0.72), vec3(1.0), smoothstep(0.0, 0.45, l))`],["vec3 c = alb * lit + min(alb, vec3(0.2)) * mix(vec3(0.03, 0.04, 0.06), vec3(0.012, 0.016, 0.026), big) * ao;","vec3 c = alb * lit + min(alb, vec3(0.2)) * mix(vec3(0.03, 0.04, 0.06), vec3(0.012, 0.016, 0.026), big) * ao * uWk2.y;"],["c += alb * vec3(0.098, 0.100, 0.110) * (0.16 + 0.84 * clamp(dot(nnF, Bd), 0.0, 1.0)) * ao * (1.0 - smoothstep(0.0, 0.3, l)) * dayB;","c += alb * vec3(0.098, 0.100, 0.110) * (0.16 + 0.84 * clamp(dot(nnF, Bd), 0.0, 1.0)) * ao * (1.0 - smoothstep(0.0, 0.3, l)) * dayB * uWk2.x;"],["c += alb * lampL * key * ao * (1.0 - 0.7 * smoothstep(0.0, 0.4, l));","c += alb * lampL * 0.62 * uWk.w * ao * (1.0 - 0.7 * smoothstep(0.0, 0.4, l));"],["c += alb * vec3(0.030, 0.031, 0.036) * (0.4 + 0.6 * clamp(dot(nnF, Rb), 0.0, 1.0)) * ao * mix(0.02, 1.0, dayB);","c += alb * vec3(0.030, 0.031, 0.036) * (0.4 + 0.6 * clamp(dot(nnF, Rb), 0.0, 1.0)) * ao * mix(0.02, 1.0, dayB) * uWk2.y;"],["c += alb * vec3(1.0, 0.62, 0.34) * smoothstep(0.0, 0.06, gz0) * (1.0 - smoothstep(0.06, 0.24, gz0)) * smoothstep(0.1, 0.6, vis) * 0.2 * key;","/* worldkit: тёплой каймы нет */"],["c += vec3(0.82, 0.92, 1.0) * ice * sp * smoothstep(0.0, 0.12, l) * key * 1.1;","c += vec3(0.82, 0.92, 1.0) * ice * sp * smoothstep(0.0, 0.12, l) * 0.62 * 0.35 * step(0.986, h(cell + 1.9));"],["c += vec3(0.82, 0.92, 1.0) * ice * lampS * step(0.96, h(cell + 3.7)) * 5.0 * (1.0 - smoothstep(120.0, 260.0, dist));","c += vec3(0.82, 0.92, 1.0) * ice * lampS * step(0.986, h(cell + 3.7)) * 1.5 * (1.0 - smoothstep(120.0, 260.0, dist));"],["c += vec3(0.090, 0.082, 0.072) * rim * 0.85;","/* worldkit: каймы пыли нет */"],["c += vec3(0.090, 0.082, 0.072) * dustA * graze * graze * 0.3 * smoothstep(0.0, 0.2, l);","/* worldkit: дымки нет */"],["c += vec3(0.46, 0.38, 0.27) * pow(graze, 3.5) * sunward + vec3(0.026, 0.024, 0.022) * sunward * (1.0 - smoothstep(0.0, 0.3, l));","/* worldkit: пыли против Солнца нет */"],["c = mix(c, c * 0.84 + vec3(0.010, 0.010, 0.012), 0.6 * smoothstep(180.0, 700.0, dist));","/* worldkit: дымки дали нет */"],["      bump -= q1.xyz * 0.55 + q2.xyz * 0.4;","      bump -= (q1.xyz * 0.55 + q2.xyz * 0.4) * 0.6;"],["c += alb * vec3(0.070, 0.075, 0.090) * (0.35 + 0.65 * max(dot(nn, Vs), 0.0)) * sw;","c += alb * vec3(0.070, 0.075, 0.090) * (0.35 + 0.65 * max(dot(nn, Vs), 0.0)) * sw * uWk2.x;"]],Nt=`
#ifdef WK_DETAIL
uniform sampler2D uDet0; uniform sampler2D uDet1; uniform sampler2D uDet2; uniform vec3 uDetTile; uniform vec3 uDetK; uniform vec3 uDetFar;
#ifdef BODY_PROJ
uniform vec3 uProjAx;
#endif
// ЦЕНА (замер Рена 28.11, Apple M1: кадр упирается в закраску точки грунта). Было: три масштаба всегда, три проекции, по две
// выборки. Стало: ОДНА проекция на точку - ось, к которой ближе нормаль (на крутой грани своя ось,
// плейтест 28.11 «щебень растянут на глыбах»), и масштабы гаснут каждый на своей дальности (вблизи три выборки,
// вдали одна). Вторая, повёрнутая выборка - только в полосе смешения шума.
vec4 wkTap(sampler2D t, vec2 uv, float m) {
  if (m < 0.02) return texture2D(t, uv);
  vec2 r = vec2(uv.x * 0.5 - uv.y * 0.866, uv.x * 0.866 + uv.y * 0.5) + vec2(0.371, 0.719);
  if (m > 0.98) return texture2D(t, r);
  return mix(texture2D(t, uv), texture2D(t, r), m);
}
// ax - ОДНА ось проекции точки (0 x, 1 y, 2 z): раскладка та же, что у прежних трёх проекций, но выборка одна
void wkScale(sampler2D t, vec3 p, float ax, float m, float k, inout vec3 dn, inout float h, inout float a) {
  vec2 uv = ax < 0.5 ? p.zy : ax < 1.5 ? p.xz : p.xy;
  vec4 x = wkTap(t, uv, m);
  vec2 nt = x.xy * 2.0 - 1.0;
  dn += (ax < 0.5 ? vec3(0.0, nt.y, nt.x) : ax < 1.5 ? vec3(nt.x, 0.0, nt.y) : vec3(nt.x, nt.y, 0.0)) * k;
  h = mix(h, x.z, min(1.0, k));
  // тон растянут: светлые зёрна щебня проступают вкраплениями (у Рюгу их много), средний тон остаётся около 1
  a *= mix(1.0, max(pow(x.w * 2.0, 1.6) * 0.92, 0.3), min(1.0, k));      // пора не уходит в чистый чёрный
}
void wkDetail(vec3 pm, vec3 Nn, float dist, inout vec3 alb, inout float ao, out vec3 dn) {
  // ОСЬ ПРОЕКЦИИ - одна на точку: та, к которой нормаль ближе всего (растяжение не больше 1,7 раза на любой грани). В полосе,
  // где две оси почти равны, ось выбирается хэшем клетки 12 см в мире по весам: шов рассыпан, а не прямой, и не дрожит
  // при движении камеры. Касательная плоскость точки (T, B из нормали) пробовалась 28.11: координата dot(p, T) при |p| в
  // сотни метров плывёт с малейшим поворотом нормали, текстура тянулась соломой
  vec3 tw = pow(abs(Nn), vec3(4.0)); tw /= (tw.x + tw.y + tw.z);
  vec3 hc = floor(pm * 8.0); float hr = fract(sin(dot(hc, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  float ax = hr < tw.x ? 0.0 : hr < tw.x + tw.y ? 1.0 : 2.0;
  dn = vec3(0.0); float h = 0.5, a = 1.0;
  // валун (vI.x = 1): цельный камень, щебень и мелочь на нём не рисуются - только крупный масштаб скального выхода
  float boulder = step(0.5, vI.x);
  // масштабы складываются, каждый гаснет на своей дальности: щебень до uDetFar.x, камни до uDetFar.y, выходы до uDetFar.z.
  // Вблизи три выборки, на середине две, вдали одна (было девять: три проекции на масштаб). Разбиение единицы - «вблизи
  // только мелкий» - пробовалось 28.11: без выходов вблизи грунт стал гладким с рябью щебня, фактура глыб пропала
  float k0 = uDetK.x * (1.0 - smoothstep(uDetFar.x * 0.65, uDetFar.x, dist)) * (1.0 - boulder);
  float k1 = uDetK.y * (1.0 - smoothstep(uDetFar.y * 0.65, uDetFar.y, dist)) * (1.0 - boulder);
  // вблизи крупный масштаб приглушён: поры скального выхода у ног читались рваными чёрными кляксами (плейтест 28.11);
  // в полную силу он входит к середине дальности камней, где мелочь уже гаснет
  float k2 = uDetK.z * (1.0 - smoothstep(uDetFar.z * 0.65, uDetFar.z, dist)) * (boulder > 0.5 ? 1.0 : mix(0.4, 1.0, smoothstep(uDetFar.x, uDetFar.y * 0.5, dist)));      // у валуна крупный масштаб - вся его деталь
  #ifdef BODY_ROAD
  // полотно трассы тела астероида: на утоптанной пыли нет ни камней, ни выходов; щебень втрое слабее (vR - world/fx.js)
  { float rd = 1.0 - smoothstep(vR.y - 0.2, vR.y + 0.6, abs(vR.x)); k0 *= 1.0 - 0.7 * rd; k1 *= 1.0 - rd; k2 *= 1.0 - rd; }
  #endif
  #ifndef BODY_PROJ
  #if WK_DETAIL >= 3
  if (k2 > 0.01) wkScale(uDet2, pm / uDetTile.z, ax, smoothstep(0.3, 0.7, n(pm / (uDetTile.z * 1.7))), k2, dn, h, a);
  #endif
  #if WK_DETAIL >= 2
  if (k1 > 0.01) wkScale(uDet1, pm / uDetTile.y, ax, smoothstep(0.3, 0.7, n(pm / (uDetTile.y * 1.7) + 3.1)), k1, dn, h, a);
  #endif
  if (k0 > 0.01) wkScale(uDet0, pm / uDetTile.x, ax, smoothstep(0.3, 0.7, n(pm / (uDetTile.x * 1.7) + 7.3)), k0, dn, h, a);
  #else
  // БОЛЬШАЯ ДОЛЯ ТЕЛА (04.12, кадр Рена «рисунок на стене растянут полосами»): проекция по ближайшей оси тянет рисунок до
  // 1,7 раза, на ровной стене доли ось одна на сотни метров, и с ракурса снизу это полосы. Здесь - азимутальная проекция
  // от оси доли uProjAx (угол от оси x радиус, растяжение на шапке 30° - до 5 %); нормаль детали - в касательных
  // направлениях проекции. Признак ставит только материал большой доли (world/body_view.js)
  { vec3 Ra = normalize(pm), E1 = normalize(cross(uProjAx, abs(uProjAx.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), E2 = cross(uProjAx, E1);
    float th = acos(clamp(dot(Ra, uProjAx), -1.0, 1.0)); vec3 tq = Ra - uProjAx * dot(Ra, uProjAx); tq /= max(length(tq), 1e-5);
    vec3 pq = vec3(dot(tq, E1), 0.0, dot(tq, E2)) * th * length(pm), d2 = vec3(0.0);
    vec3 T1 = normalize(E1 - Ra * dot(E1, Ra)), T2 = normalize(E2 - Ra * dot(E2, Ra));
    #if WK_DETAIL >= 3
    if (k2 > 0.01) wkScale(uDet2, pq / uDetTile.z, 1.0, smoothstep(0.3, 0.7, n(pq / (uDetTile.z * 1.7))), k2, d2, h, a);
    #endif
    #if WK_DETAIL >= 2
    if (k1 > 0.01) wkScale(uDet1, pq / uDetTile.y, 1.0, smoothstep(0.3, 0.7, n(pq / (uDetTile.y * 1.7) + 3.1)), k1, d2, h, a);
    #endif
    if (k0 > 0.01) wkScale(uDet0, pq / uDetTile.x, 1.0, smoothstep(0.3, 0.7, n(pq / (uDetTile.x * 1.7) + 7.3)), k0, d2, h, a);
    dn += T1 * d2.x + T2 * d2.z; }
  #endif
  dn -= Nn * dot(dn, Nn);
  #ifdef WK_DETSUN
  // ТЕЛО АСТЕРОИДА (шаг А, 04.12): деталь настроена на Солнце 50° у станции и глаза в 10+ м над грунтом. На трассе Солнце
  // низко (12° в 100 м от буровой), нормали камней массово отворачивались от него, щели темнели до 0,4 - тон становился
  // бинарным: чёрно-белая крошка у камеры и чёрные квадраты выходов вдали (кадры Рена 03.12). Нормаль детали и тень
  // щелей гаснут, когда Солнце над гранью ниже ~20°. Признак ставит только материал тела: программы игры прежние
  float sunF = smoothstep(0.03, 0.35, dot(Nn, uSun));
  dn *= sunF;
  #endif
  alb *= a;
  // щели между камнями тёмные и под Солнцем: тень мелочи, которой нет в сетке (у Рюгу трещины между глыбами чёрные)
  // на отвесе щели не копятся пятнами: тень щелей слабеет с крутизной (чёрные крапины на гранях глыб, 26.11)
  float flat_ = smoothstep(0.35, 0.8, abs(dot(Nn, normalize(vP))));
  #ifdef WK_DETSUN
  alb *= mix(1.0, 0.4 + 0.6 * smoothstep(0.05, 0.5, h), 0.55 * flat_ * sunF);
  #else
  alb *= mix(1.0, 0.4 + 0.6 * smoothstep(0.05, 0.5, h), 0.55 * flat_);
  #endif
}
#endif
`;function Rt(a){let e=a;for(const[o,d]of zt){const r=e.split(o).length-1;if(r!==1)throw new Error(`якорь породы найден ${r} раз: ${o.slice(0,70)}`);e=e.replace(o,d)}const t=e.indexOf("  void main() {");if(t<0)throw new Error("якорь породы: нет void main");const i=e.slice(0,t)+Nt+e.slice(t),n=i.split(`
`).filter(o=>/#(ifdef|ifndef|if|endif|else|define)\b/.test(o)&&!/^\s*#/.test(o));if(n.length)throw new Error(`якорь породы: директива посреди строки: ${n[0].trim().slice(0,80)}`);return i}function Be(a){const e=a.regolith,t=a.fill,i=a.sun.irradiance/Math.PI;return{uWk:[e.albedo/Re.big,e.albedo/Re.sat,i,t.lamps],uWk2:[i*t.bounce/.1,i*t.ambient/.03,e.opposition.amp,e.opposition.widthDeg*Math.PI/180],uWk3:[e.oldRelief??1,e.oldTone??1,e.ice??1,e.shadowSoft??1]}}function It(a,e,t,i=[]){const n=new Set,o=Be(e),d=[];return a.traverse(r=>{const s=r.material;if(!(!r.isMesh||!s||!s.isShaderMaterial||!s.uniforms||!s.uniforms.uRigN||n.has(s))){if(n.add(s),s.fragmentShader=Rt(s.fragmentShader),s.uniforms.uWk={value:new t.Vector4(...o.uWk)},s.uniforms.uWk2={value:new t.Vector4(...o.uWk2)},s.uniforms.uWk3={value:new t.Vector4(...o.uWk3)},i.length){s.defines={...s.defines||{},WK_DETAIL:i.length};for(let l=0;l<3;l++)s.uniforms["uDet"+l]={value:(i[l]||i[0]).tex};const c=l=>new t.Vector3(...[0,1,2].map(y=>i[y]?i[y][l]:0));s.uniforms.uDetTile={value:c("tile")},s.uniforms.uDetK={value:c("k")},s.uniforms.uDetFar={value:c("far")}}e.regolith.model==="lommel-seeliger"&&(s.defines={...s.defines||{},WK_LS:1}),e.regolith.procedural===!1&&(s.defines={...s.defines||{},WK_LEAN:1}),s.needsUpdate=!0,d.push(s)}}),d}function Ie(a,e){const t=Be(e);for(const i of a)i.uniforms.uWk.value.set(...t.uWk),i.uniforms.uWk2.value.set(...t.uWk2),i.uniforms.uWk3.value.set(...t.uWk3)}function Ge(a){let e=a>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ft(a,e){const t=Ge(a),i=new ot(1,e),n=i.index?i.toNonIndexed():i,o=n.attributes.position.array,d=[.6+.5*t(),.45+.35*t(),.6+.4*t()],r=6+(t()*7|0),s=Array.from({length:r},()=>{const h=t()*2-1,E=t()*6.283,C=Math.sqrt(1-h*h);return[C*Math.cos(E),h,C*Math.sin(E),.35+.4*t()]}),c=(h,E,C)=>.06*(Math.sin(h*5.1+a)+Math.sin(E*6.3+a*.7)+Math.sin(C*4.7+a*1.3))/3;let l=0;for(let h=0;h<o.length;h+=3){let E=o[h],C=o[h+1],O=o[h+2];const H=Math.hypot(E,C,O);E/=H,C/=H,O/=H;const D=1+c(E,C,O);E*=D*d[0],C*=D*d[1],O*=D*d[2];for(const T of s){const N=E*T[0]+C*T[1]+O*T[2]-T[3]*.9;N>0&&(E-=T[0]*N,C-=T[1]*N,O-=T[2]*N)}o[h]=E,o[h+1]=C,o[h+2]=O,l=Math.max(l,Math.hypot(E,C,O))}for(let h=0;h<o.length;h++)o[h]/=l;n.deleteAttribute("uv"),n.deleteAttribute("normal"),n.computeVertexNormals(),n.setAttribute("aK",new Ue(new Float32Array(o.length/3*4),4)),n.computeBoundingSphere(),n.computeBoundingBox();const y=h=>`${Math.round(o[h]*4096)},${Math.round(o[h+1]*4096)},${Math.round(o[h+2]*4096)}`,m=[],w=new Map,F=new Uint16Array(o.length/3);for(let h=0;h<o.length;h+=3){const E=y(h);let C=w.get(E);C===void 0&&(C=m.length/3,w.set(E,C),m.push(o[h],o[h+1],o[h+2])),F[h/3]=C}return{geometry:n,pos:o,uniq:Float32Array.from(m),idx:F,tris:o.length/9}}function Ut(a,e){if(a()<e.fBig)return e.split*Math.pow(1-a(),1/e.slope);for(;;){const t=e.lambda*Math.pow(-Math.log(1-a()),1/e.k);if(t>=e.dMin&&t<e.split)return t}}function Ot(){const a=[];for(const e of[vt,se])for(let t=0;t<=2;t++)for(let i=0;i<=4;i++)a.push(We(e.x0+(e.x1-e.x0)*t/2,e.y+1.2,e.z0+(e.z1-e.z0)*i/4));return a}function Wt(a,e){const t=a.rocks,i=Ge(t.seed),n=de,o=n.center,d=Ot(),r=[],s=n.station,c=new I(s[1],-s[0],0).normalize(),l=new I(...s),y=new I().crossVectors(l,c),[m,w]=t.sink,[F,h]=a.regolith.rocks,E=a.regolith.albedo,C=D=>{let T=1e9;for(const N of d)T=Math.min(T,Math.hypot(D[0]-N[0],D[1]-N[1],D[2]-N[2]));return T},O=(D,T,N=null)=>{const W=He([o[0]+D.x*n.R*2,o[1]+D.y*n.R*2,o[2]+D.z*n.R*2]),A=W.p,B=W.up,M=C(A);if(T<M*t.minRel)return!1;const S=T/2,k=m+(w-m)*i(),p=[A[0]-B[0]*S*k*2+B[0]*S,A[1]-B[1]*S*k*2+B[1]*S,A[2]-B[2]*S*k*2+B[2]*S];if(gt(p,S))return!1;const L=new le().setFromUnitVectors(new I(0,1,0),new I(...B)).multiply(new le().setFromAxisAngle(new I(0,1,0),i()*6.283)).multiply(new le().setFromEuler(new nt((i()-.5)*.9,0,(i()-.5)*.9))),f=F+(h-F)*Math.pow(i(),2.2),u=Math.sqrt(Math.max(0,(f/E-.7)/.75));return r.push({c:[p[0]-o[0],p[1]-o[1],p[2]-o[2]],s:S,q:[L.x,L.y,L.z,L.w],shape:i()*t.shapes|0,lod:M<t.lod[0]?0:M<t.lod[1]?1:2,tone:Math.min(1.2,u),dust:.3+.5*i(),ice:0,near:N}),!0};let H=0;for(;r.length<e&&H<e*6;){H++;const D=t.radius*Math.sqrt(i())/n.R,T=i()*6.283,N=Math.sin(D),W=l.clone().multiplyScalar(Math.cos(D)).addScaledVector(c,Math.cos(T)*N).addScaledVector(y,Math.sin(T)*N).normalize(),A=Ut(i,t);if(O(W,A)&&A>t.debrisFrom)for(let B=0,M=Math.min(12,A*t.debrisPerM|0);B<M&&r.length<e;B++){const S=A*(.45+.5*i())/n.R,k=i()*6.283,p=W.clone().addScaledVector(c,Math.cos(k)*S).addScaledVector(y,Math.sin(k)*S).normalize();O(p,Math.max(t.dMin,A*(.03+.12*i())),r.length-1)}}return r.filter(D=>!pt([D.c[0]+o[0],D.c[1]+o[1],D.c[2]+o[2]],D.s))}const Ht=[2,1,0];let ce=null;function Bt(a){return(!ce||ce.length!==a)&&(ce=Array.from({length:a},(e,t)=>Ht.map(i=>Ft(9101+t*37,i)))),ce}function Gt(a,e,t,i){const n=e.rocks,o=a.scale.x,d=Bt(n.shapes),r=Wt(e,t.rocks);for(const x of a.children)x.isInstancedMesh&&/^rocks\d/.test(x.name)&&(x.visible=!1);const s=a.children.find(x=>x.name==="asteroid"),c=s.material,l=new J,y=new le,m=new I,w=new I,F=[],h={rocks:r.length,tris:0,byLod:[0,0,0],culled:0,behind:0,impostors:0,relods:0},E=new Float32Array(r.length*16),C=new Float32Array(r.length*4);r.forEach((x,g)=>{l.compose(m.set(x.c[0]/o,x.c[1]/o,x.c[2]/o),y.set(...x.q),w.setScalar(x.s/o)),l.toArray(E,g*16),C.set([x.tone,x.s,x.dust,x.ice],g*4)});const O=d.map((x,g)=>{const P=r.filter(v=>v.shape===g).length;return[0,1,2].map(v=>{const _=x[v].geometry.clone(),R=new Fe(_,c,Math.max(1,P));return _.setAttribute("aI",new he(new Float32Array(Math.max(1,P)*4),4)),R.name=`wkRocks${g}_${v}`,R.frustumCulled=!1,R.count=0,R.userData.tris=x[v].tris,a.add(R),F.push(R),R})}),H=n.lodAng||[.02,.006,.0011],D=n.relodM??2,T=new I(1e9,0,0),N=new I,W=new J,A=new I,B=new I,M=new Ze;let S=null,k=null,p=null;function L(x){if(a.updateMatrixWorld(),W.copy(a.matrixWorld).invert(),x.getWorldPosition(N).applyMatrix4(W).multiplyScalar(o),x.getWorldDirection(A).applyMatrix3(M.setFromMatrix4(W)).normalize(),N.distanceToSquared(T)<D*D&&A.dot(B)>Math.cos(15*Math.PI/180))return!1;T.copy(N),B.copy(A),h.relods++;const g=Math.atan(Math.tan((x.fov||70)*Math.PI/360)*Math.hypot(1,x.aspect||1.78)),P=Math.cos(Math.min(Math.PI,g+25*Math.PI/180));for(const v of O)for(const _ of v)_.count=0;S&&(S.count=0),h.impostors=0,h.byLod=[0,0,0],h.culled=0,h.behind=0,h.tris=0;for(let v=0;v<r.length;v++){if(r[v].off)continue;const _=r[v],R=_.c[0]-N.x,G=_.c[1]-N.y,V=_.c[2]-N.z,q=Math.max(.1,Math.hypot(R,G,V)),K=_.s/q;if(K<H[2]){h.culled++;continue}if((R*A.x+G*A.y+V*A.z)/q<P&&q>_.s*3){h.behind++;continue}if(S&&K<n.impostorAng){const te=S.count++;S.geometry.attributes.aC.array.set(k.subarray(v*4,v*4+4),te*4),S.geometry.attributes.aP.array.set(p.subarray(v*4,v*4+4),te*4),h.impostors++,h.tris+=2;continue}const j=K>=H[0]?0:K>=H[1]?1:2,$=O[_.shape][j],Z=$.count++;$.instanceMatrix.array.set(E.subarray(v*16,v*16+16),Z*16),$.geometry.attributes.aI.array.set(C.subarray(v*4,v*4+4),Z*4),h.byLod[j]++,h.tris+=$.userData.tris}for(const v of O)for(const _ of v)_.instanceMatrix.needsUpdate=!0,_.geometry.attributes.aI.needsUpdate=!0,_.visible=_.count>0&&!_.userData.off;return S&&(S.geometry.attributes.aC.needsUpdate=!0,S.geometry.attributes.aP.needsUpdate=!0,S.visible=S.count>0&&!S.userData.off),!0}const f=performance.now();let u=a.userData.terrain;if(!u){const x=s.geometry,g=x.attributes.position.array,P=new Float32Array(g.length);for(let v=0;v<g.length;v++)P[v]=g[v]*o;u={pos:P,index:x.index.array}}const b=i(u,r,d.map(x=>x[1]),t.shadowBake||2048),z=new et(b.data,b.size,b.size,tt,Le);if(z.minFilter=z.magFilter=De,z.generateMipmaps=!1,z.needsUpdate=!0,c.uniforms.uShadow.value=z,c.uniforms.uShM.value.copy(b.m).multiply(new J().makeScale(o,o,o)),c.uniforms.uShP.value.set(b.size,b.range,b.texel,1),h.bakeMs=Math.round(performance.now()-f),n.impostorAng>0){k=new Float32Array(r.length*4),p=new Float32Array(r.length*4);const x=e.regolith.albedo;r.forEach((_,R)=>{const G=Math.hypot(..._.c),V=_.c.map(K=>K/G),q=_.c.map((K,j)=>K+V[j]*_.s*.6);k.set([_.c[0]/o,_.c[1]/o,_.c[2]/o,_.s/o],R*4),p.set([x*(.7+.75*_.tone*_.tone),b.lit(q[0],q[1],q[2],V[0],V[1],V[2]),R*.618034%1,_.dust],R*4)});const g=new at;g.index=new it(new Uint16Array([0,1,2,0,2,3]),1),g.setAttribute("position",new Ue([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setAttribute("aC",new he(new Float32Array(r.length*4),4)),g.setAttribute("aP",new he(new Float32Array(r.length*4),4));const P=c.uniforms,v=new Oe(g,new be({uniforms:{uSun:P.uSun,uWk:P.uWk,uWk2:P.uWk2},vertexShader:`attribute vec4 aC; attribute vec4 aP; varying vec2 vUv; varying vec4 vP; varying vec3 vVw;
        void main() {
          float rad = aC.w * length(modelMatrix[0].xyz);
          vec4 cv = viewMatrix * modelMatrix * vec4(aC.xyz, 1.0);
          vUv = position.xy; vP = aP; vVw = normalize(-cv.xyz);
          cv.xyz += vec3(position.xy * rad * 1.1, rad * 0.5);      // чуть к камере: квадрат не тонет в грунте глубже камня
          gl_Position = projectionMatrix * cv; }`,fragmentShader:`uniform vec3 uSun; uniform vec4 uWk; uniform vec4 uWk2; varying vec2 vUv; varying vec4 vP; varying vec3 vVw;
        void main() {
          float r = length(vUv), an = atan(vUv.y, vUv.x), sd = vP.z * 6.2831853;
          float edge = 0.82 + 0.10 * sin(an * 3.0 + sd) + 0.06 * sin(an * 5.0 + sd * 2.3) + 0.04 * sin(an * 7.0 + sd * 3.7);
          if (r > edge) discard;
          vec2 q = vUv / edge; vec3 nv = normalize(vec3(q, sqrt(max(0.0, 1.0 - dot(q, q))) + 0.15));
          nv = normalize(mix(nv, normalize(floor(nv * 1.6 + 0.5) + nv * 0.35), 0.6));      // огранка, как у купола щебня
          vec3 nw = normalize(transpose(mat3(viewMatrix)) * nv);
          vec3 vw = transpose(mat3(viewMatrix)) * vVw;
          float l = max(0.0, dot(nw, uSun)), ce = max(dot(nw, vw), 0.0), ph = acos(clamp(dot(uSun, vw), -1.0, 1.0));
          l = 2.0 * l / (l + ce + 1e-3) * (1.0 + uWk2.z * exp(-ph / max(uWk2.w, 1e-3)));
          float ao = 0.55 + 0.45 * smoothstep(-0.6, 0.3, q.y);
          vec3 c = vec3(vP.x) * (l * vP.y * uWk.z + 0.098 * uWk2.x * (1.0 - smoothstep(0.0, 0.3, l * vP.y)) * 0.5) * ao;
          gl_FragColor = vec4(c, 1.0); }`}));v.name="wkRocksImp",v.frustumCulled=!1,v.count=0,v.visible=!1,v.renderOrder=-10,Object.defineProperty(v,"count",{get(){return g.instanceCount},set(_){g.instanceCount=_}}),a.add(v),F.push(v),S=v}return{rocks:r,meshes:F,stat:h,relod:L,hide:x=>{let g=0;const P=a.position;for(const v of r)x([P.x+v.c[0],P.y+v.c[1],P.z+v.c[2]])&&(v.off=!0,g++);return T.set(1e9,0,0),g},dirty:()=>T.set(1e9,0,0)}}const Vt="t0 = n3(x * 9.0, y * 9.0, z * 9.0) * 0.5 + n3(x * 31.0, y * 31.0, z * 31.0) * 0.3 + n3(x * 90.0, y * 90.0, z * 90.0) * 0.2;";function Kt(a=ae.axial){const e=Ce.axis.map(i=>i.toFixed(5)),t=(de.unit/Ce.step).toFixed(4);return`grain = n3(x * 260.0, y * 260.0, z * 260.0);
      fineT = nearG > 0.01 ? n3(x * 640.0, y * 640.0, z * 640.0) * 0.55 + n3(x * 1700.0, y * 1700.0, z * 1700.0) * 0.45 : 0.5;
      t = t0 * mix(0.3, 0.16, nearG) + mix(0.4, 0.2, nearG) * n3(x * 55.0, y * 55.0, z * 55.0) + 0.3 * mix(0.5, grain, near) + 0.34 * nearG * fineT;`+(a?`
      sc = (x * (${e[0]}) + y * (${e[1]}) + z * (${e[2]})) * ${t}; lay = floor(sc);
      t *= 1.0 + (h1(lay, 4.3, 2.9) - 0.5) * 0.84 + (n3(sc * 7.0, (x * 0.61 - y * 0.52 + z * 0.60) * 9.0, (y * 0.75 - x * 0.30 + z * 0.59) * 9.0) - 0.5) * 0.5 + (n3(sc * 2.3 + 7.0, (x * 0.61 - y * 0.52 + z * 0.60) * 2.5, (y * 0.75 - x * 0.30 + z * 0.59) * 2.5) - 0.5) * 0.45;`:"")}const ne=a=>`vec3(${a.map(e=>e.toFixed(3)).join(", ")})`;`${ee.soft.toFixed(3)}${ee.normal.toFixed(3)}${ee.bias.toFixed(3)}${ee.slope.toFixed(3)}${Vt}${Kt()}${ne(ae.rock[0])}${ne(ae.rock[1])}${ne(ae.dust[0])}${ne(ae.dust[1])}${ne(ae.pond)}${ne(ae.dust[1])}`;const qt=de,jt={shadow:2048};[[0,1.2,21.6],[0,1.2,14.5],[0,1.2,7.6],[24.5,se.y+1.2,-30.6],[24.5,se.y+1.2,-17.4],[17,se.y+1.2,-24],[9.6,se.y+1.2,-24]].map(a=>We(...a));(()=>{const a=He(xt.at);return[a.p[0]+a.up[0]*12,a.p[1]+a.up[1]*12,a.p[2]+a.up[2]*12]})();function $t(a,e,t,i=jt.shadow){const n=yt,o=qt.pole,d=new I().crossVectors(new I(...n),new I(...o)).normalize(),r=new I().crossVectors(new I(...n),d),s=a.pos,c=s.length/3;let l=1e9,y=-1e9,m=1e9,w=-1e9,F=1e9,h=-1e9;for(let M=0;M<c;M++){const S=s[M*3],k=s[M*3+1],p=s[M*3+2],L=S*d.x+k*d.y+p*d.z,f=S*r.x+k*r.y+p*r.z,u=S*n[0]+k*n[1]+p*n[2];L<l&&(l=L),L>y&&(y=L),f<m&&(m=f),f>w&&(w=f),u<F&&(F=u),u>h&&(h=u)}l-=4,y+=4,m-=4,w+=4,F-=4,h+=40;const E=i/(y-l),C=i/(w-m),O=new Float32Array(i*i).fill(-1e9),H=(M,S,k,p,L,f,u,b,z)=>{const U=(p-M)*(b-S)-(u-M)*(L-S);if(U<=1e-9)return;const x=Math.max(0,Math.floor(Math.min(M,p,u))),g=Math.min(i-1,Math.ceil(Math.max(M,p,u))),P=Math.max(0,Math.floor(Math.min(S,L,b))),v=Math.min(i-1,Math.ceil(Math.max(S,L,b))),_=1/U;for(let R=P;R<=v;R++){const G=R+.5;for(let V=x;V<=g;V++){const q=V+.5,K=((p-q)*(b-G)-(u-q)*(L-G))*_,j=((u-q)*(S-G)-(M-q)*(b-G))*_,$=1-K-j;if(K<-.02||j<-.02||$<-.02)continue;const Z=K*k+j*f+$*z,te=R*i+V;Z>O[te]&&(O[te]=Z)}}};{const M=new Float32Array(c),S=new Float32Array(c),k=new Float32Array(c),p=a.index;for(let L=0;L<c;L++){const f=s[L*3],u=s[L*3+1],b=s[L*3+2];M[L]=(f*d.x+u*d.y+b*d.z-l)*E,S[L]=(f*r.x+u*r.y+b*r.z-m)*C,k[L]=f*n[0]+u*n[1]+b*n[2]}for(let L=0;L<p.length;L+=3){const f=p[L],u=p[L+1],b=p[L+2];H(M[f],S[f],k[f],M[u],S[u],k[u],M[b],S[b],k[b])}}{const M=new J,S=new le,k=1/Math.min(E,C),p=new Float32Array(3*1024);for(const L of e){if(L.s<k*1.2)continue;M.makeRotationFromQuaternion(S.set(L.q[0],L.q[1],L.q[2],L.q[3]));const f=M.elements,u=t[L.shape],b=u.uniq,z=u.idx,U=L.s,x=L.c;for(let g=0,P=0;g<b.length;g+=3,P+=3){const v=(f[0]*b[g]+f[4]*b[g+1]+f[8]*b[g+2])*U+x[0],_=(f[1]*b[g]+f[5]*b[g+1]+f[9]*b[g+2])*U+x[1],R=(f[2]*b[g]+f[6]*b[g+1]+f[10]*b[g+2])*U+x[2];p[P]=(v*d.x+_*d.y+R*d.z-l)*E,p[P+1]=(v*r.x+_*r.y+R*r.z-m)*C,p[P+2]=v*n[0]+_*n[1]+R*n[2]}for(let g=0;g<z.length;g+=3){const P=z[g]*3,v=z[g+1]*3,_=z[g+2]*3;H(p[P],p[P+1],p[P+2],p[v],p[v+1],p[v+2],p[_],p[_+1],p[_+2])}}}const D=new Uint8Array(i*i*2),T=h-F;for(let M=0;M<i*i;M++){const S=O[M]<-1e8?0:Math.max(0,Math.min(65535,Math.round((O[M]-F)/T*65535)));D[M*2]=S>>8,D[M*2+1]=S&255}const N=new J().set(d.x/(y-l),d.y/(y-l),d.z/(y-l),-l/(y-l),r.x/(w-m),r.y/(w-m),r.z/(w-m),-m/(w-m),n[0]/T,n[1]/T,n[2]/T,-F/T,0,0,0,1),W=Math.max(1/E,1/C),A=N.elements;return{data:D,size:i,m:N,range:T,texel:W,lit:(M,S,k,p,L,f)=>{const u=Math.max(.05,p*n[0]+L*n[1]+f*n[2]),b=W*ee.normal,z=M+p*b,U=S+L*b,x=k+f*b,g=(A[0]*z+A[4]*U+A[8]*x+A[12])*i-.5,P=(A[1]*z+A[5]*U+A[9]*x+A[13])*i-.5,v=(A[2]*z+A[6]*U+A[10]*x+A[14])*T,_=ee.bias+W*ee.slope*Math.min(4,Math.sqrt(1-u*u)/u),R=Math.floor(g),G=Math.floor(P),V=g-R,q=P-G,K=(j,$)=>{if(j<0||$<0||j>=i||$>=i)return 1;const Z=($*i+j)*2,te=(D[Z]*256+D[Z+1])/65535*T;return Math.max(0,Math.min(1,(v+_-te)/ee.soft+1))};return(K(R,G)*(1-V)+K(R+1,G)*V)*(1-q)+(K(R,G+1)*(1-V)+K(R+1,G+1)*V)*q}}}const Xt=[{id:"detail_gravel",kind:"detail",title:"Щебень 5-10 см (Poly Haven gray_rocks)",source:"https://polyhaven.com/a/gray_rocks",license:"CC0-1.0",credit:"Poly Haven (polyhaven.com), CC0",from:"gray_rocks 2k: nor_gl, disp, diff",tile:1.8,files:[{path:"detail/detail_gravel.ktx2",bytes:1380537,sha256:"acfd4252851d567f3c74b36eadf2fd6e89bc761add5049515ff5149a5e214eb3"},{path:"detail/detail_gravel.webp",bytes:2807098,sha256:"dcfdfc548daf86ac4008e1bf40ed5b840e08dfc44f3951f081c99c715bf88986"}]},{id:"detail_ground",kind:"detail",title:"Камни в мелочи 20-60 см (Poly Haven rocks_ground_05)",source:"https://polyhaven.com/a/rocks_ground_05",license:"CC0-1.0",credit:"Poly Haven (polyhaven.com), CC0",from:"rocks_ground_05 2k: nor_gl, disp, diff",tile:6,files:[{path:"detail/detail_ground.ktx2",bytes:1370671,sha256:"6bf2ee46cfaf8567773c922c520279fbc7d5151283ff30edbd35fdb7a6f09dd5"},{path:"detail/detail_ground.webp",bytes:2786596,sha256:"c7ed4bf33c3a663a52ddf18c830020fd46fa97aa772321f9aab7e73814777231"}]},{id:"detail_outcrop",kind:"detail",title:"Скальные выходы 2-6 м (Poly Haven aerial_rocks_02)",source:"https://polyhaven.com/a/aerial_rocks_02",license:"CC0-1.0",credit:"Poly Haven (polyhaven.com), CC0",from:"aerial_rocks_02 2k: nor_gl, disp, diff",tile:60,files:[{path:"detail/detail_outcrop.ktx2",bytes:1371716,sha256:"a11ad765125f2d991aeb6f707301c8b93bb09902135a1c273ca9d53e6b83293e"},{path:"detail/detail_outcrop.webp",bytes:2552432,sha256:"561b1342b4cc8797021c07e39a3a011438de14383f9f788abe64fbdd7b0367cc"}]},{id:"milkyway",kind:"cube",title:"Млечный Путь без ярких звёзд (кубкарта, галактические координаты)",source:"https://svs.gsfc.nasa.gov/4851",license:"NASA-media",credit:"NASA/Goddard Space Flight Center Scientific Visualization Studio. Gaia DR2: ESA/Gaia/DPAC",from:"milkyway_2020_8k_gal.exr",scale:.25,files:[{path:"sky/milkyway_1024_nx.ktx2",bytes:221820,sha256:"b47b51dcad6e6f5a5d322e763eaca20a45dec86544d5fb8ab92bd4655d03b6b5"},{path:"sky/milkyway_1024_nx.webp",bytes:326220,sha256:"558e4d07445110114aa1ade15910f0445e914393a1564071ba6e56ee4ab15d02"},{path:"sky/milkyway_1024_ny.ktx2",bytes:222068,sha256:"a73b29172a5c1b2c124acaff7c937c96a809f5a40c36fcba66ca2e2c2ad5723e"},{path:"sky/milkyway_1024_ny.webp",bytes:314952,sha256:"23684ebe01487da5f5c1638d63b17118ab043e0375960f11db4e2dfed8f7ab15"},{path:"sky/milkyway_1024_nz.ktx2",bytes:211482,sha256:"55818834fa4908db6c6bb91ac873d6dbfa2581d78796b6d7223a08633e9d5b39"},{path:"sky/milkyway_1024_nz.webp",bytes:333498,sha256:"2dadb8e5d8a8f5f490e456b26bf00cd0da83eee6a12afc00451561ca0dfab0f6"},{path:"sky/milkyway_1024_px.ktx2",bytes:228668,sha256:"5731e11e260d5139f4004564836f21b143afcf9ba1db6d4441a2a6cec234befd"},{path:"sky/milkyway_1024_px.webp",bytes:314060,sha256:"9893e0502d9140e909f78bc89dbb75d6ed6899d7c75e5897c98ff12144d75262"},{path:"sky/milkyway_1024_py.ktx2",bytes:221877,sha256:"a469f1b48ebeb7e7b5a4f7a1a6d777005bb55953abfefdbb94374b115dee2498"},{path:"sky/milkyway_1024_py.webp",bytes:320460,sha256:"c275634547cd02bce676bbedd063ba870b492cb87866f5231a0d0b0712bf648a"},{path:"sky/milkyway_1024_pz.ktx2",bytes:211995,sha256:"04791d24eecf2d9aee43a0fe3ee316ee14f04f672e762c1d99883a2533a9db5d"},{path:"sky/milkyway_1024_pz.webp",bytes:323392,sha256:"b3826d61f1cf6258146bd65ae210946524b7aa528e8e89e55436d83b87ff6994"},{path:"sky/milkyway_2048_nx.ktx2",bytes:824721,sha256:"7a741737019548a05941672f8969a0e74a9676de9b206f545831104b8d52c58a"},{path:"sky/milkyway_2048_nx.webp",bytes:1344772,sha256:"0075cf5fb08161663bcbe79bdb2dbb239a8422bab6aedf7e2decdf1860922227"},{path:"sky/milkyway_2048_ny.ktx2",bytes:820921,sha256:"ae874c925e67f56a79e23b5d995b72e474847657f2279783881aa636b87d6bdb"},{path:"sky/milkyway_2048_ny.webp",bytes:1315594,sha256:"c52bb60fc6de365789a4074291e6003cf2bf3b6d8809788677c3e58312568ede"},{path:"sky/milkyway_2048_nz.ktx2",bytes:796149,sha256:"b21e9e8002fa3b6980ee1e9eebb4de6d3e0c1d4d74655d568ffb277abc567f85"},{path:"sky/milkyway_2048_nz.webp",bytes:1296712,sha256:"8917b4bc4f0f045e481a5d7e504b56092fb1a3630050b87577ba1ead37c5f2c4"},{path:"sky/milkyway_2048_px.ktx2",bytes:838625,sha256:"1f833f97e3d7294563c7fe4b94adeb34e15406cfa32d60b24a471060812102df"},{path:"sky/milkyway_2048_px.webp",bytes:1282752,sha256:"b9843b0723e11bc1aa7ffcbacc12ef1ebdc02cecc46eacb567bf714a61aaa574"},{path:"sky/milkyway_2048_py.ktx2",bytes:821706,sha256:"24765d337fb69c6d3e8fde3d9047a58a69b98653c2c6a31aa5c7bc12adf86720"},{path:"sky/milkyway_2048_py.webp",bytes:1335128,sha256:"a70ce28782b27ed1d90600804319fd56a2a6e4734c0e02aa0160993af3c3958c"},{path:"sky/milkyway_2048_pz.ktx2",bytes:796658,sha256:"c2c9f3d3bbc67e243414b3570e23dd2d8afed737c7d1778b11ac748e8f22261a"},{path:"sky/milkyway_2048_pz.webp",bytes:1255748,sha256:"c2de15bd75abf0e48e4ebe6b44020235c0c584a697e4c45243e89ecfd499320a"}]},{id:"stars_hyg",kind:"stars",title:"Звёзды каталога HYG v4.1 до 7 величины (величина и B−V каталога)",source:"https://github.com/astronexus/HYG-Database",license:"CC-BY-SA-4.0",licenseFile:"data/LICENSE-HYG.txt",approved:"Рен, 26.11.2026: HYG разрешён отдельным файлом со своей лицензией",credit:"HYG Database v4.1, David Nash (astronexus.com), CC BY-SA 4.0",from:"hygdata_v41.csv",files:[{path:"data/stars_hyg.bin",bytes:124792,sha256:"1ab289ed32c7f0894e19b1041b641e99f45d2c0e4f977d073ce85d63c5481e82"},{path:"data/LICENSE-HYG.txt",bytes:775,sha256:"08b192c538776cdc9524b2a19b9b7102940bfccf35ee3aef834bcba220446810"}]}],Ve={assets:Xt};let oe=null;function Yt(a){oe=a}const Qt=a=>oe?oe.urlOf(a):null,ie={bytes:0,files:0,textureBytes:0,list:[]},Pe=a=>Ve.assets.find(e=>e.id===a)||null;async function fe(a){const e=Qt(a);if(!e)throw new Error(`ассет ${a}: нет в сборке`);const t=await fetch(e);if(!t.ok)throw new Error(`ассет ${a}: ${t.status}`);const i=await t.arrayBuffer();return ie.bytes+=i.byteLength,ie.files++,ie.list.push([a,i.byteLength]),i}async function Ke(a){const e=await fe(a);return createImageBitmap(new Blob([e],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"none"})}function qe(a){return a.reduce((e,t)=>e+(t.data?t.data.byteLength:t.width*t.height*4),0)}const je=()=>oe&&oe.ext||"webp",$e=(a,e)=>{const t=a.files.find(i=>i.path.endsWith(e));return t?t.path:null};async function Jt(a,e,t){const i=Pe(e);if(!i)throw new Error(`нет ассета ${e} в манифесте`);const n=je(),o=["px","nx","py","ny","pz","nz"].map(l=>{const y=$e(i,`_${t}_${l}.${n}`);if(!y)throw new Error(`ассет ${e}: нет грани ${t} ${l} (${n})`);return y});if(n==="webp"){const l=await Promise.all(o.map(Ke)),y=new rt(l);return y.colorSpace=st,y.generateMipmaps=!0,y.minFilter=ke,y.magFilter=pe,y.flipY=!1,y.needsUpdate=!0,ie.textureBytes+=l.reduce((m,w)=>m+w.width*w.height*4*4/3,0),y}const d=oe.ktx(a),r=await Promise.all(o.map(async l=>{const y=await fe(l);return new Promise((m,w)=>d.parse(y,m,w))})),s=r[0],c=new lt(r.map(l=>({width:l.image.width,height:l.image.height,mipmaps:l.mipmaps,format:l.format,type:l.type})),s.format,s.type);return c.minFilter=s.mipmaps.length>1?ke:pe,c.magFilter=pe,c.generateMipmaps=!1,c.colorSpace=s.colorSpace,c.needsUpdate=!0,ie.textureBytes+=r.reduce((l,y)=>l+qe(y.mipmaps),0),c}async function Zt(a,e){const t=Pe(e);if(!t)throw new Error(`нет ассета ${e} в манифесте`);const i=je(),n=$e(t,"."+i);if(!n)throw new Error(`ассет ${e}: нет файла .${i}`);let o;if(i==="webp"){const d=await Ke(n);o=new ct(d),o.flipY=!1,o.generateMipmaps=!0,o.minFilter=ke,ie.textureBytes+=d.width*d.height*4*4/3}else{const d=oe.ktx(a),r=await fe(n);o=await new Promise((s,c)=>d.parse(r,s,c)),ie.textureBytes+=qe(o.mipmaps)}return o.wrapS=o.wrapT=dt,o.colorSpace=ut,o.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()),o.needsUpdate=!0,{tex:o,tile:t.tile}}async function ea(a){const e=Pe(a);if(!e)throw new Error(`нет ассета ${a} в манифесте`);return fe(e.files[0].path)}function ta(){const a=new Set;return Ve.assets.map(e=>e.credit).filter(e=>e&&!a.has(e)&&a.add(e))}const aa=["desktop","phone","miniapp"];function ia({q:a=null,env:e=typeof window<"u"?window:null}={}){const t=a&&a.get&&a.get("tier");if(aa.includes(t))return t;if(!e)return"desktop";const i=e.location?e.location.hash+e.location.search:"";if(/tgWebApp/.test(i)||e.Telegram&&e.Telegram.WebApp&&e.Telegram.WebApp.initData)return"miniapp";const n=typeof e.matchMedia=="function"&&e.matchMedia("(pointer: coarse)").matches,o=Math.min(e.innerWidth||1920,e.innerHeight||1080)<820;return n&&o?"phone":"desktop"}async function fa(a,{renderer:e,tier:t=null,q:i=null,src:n=null}={}){n&&Yt(n);const o=t||ia({q:i}),d=a.tiers[o],r={def:a,tierName:o,T:d,cube:null,stars:[],detail:[],errors:[],credits:ta(),kit:{makePostFor:oa,attachWorld:na}},s=(l,y,m)=>Promise.race([l,new Promise((w,F)=>setTimeout(()=>F(new Error(`${m}: нет ответа за ${y} с`)),y*1e3))]);try{r.cube=await s(Jt(e,a.sky.background,d.skyFace),60,"кубкарта")}catch(l){r.errors.push("фон: "+(l&&l.message||l))}try{r.stars=ht(await s(ea(a.sky.stars),30,"звёзды"))}catch(l){r.errors.push("звёзды: "+(l&&l.message||l))}const c=(a.regolith.detail||[]).slice(0,d.detail??0);try{r.detail=await s(Promise.all(c.map(async l=>({...await Zt(e,l.id),k:l.k,far:l.far}))),60,"деталь грунта")}catch(l){r.errors.push("деталь: "+(l&&l.message||l)),r.detail=[]}return r}function oa(a,e,t,i,n){const o=Pt(e,t,i,n);return o.ctl.fxaa=!!a.T.fxaa,o}function na(a,{renderer:e,scene:t,camera:i,sky:n,hemi:o,post:d,prepassScene:r=null,depthMat:s=null}){const{def:c,T:l}=a,y=wt(c.sun),m=Tt(t,i,{dir:y,irradiance:c.sun.irradiance,color:c.sun.color,cascades:l.cascades.count,size:l.cascades.size}),w=mt(n,c,{cube:a.cube,stars:a.stars,tier:l,toSun:m.toSun,eyeTex:d.uniforms.tEye}),F=It(t,c,ft,a.detail);let h=null;if(c.rocks&&l.rocks>0){let f=null;t.traverse(u=>{!f&&u.isGroup&&u.name==="asteroid"&&u.userData&&u.userData.lodOf&&(f=u)}),f&&(h=Gt(f,c,l,$t))}const E=new I(...de.toCenter).negate(),C=new _e,O=new _e,H=c.exposure,D=d.ctl;let T=0;if(r&&s&&l.prepass){let f=null;if(t.traverse(u=>{!f&&u.isGroup&&u.name==="asteroid"&&u.userData&&u.userData.lodOf&&(f=u)}),f){f.updateMatrixWorld(!0);for(const u of f.children){if(!u.isMesh||!u.visible)continue;const b=u.isInstancedMesh?new Fe(u.geometry,s,u.count):new Oe(u.geometry,s);if(u.isInstancedMesh){if(b.instanceMatrix=u.instanceMatrix,b.count=u.count,u.onBeforeRender){const z=u.onBeforeRender;b.onBeforeRender=(U,x,g)=>{z(U,x,g),b.count=u.count}}}else u.onBeforeRender&&(b.onBeforeRender=u.onBeforeRender);b.matrixAutoUpdate=!1,b.matrix.copy(u.matrixWorld),b.matrixWorld.copy(u.matrixWorld),b.frustumCulled=!1,b.userData.room="outside",r.add(b),T++}}}t.traverse(f=>{f.isInstancedMesh&&/^wkRocks/.test(f.name)&&(f.renderOrder=-10)});let N=!1,W=!1,A=0;const B=w.sat&&w.sat.material&&w.sat.material.uniforms&&w.sat.material.uniforms.uWk?w.sat.material:null,M={rocks:F.length,prepassTwins:T,out:!1,frames:0,scatter:h?h.stat:null},S=t.environmentIntensity;let k=null,p=null;const L=new Y;return{def:c,T:l,sun:m,sky:w,stat:M,post:d,rockMats:F,rocksW:h,tier:a.tierName,errors:a.errors,setExpCap(f){p=f},mutate(f){if(f==="oldalbedo")c.regolith.albedo=.131,Ie(F,c);else if(f==="softsun")c.fill.ambient=.15,c.fill.bounce=.3,Ie(F,c);else if(f==="darkeye")c.exposure.outside.key*=.5,c.exposure.outside.hi*=.5;else if(f==="nostars")w.starU.uGain.value=0;else if(f==="starpx"){const u=.42462845010615713;w.starU.uSigK.value=u/w.starU.uMinSig.value,w.starU.uMinSig.value=u}else if(f==="skyturn")w.setSpotLon((c.sky.spotLonDeg+90)%360);else{if(f==="noaa")return d.ctl.fxaa=!1,"msaa";if(f==="slow")d.ctl.slow=!0;else if(f==="novoid")w.noVoid();else if(f==="satread")W=!0;else if(f==="noimp")c.rocks.impostorAng=0,h&&h.dirty();else if(f==="jumpy")c.exposure.maxRate=1e3,c.exposure.adaptSec=.05,c.exposure.hotCut=1e9,d.ctl.sparse=!0;else return!1}return!0},live(f){N=!!f},pageCanvas:!1,canvasScale(f){if(this.pageCanvas)return f;A||(A=e.getPixelRatio()||f),d.ctl.scale=Math.max(.5,Math.min(1,f/A));const u=e.domElement;return e.getPixelRatio()===A&&u.clientWidth===window.innerWidth&&u.clientHeight===window.innerHeight?null:A},frame(f,u,b,z,U,x){const g=x&&!N;M.frames++,z!==k&&(z&&m.adopt(t),m.set(z),k=z,M.out=z,D.eyeReset=D.eyeReset||g),z?(C.setRGB(...c.sun.color).multiplyScalar(c.sun.irradiance*c.fill.bounce),O.setRGB(1,1,1).multiplyScalar(c.sun.irradiance*c.fill.ambient),o.color.copy(O),o.groundColor.copy(C),o.intensity=1,o.position.copy(E),t.environmentIntensity=.012,D.bloomFrom=c.bloom.outsideThreshold,d.uniforms.uTint.value.set(...c.grade.outsideTint),d.uniforms.uCool.value=c.grade.outsideCool):(D.bloomFrom=.95,t.environmentIntensity=S,d.uniforms.uCool.value=1);const P=z?H.outside:H.inside;D.key=[P.key,P.min,z&&p!==null?Math.max(P.min,Math.min(P.max,p)):P.max],D.floor=P.floor,D.center=H.center,D.hi=P.hi,D.hotCut=H.hotCut,D.maxStep=H.maxRate*Math.max(0,U),D.k=g?1:1-Math.exp(-Math.max(0,U)/H.adaptSec),g&&(D.eyeReset=!0),m.update(),e.getDrawingBufferSize(L);const v=c.sky.satellite&&c.sky.satellite.insideGain,_=W?w.sat&&w.sat.material:B;_&&v&&(W||_.uniforms.uWk)&&(_.uniforms.uWk.value.z=c.sun.irradiance/Math.PI*(z?1:v)),w.update(i,L.y,u&&u.t||0),h&&z&&h.relod(i)}}}export{na as attachWorld,ie as budget,oa as makePostFor,ia as pickTier,fa as prepareWorld};
