import{V as Z,U as dt,F as Fe,S as oe,C as Ae,W as J,N as Ce,H as Se,a as Oe,b as E,c as Pe,M as ie,d as Te,D as ft,e as mt,B as ht,G as pt,f as We,g as pe,h as gt,i as vt,j as Be,k as ae,P as Ge,A as He,l as yt,m as ze,Q as he,I as Qe,n as xe,o as St,R as xt,p as wt,q as bt,r as _t,E as Dt,s as Mt,t as Lt,L as Ie,u as we,v as kt,T as Et,w as At,x as Ct,y as Pt,z as Tt}from"./index-CMarubCK.js";import{aw as Je,ay as be,ax as Ze,au as et,aQ as zt,aE as It,aF as Rt,aC as Nt,aL as Ut}from"./operator-BQIzdYLM.js";const _e={uniforms:{tDiffuse:{value:null},resolution:{value:new Z(1/1024,1/512)}},vertexShader:`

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

		}`},Ft="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ot=`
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
  }`,Wt=`
  uniform sampler2D tDiffuse; uniform vec2 uSrc; varying vec2 vUv;
  void main() {
    vec2 base = (floor(vUv * uSrc / 4.0) * 4.0 + 0.5) / uSrc; vec2 s = vec2(0.0); float mx = 0.0;
    for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { vec3 t = texture2D(tDiffuse, base + vec2(float(i), float(j)) / uSrc).rgb; s += t.rg; mx = max(mx, t.b); }
    gl_FragColor = vec4(s / 16.0, mx, 1.0);
  }`,Bt=`
  uniform sampler2D tAvg; uniform sampler2D tPrev; uniform float uK; uniform vec3 uKey; uniform float uHi; uniform float uMaxStep; varying vec2 vUv;
  void main() {
    vec3 a = texture2D(tAvg, vec2(0.5)).rgb; float avg = exp(a.r / max(a.g, 1e-6));
    float target = min(uKey.x / max(avg, 1e-5), uHi / max(a.b, 1e-5));
    target = clamp(target, uKey.y, uKey.z);
    float prev = texture2D(tPrev, vec2(0.5)).r;
    float e = target;
    if (prev > 0.0) { float st = (log(target) - log(prev)) * uK; e = exp(log(prev) + clamp(st, -uMaxStep, uMaxStep)); }
    gl_FragColor = vec4(e, avg, target, 1.0);
  }`,Gt=`
  uniform sampler2D tDiffuse; uniform sampler2D tEye; uniform vec2 uTexel; uniform vec2 uBloomFrom; varying vec2 vUv;
  // порог - ПОСЛЕ экспозиции глаза: снаружи грунт и металл до экспозиции на порядок ярче интерьера, а светиться должны
  // только диск Солнца и блики. Внутри глаз = 1, и формула та же, что в engine/post.js
  vec3 tap(vec2 o, float e) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb * e, vec3(0.0)), vec3(48.0)); }
  void main() {
    float e = texture2D(tEye, vec2(0.5)).r;
    vec3 c = (tap(vec2(-1.0, -1.0), e) + tap(vec2(1.0, -1.0), e) + tap(vec2(-1.0, 1.0), e) + tap(vec2(1.0, 1.0), e)) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(uBloomFrom.x, uBloomFrom.x * 1.8, l), 1.0);
  }`,Ht=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`,Vt=`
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
  }`;function Kt(a,e,t,i){const n={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},tEye:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new E(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0},uFxaa:{value:0},uTexel:{value:new Z},uCool:{value:1}},o=j=>new Fe(new oe({...j,vertexShader:Ft,depthTest:!1,depthWrite:!1})),u=o({uniforms:n,fragmentShader:Vt}),s={tDiffuse:{value:null},tEye:{value:null},uTexel:{value:new Z},uBloomFrom:{value:new Z(.95,1)}},r={tDiffuse:{value:null},uDir:{value:new Z}},l={tDiffuse:{value:null},uCenter:{value:.6},uFloor:{value:1e-4},uCell:{value:new Z(1/64,1/64)},uHotCut:{value:200}},c={tDiffuse:{value:null},uSrc:{value:new Z}},h={tAvg:{value:null},tPrev:{value:null},uK:{value:1},uKey:{value:new E(.1,.5,1)},uHi:{value:1e9},uMaxStep:{value:1e9}},d=o({uniforms:s,fragmentShader:Gt}),p=o({uniforms:r,fragmentShader:Ht}),R=dt.clone(_e.uniforms),m=new Fe(new oe({uniforms:R,vertexShader:_e.vertexShader,fragmentShader:_e.fragmentShader,depthTest:!1,depthWrite:!1}));let M=null;const C=o({uniforms:l,fragmentShader:Ot}),H=o({uniforms:c,fragmentShader:Wt}),W=o({uniforms:h,fragmentShader:Bt}),w=new Z,P=new Ae(0),A={type:Se,depthBuffer:!1,minFilter:Ce,magFilter:Ce},B=[new J(64,64,A),new J(16,16,A),new J(4,4,A),new J(1,1,A)],I=[new J(1,1,{...A,type:Oe}),new J(1,1,{...A,type:Oe})];let T=0,F=null,L=null,N=[];const _={k:1,key:[.1,.5,1],floor:1e-4,center:.6,hi:1e9,hotCut:200,maxStep:1e9,scale:1,bloomFrom:.95,eyeReset:!0,fxaa:!1};let $=1;function S(){F&&F.dispose();for(const g of N)g.a.dispose(),g.b.dispose();N=[],a.getDrawingBufferSize(w);const j=L.ldr?Pe:Se;$=_.scale;const x=Math.max(16,Math.round(w.x*$)),b=Math.max(16,Math.round(w.y*$));F=new J(x,b,{type:j,samples:L.msaa||0}),l.uCell.value.set(1/64,1/64),n.uTexel.value.set(1/w.x,1/w.y),M&&M.dispose(),M=new J(w.x,w.y,{type:Pe,depthBuffer:!1}),R.resolution.value.set(1/w.x,1/w.y);const k=L.bloomFrom||2;if(s.uTexel.value.set(k>1?1/x:0,k>1?1/b:0),L.bloom)for(let g=0;g<3;g++){const D=Math.max(8,x>>g+k),V=Math.max(8,b>>g+k),v={type:Se,depthBuffer:!1};N.push({a:new J(D,V,v),b:new J(D,V,v),w:D,h:V})}}function y(j,x){r.tDiffuse.value=j.texture,r.uDir.value.set(1/x.w,0),a.setRenderTarget(x.b),p.render(a),r.tDiffuse.value=x.b.texture,r.uDir.value.set(0,1/x.h),a.setRenderTarget(x.a),p.render(a)}function O(){l.tDiffuse.value=F.texture,l.uFloor.value=_.floor,l.uCenter.value=_.center,l.uHotCut.value=_.hotCut,l.uCell.value.set(_.sparse?0:1/64,_.sparse?0:1/64),a.setRenderTarget(B[0]),C.render(a);for(let b=1;b<4;b++)c.tDiffuse.value=B[b-1].texture,c.uSrc.value.set(B[b-1].width,B[b-1].height),a.setRenderTarget(B[b]),H.render(a);const j=I[T],x=I[1-T];h.tAvg.value=B[3].texture,h.tPrev.value=j.texture,h.uK.value=_.eyeReset?1:_.k,h.uKey.value.set(..._.key),h.uHi.value=_.hi,h.uMaxStep.value=_.eyeReset?1e9:_.maxStep,a.setRenderTarget(x),W.render(a),T=1-T,_.eyeReset=!1,n.tEye.value=x.texture}const G=new Float32Array(4);return{uniforms:n,ctl:_,world:!0,configure(j){L={...j},S()},resize(){L&&S()},target:()=>F,eye(){return a.readRenderTargetPixels(I[T],0,0,1,1,G),{exposure:G[0],avg:G[1],target:G[2]}},render(){_.scale!==$&&S(),a.setRenderTarget(F),a.setClearColor(P,1),a.clear(),L.prepass&&i&&a.render(i,t),a.render(e,t),_.slow&&a.render(e,t),n.tDiffuse.value=F.texture,_.measure!==!1&&O(),N.length&&_.bloom!==!1?(s.tDiffuse.value=F.texture,s.tEye.value=n.tEye.value,s.uBloomFrom.value.set(_.bloomFrom,1),a.setRenderTarget(N[0].a),d.render(a),y(N[0].a,N[0]),y(N[0].a,N[1]),y(N[1].a,N[2]),n.tB0.value=N[0].a.texture,n.tB1.value=N[1].a.texture,n.tB2.value=N[2].a.texture,n.uBloom.value=.75):(n.tB0.value=n.tB1.value=n.tB2.value=F.texture,n.uBloom.value=0),_.fxaa?(a.setRenderTarget(M),u.render(a),R.tDiffuse.value=M.texture,a.setRenderTarget(null),m.render(a)):(a.setRenderTarget(null),u.render(a))}}}const De=new ie;class ge{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new E,new E,new E,new E],far:[new E,new E,new E,new E]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){const i=this.zNear,n=this.zFar,o=e.elements[11]===0;return De.copy(e).invert(),this.vertices.near[0].set(1,1,i),this.vertices.near[1].set(1,-1,i),this.vertices.near[2].set(-1,-1,i),this.vertices.near[3].set(-1,1,i),this.vertices.near.forEach(function(u){u.applyMatrix4(De)}),this.vertices.far[0].set(1,1,n),this.vertices.far[1].set(1,-1,n),this.vertices.far[2].set(-1,-1,n),this.vertices.far[3].set(-1,1,n),this.vertices.far.forEach(function(u){u.applyMatrix4(De);const s=Math.abs(u.z);o?u.z*=Math.min(t/s,1):u.multiplyScalar(Math.min(t/s,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new ge);t.length=e.length;const i=this.vertices.near[0].z,n=this.vertices.far[0].z;for(let o=0;o<e.length;o++){const u=t[o];if(o===0)for(let s=0;s<4;s++)u.vertices.near[s].copy(this.vertices.near[s]);else{const s=(e[o-1]*n-i)/(n-i);for(let r=0;r<4;r++)u.vertices.near[r].lerpVectors(this.vertices.near[r],this.vertices.far[r],s)}if(o===e.length-1)for(let s=0;s<4;s++)u.vertices.far[s].copy(this.vertices.far[s]);else{const s=(e[o]*n-i)/(n-i);for(let r=0;r<4;r++)u.vertices.far[r].lerpVectors(this.vertices.near[r],this.vertices.far[r],s)}}}toSpace(e,t){for(let i=0;i<4;i++)t.vertices.near[i].copy(this.vertices.near[i]).applyMatrix4(e),t.vertices.far[i].copy(this.vertices.far[i]).applyMatrix4(e)}}const Ve={lights_fragment_begin:`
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
	`+Te.lights_pars_begin},Ke=new ie,Me=new ge({webGL:!0}),te=new E,jt=new E,ce=new ht,Le=[],ke=[],Ee=new ie,je=new ie,qt=new E(0,1,0);class $t{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new E(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new ge({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){const t=new ft(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){const e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){const e=this.frustums;for(let t=0;t<e.length;t++){const n=this.lights[t].shadow.camera,o=this.frustums[t],u=o.vertices.near,s=o.vertices.far,r=s[0];let l;r.distanceTo(s[2])>r.distanceTo(u[2])?l=s[2]:l=u[2];let c=r.distanceTo(l);if(this.fade){const h=this.camera,d=Math.max(h.far,this.maxFar),p=o.vertices.far[0].z/(d-h.near),R=.25*Math.pow(p,2)*(d-h.near);c+=R}n.left=-c/2,n.right=c/2,n.top=c/2,n.bottom=-c/2,n.updateProjectionMatrix()}}_getBreaks(){const e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":i(this.cascades,e.near,t,this.breaks);break;case"logarithmic":n(this.cascades,e.near,t,this.breaks);break;case"practical":o(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function i(u,s,r,l){for(let c=1;c<u;c++)l.push((s+(r-s)*c/u)/r);l.push(1)}function n(u,s,r,l){for(let c=1;c<u;c++)l.push(s*(r/s)**(c/u)/r);l.push(1)}function o(u,s,r,l,c){Le.length=0,ke.length=0,n(u,s,r,ke),i(u,s,r,Le);for(let h=1;h<u;h++)c.push(mt.lerp(Le[h-1],ke[h-1],l));c.push(1)}}update(){const e=this.camera,t=this.frustums;Ee.lookAt(jt,this.lightDirection,qt),je.copy(Ee).invert();for(let i=0;i<t.length;i++){const n=this.lights[i],o=n.shadow.camera,u=(o.right-o.left)/this.shadowMapSize,s=(o.top-o.bottom)/this.shadowMapSize;Ke.multiplyMatrices(je,e.matrixWorld),t[i].toSpace(Ke,Me);const r=Me.vertices.near,l=Me.vertices.far;ce.makeEmpty();for(let c=0;c<4;c++)ce.expandByPoint(r[c]),ce.expandByPoint(l[c]);ce.getCenter(te),te.z=ce.max.z+this.lightMargin,te.x=Math.floor(te.x/u)*u,te.y=Math.floor(te.y/s)*s,te.applyMatrix4(Ee),n.position.copy(te),n.target.position.copy(te),n.target.position.x+=this.lightDirection.x,n.target.position.y+=this.lightDirection.y,n.target.position.z+=this.lightDirection.z}}_injectInclude(){Te.lights_fragment_begin=Ve.lights_fragment_begin,Te.lights_pars_begin=Ve.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");const t=[],i=this,n=this.shaders;e.onBeforeCompile=function(o){const u=Math.min(i.camera.far,i.maxFar);i._getExtendedBreaks(t),o.uniforms.CSM_cascades={value:t},o.uniforms.cameraNear={value:i.camera.near},o.uniforms.shadowFar={value:u},n.set(e,o)},n.set(e,null)}_updateUniforms(){const e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(i,n){if(i!==null){const o=i.uniforms;this._getExtendedBreaks(o.CSM_cascades.value),o.cameraNear.value=this.camera.near,o.shadowFar.value=e}!this.fade&&"CSM_FADE"in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!("CSM_FADE"in n.defines)&&(n.defines.CSM_FADE="",n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new Z);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){const i=this.breaks[t],n=this.breaks[t-1]||0;e[t].x=n,e[t].y=i}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){const e=this.shaders;e.forEach(function(t,i){delete i.onBeforeCompile,delete i.defines.USE_CSM,delete i.defines.CSM_CASCADES,delete i.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),i.needsUpdate=!0}),e.clear()}}function Xt(a,e,{dir:t,irradiance:i,color:n,cascades:o,size:u}){const s=new E(...t).normalize(),r=new $t({camera:e,parent:a,cascades:o,maxFar:260,mode:"practical",shadowMapSize:u,lightDirection:s.clone().negate(),lightIntensity:i,lightNear:1,lightFar:900,lightMargin:260,shadowBias:-25e-5});r.fade=!1;for(const d of r.lights)d.color.setRGB(...n),d.shadow.normalBias=.02,d.shadow.radius=1;for(const d of r.lights)a.remove(d),a.remove(d.target);let l=!1;const c=new WeakSet;function h(d){if(!d||c.has(d)||!(d.isMeshStandardMaterial||d.isMeshPhysicalMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial))return;c.add(d);const p=d.onBeforeCompile,R=d.customProgramCacheKey.bind(d);r.setupMaterial(d);const m=d.onBeforeCompile;d.onBeforeCompile=(M,C)=>{p&&p.call(d,M,C),m.call(d,M,C)},d.customProgramCacheKey=()=>R()+"|wk-csm",d.needsUpdate=!0}return{csm:r,toSun:s,adopt(d){d.traverse(p=>{p.isMesh&&(Array.isArray(p.material)?p.material:[p.material]).forEach(h)})},set(d){if(d!==l){l=d;for(const p of r.lights)l?(a.add(p),a.add(p.target)):(a.remove(p),a.remove(p.target))}},on:()=>l,shadows(d){for(const p of r.lights)p.castShadow=!!d},update(){l&&(e.updateMatrixWorld(),r.update())},resize(){r.updateFrustums()},dispose(){r.dispose()}}}const Yt=.25,ue=Math.PI/180;function qe(a){const e=new E(...Ze).normalize(),t=new E(...Je).normalize(),i=new E().crossVectors(e,t).normalize(),n=a*ue,o=new ze().set(t.x,i.x,e.x,t.y,i.y,e.y,t.z,i.z,e.z),u=new ze().set(Math.cos(n),-Math.sin(n),0,Math.sin(n),Math.cos(n),0,0,0,1);return o.multiply(u.transpose())}function Qt(a,e){let t=1-Math.abs(a)-Math.abs(e);if(t<0){const n=a;a=(1-Math.abs(e))*Math.sign(n||1),e=(1-Math.abs(n))*Math.sign(e||1)}const i=Math.hypot(a,e,t);return[a/i,e/i,t/i]}function Jt(a){const e=new DataView(a);if(String.fromCharCode(e.getUint8(0),e.getUint8(1),e.getUint8(2),e.getUint8(3))!=="WKS1")throw new Error("звёзды: не WKS1");const i=e.getUint32(4,!0),n=[];for(let o=0;o<i;o++){const u=8+o*8;n.push({g:Qt(e.getInt16(u,!0)/32767,e.getInt16(u+2,!0)/32767),m:e.getInt16(u+4,!0)/1e3,bv:e.getInt16(u+6,!0)/1e3})}return n}function Zt(a){const e=4600*(1/(.92*a+1.7)+1/(.92*a+.62)),t=e/100;let i,n,o;t<=66?(i=255,n=99.4708*Math.log(t)-161.1196,o=t<=19?0:138.5177*Math.log(t-10)-305.0448):(i=329.6987*Math.pow(t-60,-.1332),n=288.1222*Math.pow(t-60,-.0755),o=255);const u=[i,n,o].map(r=>Math.pow(Math.max(0,Math.min(255,r))/255,2.2)),s=.2126*u[0]+.7152*u[1]+.0722*u[2];return u.map(r=>r/Math.max(s,.001))}function ea(a,e,t){const i=(t.starSat??1)*(.1+.9*(1-tt(...t.starSatMag||[1.5,4.5],e)));return Zt(a).map(n=>1+(n-1)*i)}const tt=(a,e,t)=>{const i=Math.max(0,Math.min(1,(t-a)/(e-a)));return i*i*(3-2*i)},ta=a=>{const e=Math.sin(a*12.9898+78.233)*43758.5453;return e-Math.floor(e)},at="uniform sampler2D tEye; uniform float uSkyE; uniform float uBoost; float skyBoost() { return clamp(uSkyE / max(texture2D(tEye, vec2(0.5)).r, 1e-4), 1.0, uBoost); }",aa="varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",ia=`
  uniform samplerCube tSky; uniform mat3 uToGal; uniform float uGain; uniform vec3 uSpot; uniform vec4 uSpotP; uniform vec4 uVoidE; varying vec3 vW;
  void main() {
    vec3 d = normalize(vW - cameraPosition);
    // ПЯТНО (sky.void файла мира): фон гаснет по неровному краю (spotEdge из ext_data.js; ragged - ширина зоны угасания).
    // Край - вид на выбор (uVoidE.x): 1 линза - фон у кромки отодвинут наружу (полоса огибает Пятно), 2 ободок - слабое
    // холодное свечение по кромке, 3 поток - вещество огибает границу (частицы, свой слой)
    float lob = 0.5 * sin(d.x * 23.0 + 1.3) + 0.3 * sin(d.y * 37.0 + 0.7) + 0.2 * sin(d.z * 51.0 + 2.9);
    float R = uSpotP.x * (1.0 + uSpotP.y * lob), a = acos(clamp(dot(d, uSpot), -1.0, 1.0));
    vec3 ds = d;
    if (uVoidE.x > 0.5 && uVoidE.x < 1.5 && a < R * 3.0 && a > 1e-4) {
      vec3 ax = normalize(d - uSpot * dot(d, uSpot));
      float bend = uVoidE.y * R * R / max(a, R) * (1.0 - smoothstep(R * 1.5, R * 3.0, a));
      ds = normalize(uSpot * cos(a + bend) + ax * sin(a + bend));
    }
    vec3 c = textureCube(tSky, uToGal * ds).rgb * uGain;      // полоса не поднимается: её свет идёт в замер глаза, и грунт темнел бы
    c *= smoothstep(R, R * (1.0 + uSpotP.z), a);
    if (uVoidE.x > 1.5 && uVoidE.x < 2.5) { float q = (a - R * 1.06) / (R * 0.05); c += vec3(0.55, 0.62, 0.8) * uGain * 0.06 * uVoidE.y * exp(-q * q); }
    gl_FragColor = vec4(c, 1.0);
  }`,oa=`
  attribute vec3 aCol; attribute float aSig; attribute float aIn; varying vec3 vC; varying float vSize; varying float vSig;
  uniform float uPxRad; uniform float uMinSig; uniform float uSigK; uniform float uGain; uniform float uVoidHide;
  ${at}
  void main() {
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    float sig = max(uMinSig, aSig * uSigK);
    // яркость пика: поток / (телесный угол пикселя * 2 pi sigma^2)
    vC = aCol * uGain * uPxRad * uPxRad / (6.2831853 * sig * sig) * (1.0 - aIn * uVoidHide) * skyBoost(); vSig = sig;      // звезда в Пятне погашена
    vSize = ceil(sig * 7.0) + 2.0;
    gl_Position = clip; gl_PointSize = vSize;
  }`,na=`
  varying vec3 vC; varying float vSize; varying float vSig;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * vSize;
    gl_FragColor = vec4(vC * exp(-dot(p, p) / (2.0 * vSig * vSig)), 1.0);
  }`,ra=`
  uniform vec3 uC; varying vec2 vUv;
  void main() { float r = length(vUv - 0.5) * 2.0; if (r > 1.0) discard; float mu = sqrt(1.0 - r * r); gl_FragColor = vec4(uC * (1.0 - 0.6 * (1.0 - mu)), 1.0); }`,sa={none:0,lens:1,rim:2,flow:3};function la(a,e,{cube:t,stars:i,tier:n,toSun:o,eyeTex:u=null}){const s=e.sky.eye||{exposure:0,boost:1},r={tEye:u||{value:null},uSkyE:{value:s.exposure},uBoost:{value:s.boost}},l=qe(e.sky.spotLonDeg),c=l.clone().transpose(),h=e.sky.void||{dir:Je,radiusDeg:be.r,lobe:be.lobe,ragged:be.ragged,edge:"none",edgeK:0},d=new E(...h.dir).normalize(),p=h.radiusDeg*ue,R=sa[h.edge]||0,m=(v,U)=>{const z=.5*Math.sin(v[0]*23+1.3)+.3*Math.sin(v[1]*37+.7)+.2*Math.sin(v[2]*51+2.9);return p*(1+h.lobe*z)*(1+h.ragged*U*U)},M=new pt;M.name="worldkit-sky";const C=a.children.filter(v=>v.isPoints||v.isMesh&&v.material&&v.material.isMeshBasicMaterial);for(const v of C)v.visible=!1;const H=a.children.find(v=>v.isMesh&&v.material&&v.material.uniforms&&v.material.uniforms.uSun);H&&e.sky.satellite&&H.position.set(...e.sky.satellite.dir).normalize().multiplyScalar(e.sky.satellite.dist);const W={tSky:{value:t},uToGal:{value:c},uGain:{value:Yt*e.sky.bgGain},uSpot:{value:d},uSpotP:{value:new We(p,h.lobe,h.ragged,0)},uVoidE:{value:new We(R,h.edgeK,0,0)}},w=new pe(new gt(1e3,48,24),new oe({uniforms:W,vertexShader:aa,fragmentShader:ia,side:vt,depthWrite:!1,depthTest:!1,fog:!1}));w.renderOrder=-1e3,w.frustumCulled=!1,w.visible=!!t,w.onBeforeRender=(v,U,z)=>{w.position.copy(z.position),w.updateMatrixWorld()},M.add(w);const P=[],A=[],B=[],I=[],T=new E;let F=0,L=0;const N=Math.min(i.length,n.stars);for(let v=0;v<i.length&&F<N;v++){const U=i[v];if(U.m>e.sky.starMaxMag)break;T.set(...U.g).applyMatrix3(l).normalize();const z=Math.acos(Math.max(-1,Math.min(1,T.dot(d)))),q=z<m([T.x,T.y,T.z],ta(v))?1:0;q&&L++;let X=e.sky.starGain*Math.pow(10,-.4*U.m);const Y=ea(U.bv,U.m,e.sky);if(R===1&&z<p*3){const ee=h.edgeK*p*p/Math.max(z,p)*(1-tt(p*1.5,p*3,z)),se=T.clone().addScaledVector(d,-T.dot(d)).normalize();T.copy(d).multiplyScalar(Math.cos(z+ee)).addScaledVector(se,Math.sin(z+ee)),X*=1+ee/Math.max(z,1e-4)}P.push(T.x*900,T.y*900,T.z*900),A.push(Y[0]*X,Y[1]*X,Y[2]*X),I.push(q),B.push(U.m<1.5?1+.18*(1.5-U.m):1),F++}const _=new Be;_.setAttribute("position",new ae(P,3)),_.setAttribute("aCol",new ae(A,3)),_.setAttribute("aSig",new ae(B,1)),_.setAttribute("aIn",new ae(I,1));const $=e.sky.starMinPx/2.355,S={...r,uPxRad:{value:771},uMinSig:{value:$},uSigK:{value:1},uGain:{value:1},uVoidHide:{value:1}};for(let v=0;v<B.length;v++)B[v]*=S.uMinSig.value;_.attributes.aSig.needsUpdate=!0;const y=new Ge(_,new oe({uniforms:S,vertexShader:oa,fragmentShader:na,depthWrite:!1,depthTest:!0,transparent:!0,blending:He,fog:!1}));y.frustumCulled=!1,y.renderOrder=-999,M.add(y);const O=900*Math.tan(e.sun.diameterDeg*ue/2),G=Math.PI*Math.pow(e.sun.diameterDeg*ue/2,2),j=Math.min(3e3,e.sun.irradiance/G),x={uC:{value:new E(...e.sun.color).multiplyScalar(j)}},b=new pe(new yt(2*O,2*O),new oe({uniforms:x,fog:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ra}));b.position.copy(o).multiplyScalar(900),b.frustumCulled=!1,b.renderOrder=-998,b.onBeforeRender=(v,U,z)=>{b.quaternion.copy(z.quaternion),b.updateMatrixWorld()},M.add(b);let k=null;const g=h.dust||null;if(R===3||g){const v=R!==3,U=Math.max(1,Math.round((n.voidFlow||3e3)*(v?g.share:1))),z=(()=>{let Q=777;return()=>(Q=Q*1664525+1013904223>>>0,Q/4294967296)})(),q=new Float32Array(U*4),X=new Float32Array(U*2);for(let Q=0;Q<U;Q++){const ut=z()<.5?-1:1,ye=z(),Ue=v?ut*(.06+g.width*ye*ye):(ye*2-1)*2.6;q[Q*4]=Math.sign(Ue||1)*Math.max(.04,Math.abs(Ue)),q[Q*4+1]=z(),q[Q*4+2]=.6+.8*z();const de=z();q[Q*4+3]=v?.08+.92*de*de*de:.4+.6*de,X[Q*2]=v?2+2*z():4,X[Q*2+1]=v?z():0}const Y=new Be;Y.setAttribute("position",new ae(new Float32Array(U*3),3)),Y.setAttribute("aF",new ae(q,4)),Y.setAttribute("aG",new ae(X,2));const ee=new E().crossVectors(d,new E(...Ze)).normalize(),se=new E().crossVectors(d,ee),Ne={...r,uTime:{value:0},uV:{value:d},uE1:{value:ee},uE2:{value:se},uR:{value:p},uK:{value:v?g.k*e.sky.starGain:h.edgeK*e.sky.starGain*.25},uSpeed:{value:.02*(v?g.speed:1)},uPxRad:S.uPxRad};k=new Ge(Y,new oe({uniforms:Ne,depthWrite:!1,depthTest:!0,transparent:!0,blending:He,fog:!1,vertexShader:`attribute vec4 aF; attribute vec2 aG; uniform float uTime; uniform vec3 uV; uniform vec3 uE1; uniform vec3 uE2; uniform float uR; uniform float uK; uniform float uSpeed; uniform float uPxRad;
        varying float vA; varying float vSz; varying float vHue;
        ${at}
        void main() {
          float L = 4.0, x = mod(aF.y * 2.0 * L + uTime * uSpeed * aF.z, 2.0 * L) - L, y0 = aF.x, y = y0 + sign(y0) * 0.5;
          for (int k = 0; k < 6; k++) { float r2 = x * x + y * y, f = y - y / r2 - y0, df = 1.0 - (r2 - 2.0 * y * y) / (r2 * r2); y -= f / df; }
          vec3 d = normalize(uV + (uE1 * x + uE2 * y) * uR);
          vSz = aG.x; vHue = aG.y;
          vA = uK * uPxRad * uPxRad * (1.0 - smoothstep(L * 0.6, L, abs(x))) * aF.w / (6.2831853 * 0.45) * skyBoost() * 16.0 / (vSz * vSz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(d * 900.0, 1.0); gl_PointSize = vSz; }`,fragmentShader:`varying float vA; varying float vSz; varying float vHue; void main() { vec2 p = (gl_PointCoord - 0.5) * 4.0;
        gl_FragColor = vec4(mix(vec3(0.62, 0.58, 0.52), vec3(0.50, 0.54, 0.60), vHue) * vA * exp(-dot(p, p) / 0.5), 1.0); }`})),k.frustumCulled=!1,k.renderOrder=-998,M.add(k),k.userData.u=Ne}a.add(M);const D={stars:F-L,spotGone:L,bg:!!t,void:h.edge},V=[];for(let v=0;v<F;v++)I[v]||V.push({d:[P[v*3]/900,P[v*3+1]/900,P[v*3+2]/900],f:A[v*3]*.2126+A[v*3+1]*.7152+A[v*3+2]*.0722});return{boost:v=>Math.min(r.uBoost.value,Math.max(1,r.uSkyE.value/Math.max(v,1e-4))),sat:H||null,group:M,stat:D,bg:w,pts:y,disk:b,M:l,list:V,sigma:()=>S.uMinSig.value,starU:S,flow:k,voidDir:d,voidR:p,bgU:W,noVoid(){W.uSpotP.value.x=1e-6,W.uVoidE.value.x=0,S.uVoidHide.value=0,k&&(k.visible=!1)},setSpotLon(v){const U=qe(v);W.uToGal.value.copy(U).transpose();const z=new ie().setFromMatrix3(U.clone().multiply(l.clone().invert()));y.quaternion.setFromRotationMatrix(z),y.updateMatrixWorld()},update(v,U,z=0){S.uPxRad.value=U/(2*Math.tan(v.fov*ue/2)),k&&(k.userData.u.uTime.value=z)}}}const $e={big:.131,sat:.32},ca=[["uniform vec3 uSun; uniform float uFine;","uniform vec3 uSun; uniform float uFine; uniform vec4 uWk; uniform vec4 uWk2; uniform vec4 uWk3;"],["vec3 N = normalize(vN), bump = g(vP, 26.0) * 0.9 + g(vP, 70.0) * 0.35;",`vec3 N = normalize(vN), bump = vec3(0.0);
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
    vec3 lit = mix(vec3(1.0, 0.86, 0.72), vec3(1.0), smoothstep(0.0, 0.45, l))`],["vec3 c = alb * lit + min(alb, vec3(0.2)) * mix(vec3(0.03, 0.04, 0.06), vec3(0.012, 0.016, 0.026), big) * ao;","vec3 c = alb * lit + min(alb, vec3(0.2)) * mix(vec3(0.03, 0.04, 0.06), vec3(0.012, 0.016, 0.026), big) * ao * uWk2.y;"],["c += alb * vec3(0.098, 0.100, 0.110) * (0.16 + 0.84 * clamp(dot(nnF, Bd), 0.0, 1.0)) * ao * (1.0 - smoothstep(0.0, 0.3, l)) * dayB;","c += alb * vec3(0.098, 0.100, 0.110) * (0.16 + 0.84 * clamp(dot(nnF, Bd), 0.0, 1.0)) * ao * (1.0 - smoothstep(0.0, 0.3, l)) * dayB * uWk2.x;"],["c += alb * lampL * key * ao * (1.0 - 0.7 * smoothstep(0.0, 0.4, l));","c += alb * lampL * 0.62 * uWk.w * ao * (1.0 - 0.7 * smoothstep(0.0, 0.4, l));"],["c += alb * vec3(0.030, 0.031, 0.036) * (0.4 + 0.6 * clamp(dot(nnF, Rb), 0.0, 1.0)) * ao * mix(0.02, 1.0, dayB);","c += alb * vec3(0.030, 0.031, 0.036) * (0.4 + 0.6 * clamp(dot(nnF, Rb), 0.0, 1.0)) * ao * mix(0.02, 1.0, dayB) * uWk2.y;"],["c += alb * vec3(1.0, 0.62, 0.34) * smoothstep(0.0, 0.06, gz0) * (1.0 - smoothstep(0.06, 0.24, gz0)) * smoothstep(0.1, 0.6, vis) * 0.2 * key;","/* worldkit: тёплой каймы нет */"],["c += vec3(0.82, 0.92, 1.0) * ice * sp * smoothstep(0.0, 0.12, l) * key * 1.1;","c += vec3(0.82, 0.92, 1.0) * ice * sp * smoothstep(0.0, 0.12, l) * 0.62 * 0.35 * step(0.986, h(cell + 1.9));"],["c += vec3(0.82, 0.92, 1.0) * ice * lampS * step(0.96, h(cell + 3.7)) * 5.0 * (1.0 - smoothstep(120.0, 260.0, dist));","c += vec3(0.82, 0.92, 1.0) * ice * lampS * step(0.986, h(cell + 3.7)) * 1.5 * (1.0 - smoothstep(120.0, 260.0, dist));"],["c += vec3(0.090, 0.082, 0.072) * rim * 0.85;","/* worldkit: каймы пыли нет */"],["c += vec3(0.090, 0.082, 0.072) * dustA * graze * graze * 0.3 * smoothstep(0.0, 0.2, l);","/* worldkit: дымки нет */"],["c += vec3(0.46, 0.38, 0.27) * pow(graze, 3.5) * sunward + vec3(0.026, 0.024, 0.022) * sunward * (1.0 - smoothstep(0.0, 0.3, l));","/* worldkit: пыли против Солнца нет */"],["c = mix(c, c * 0.84 + vec3(0.010, 0.010, 0.012), 0.6 * smoothstep(180.0, 700.0, dist));","/* worldkit: дымки дали нет */"],["      bump -= q1.xyz * 0.55 + q2.xyz * 0.4;","      bump -= (q1.xyz * 0.55 + q2.xyz * 0.4) * 0.6;"],["c += alb * vec3(0.070, 0.075, 0.090) * (0.35 + 0.65 * max(dot(nn, Vs), 0.0)) * sw;","c += alb * vec3(0.070, 0.075, 0.090) * (0.35 + 0.65 * max(dot(nn, Vs), 0.0)) * sw * uWk2.x;"]],ua=`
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
`;function da(a){let e=a;for(const[o,u]of ca){const s=e.split(o).length-1;if(s!==1)throw new Error(`якорь породы найден ${s} раз: ${o.slice(0,70)}`);e=e.replace(o,u)}const t=e.indexOf("  void main() {");if(t<0)throw new Error("якорь породы: нет void main");const i=e.slice(0,t)+ua+e.slice(t),n=i.split(`
`).filter(o=>/#(ifdef|ifndef|if|endif|else|define)\b/.test(o)&&!/^\s*#/.test(o));if(n.length)throw new Error(`якорь породы: директива посреди строки: ${n[0].trim().slice(0,80)}`);return i}function it(a){const e=a.regolith,t=a.fill,i=a.sun.irradiance/Math.PI;return{uWk:[e.albedo/$e.big,e.albedo/$e.sat,i,t.lamps],uWk2:[i*t.bounce/.1,i*t.ambient/.03,e.opposition.amp,e.opposition.widthDeg*Math.PI/180],uWk3:[e.oldRelief??1,e.oldTone??1,e.ice??1,e.shadowSoft??1]}}function fa(a,e,t,i=[]){const n=new Set,o=it(e),u=[];return a.traverse(s=>{const r=s.material;if(!(!s.isMesh||!r||!r.isShaderMaterial||!r.uniforms||!r.uniforms.uRigN||n.has(r))){if(n.add(r),r.fragmentShader=da(r.fragmentShader),r.uniforms.uWk={value:new t.Vector4(...o.uWk)},r.uniforms.uWk2={value:new t.Vector4(...o.uWk2)},r.uniforms.uWk3={value:new t.Vector4(...o.uWk3)},i.length){r.defines={...r.defines||{},WK_DETAIL:i.length};for(let c=0;c<3;c++)r.uniforms["uDet"+c]={value:(i[c]||i[0]).tex};const l=c=>new t.Vector3(...[0,1,2].map(h=>i[h]?i[h][c]:0));r.uniforms.uDetTile={value:l("tile")},r.uniforms.uDetK={value:l("k")},r.uniforms.uDetFar={value:l("far")}}e.regolith.model==="lommel-seeliger"&&(r.defines={...r.defines||{},WK_LS:1}),e.regolith.procedural===!1&&(r.defines={...r.defines||{},WK_LEAN:1}),r.needsUpdate=!0,u.push(r)}}),u}function Xe(a,e){const t=it(e);for(const i of a)i.uniforms.uWk.value.set(...t.uWk),i.uniforms.uWk2.value.set(...t.uWk2),i.uniforms.uWk3.value.set(...t.uWk3)}function ot(a){let e=a>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ma(a,e){const t=ot(a),i=new _t(1,e),n=i.index?i.toNonIndexed():i,o=n.attributes.position.array,u=[.6+.5*t(),.45+.35*t(),.6+.4*t()],s=6+(t()*7|0),r=Array.from({length:s},()=>{const m=t()*2-1,M=t()*6.283,C=Math.sqrt(1-m*m);return[C*Math.cos(M),m,C*Math.sin(M),.35+.4*t()]}),l=(m,M,C)=>.06*(Math.sin(m*5.1+a)+Math.sin(M*6.3+a*.7)+Math.sin(C*4.7+a*1.3))/3;let c=0;for(let m=0;m<o.length;m+=3){let M=o[m],C=o[m+1],H=o[m+2];const W=Math.hypot(M,C,H);M/=W,C/=W,H/=W;const w=1+l(M,C,H);M*=w*u[0],C*=w*u[1],H*=w*u[2];for(const P of r){const A=M*P[0]+C*P[1]+H*P[2]-P[3]*.9;A>0&&(M-=P[0]*A,C-=P[1]*A,H-=P[2]*A)}o[m]=M,o[m+1]=C,o[m+2]=H,c=Math.max(c,Math.hypot(M,C,H))}for(let m=0;m<o.length;m++)o[m]/=c;n.deleteAttribute("uv"),n.deleteAttribute("normal"),n.computeVertexNormals(),n.setAttribute("aK",new ae(new Float32Array(o.length/3*4),4)),n.computeBoundingSphere(),n.computeBoundingBox();const h=m=>`${Math.round(o[m]*4096)},${Math.round(o[m+1]*4096)},${Math.round(o[m+2]*4096)}`,d=[],p=new Map,R=new Uint16Array(o.length/3);for(let m=0;m<o.length;m+=3){const M=h(m);let C=p.get(M);C===void 0&&(C=d.length/3,p.set(M,C),d.push(o[m],o[m+1],o[m+2])),R[m/3]=C}return{geometry:n,pos:o,uniq:Float32Array.from(d),idx:R,tris:o.length/9}}function ha(a,e){if(a()<e.fBig)return e.split*Math.pow(1-a(),1/e.slope);for(;;){const t=e.lambda*Math.pow(-Math.log(1-a()),1/e.k);if(t>=e.dMin&&t<e.split)return t}}function pa(){const a=[];for(const e of[zt,It])for(let t=0;t<=2;t++)for(let i=0;i<=4;i++)a.push(Rt(e.x0+(e.x1-e.x0)*t/2,e.y+1.2,e.z0+(e.z1-e.z0)*i/4));return a}function ga(a,e){const t=a.rocks,i=ot(t.seed),n=et,o=n.center,u=pa(),s=[],r=n.station,l=new E(r[1],-r[0],0).normalize(),c=new E(...r),h=new E().crossVectors(c,l),[d,p]=t.sink,[R,m]=a.regolith.rocks,M=a.regolith.albedo,C=w=>{let P=1e9;for(const A of u)P=Math.min(P,Math.hypot(w[0]-A[0],w[1]-A[1],w[2]-A[2]));return P},H=(w,P,A=null)=>{const B=Nt([o[0]+w.x*n.R*2,o[1]+w.y*n.R*2,o[2]+w.z*n.R*2]),I=B.p,T=B.up,F=C(I);if(P<F*t.minRel)return!1;const L=P/2,N=d+(p-d)*i(),_=[I[0]-T[0]*L*N*2+T[0]*L,I[1]-T[1]*L*N*2+T[1]*L,I[2]-T[2]*L*N*2+T[2]*L];if(Ut(_,L))return!1;const $=new he().setFromUnitVectors(new E(0,1,0),new E(...T)).multiply(new he().setFromAxisAngle(new E(0,1,0),i()*6.283)).multiply(new he().setFromEuler(new Dt((i()-.5)*.9,0,(i()-.5)*.9))),S=R+(m-R)*Math.pow(i(),2.2),y=Math.sqrt(Math.max(0,(S/M-.7)/.75));return s.push({c:[_[0]-o[0],_[1]-o[1],_[2]-o[2]],s:L,q:[$.x,$.y,$.z,$.w],shape:i()*t.shapes|0,lod:F<t.lod[0]?0:F<t.lod[1]?1:2,tone:Math.min(1.2,y),dust:.3+.5*i(),ice:0,near:A}),!0};let W=0;for(;s.length<e&&W<e*6;){W++;const w=t.radius*Math.sqrt(i())/n.R,P=i()*6.283,A=Math.sin(w),B=c.clone().multiplyScalar(Math.cos(w)).addScaledVector(l,Math.cos(P)*A).addScaledVector(h,Math.sin(P)*A).normalize(),I=ha(i,t);if(H(B,I)&&I>t.debrisFrom)for(let T=0,F=Math.min(12,I*t.debrisPerM|0);T<F&&s.length<e;T++){const L=I*(.45+.5*i())/n.R,N=i()*6.283,_=B.clone().addScaledVector(l,Math.cos(N)*L).addScaledVector(h,Math.sin(N)*L).normalize();H(_,Math.max(t.dMin,I*(.03+.12*i())),s.length-1)}}return s}const va=[2,1,0];let fe=null;function ya(a){return(!fe||fe.length!==a)&&(fe=Array.from({length:a},(e,t)=>va.map(i=>ma(9101+t*37,i)))),fe}function Sa(a,e,t,i){const n=e.rocks,o=a.scale.x,u=ya(n.shapes),s=ga(e,t.rocks);for(const x of a.children)x.isInstancedMesh&&/^rocks\d/.test(x.name)&&(x.visible=!1);const r=a.children.find(x=>x.name==="asteroid"),l=r.material,c=new ie,h=new he,d=new E,p=new E,R=[],m={rocks:s.length,tris:0,byLod:[0,0,0],culled:0,behind:0,impostors:0,relods:0},M=new Float32Array(s.length*16),C=new Float32Array(s.length*4);s.forEach((x,b)=>{c.compose(d.set(x.c[0]/o,x.c[1]/o,x.c[2]/o),h.set(...x.q),p.setScalar(x.s/o)),c.toArray(M,b*16),C.set([x.tone,x.s,x.dust,x.ice],b*4)});const H=u.map((x,b)=>{const k=s.filter(g=>g.shape===b).length;return[0,1,2].map(g=>{const D=x[g].geometry.clone(),V=new Qe(D,l,Math.max(1,k));return D.setAttribute("aI",new xe(new Float32Array(Math.max(1,k)*4),4)),V.name=`wkRocks${b}_${g}`,V.frustumCulled=!1,V.count=0,V.userData.tris=x[g].tris,a.add(V),R.push(V),V})}),W=n.lodAng||[.02,.006,.0011],w=n.relodM??2,P=new E(1e9,0,0),A=new E,B=new ie,I=new E,T=new E,F=new ze;let L=null,N=null,_=null;function $(x){if(a.updateMatrixWorld(),B.copy(a.matrixWorld).invert(),x.getWorldPosition(A).applyMatrix4(B).multiplyScalar(o),x.getWorldDirection(I).applyMatrix3(F.setFromMatrix4(B)).normalize(),A.distanceToSquared(P)<w*w&&I.dot(T)>Math.cos(15*Math.PI/180))return!1;P.copy(A),T.copy(I),m.relods++;const b=Math.atan(Math.tan((x.fov||70)*Math.PI/360)*Math.hypot(1,x.aspect||1.78)),k=Math.cos(Math.min(Math.PI,b+25*Math.PI/180));for(const g of H)for(const D of g)D.count=0;L&&(L.count=0),m.impostors=0,m.byLod=[0,0,0],m.culled=0,m.behind=0,m.tris=0;for(let g=0;g<s.length;g++){if(s[g].off)continue;const D=s[g],V=D.c[0]-A.x,v=D.c[1]-A.y,U=D.c[2]-A.z,z=Math.max(.1,Math.hypot(V,v,U)),q=D.s/z;if(q<W[2]){m.culled++;continue}if((V*I.x+v*I.y+U*I.z)/z<k&&z>D.s*3){m.behind++;continue}if(L&&q<n.impostorAng){const se=L.count++;L.geometry.attributes.aC.array.set(N.subarray(g*4,g*4+4),se*4),L.geometry.attributes.aP.array.set(_.subarray(g*4,g*4+4),se*4),m.impostors++,m.tris+=2;continue}const X=q>=W[0]?0:q>=W[1]?1:2,Y=H[D.shape][X],ee=Y.count++;Y.instanceMatrix.array.set(M.subarray(g*16,g*16+16),ee*16),Y.geometry.attributes.aI.array.set(C.subarray(g*4,g*4+4),ee*4),m.byLod[X]++,m.tris+=Y.userData.tris}for(const g of H)for(const D of g)D.instanceMatrix.needsUpdate=!0,D.geometry.attributes.aI.needsUpdate=!0,D.visible=D.count>0&&!D.userData.off;return L&&(L.geometry.attributes.aC.needsUpdate=!0,L.geometry.attributes.aP.needsUpdate=!0,L.visible=L.count>0&&!L.userData.off),!0}const S=performance.now();let y=a.userData.terrain;if(!y){const x=r.geometry,b=x.attributes.position.array,k=new Float32Array(b.length);for(let g=0;g<b.length;g++)k[g]=b[g]*o;y={pos:k,index:x.index.array}}const O=i(y,s,u.map(x=>x[1]),t.shadowBake||2048),G=new St(O.data,O.size,O.size,xt,Pe);if(G.minFilter=G.magFilter=Ce,G.generateMipmaps=!1,G.needsUpdate=!0,l.uniforms.uShadow.value=G,l.uniforms.uShM.value.copy(O.m).multiply(new ie().makeScale(o,o,o)),l.uniforms.uShP.value.set(O.size,O.range,O.texel,1),m.bakeMs=Math.round(performance.now()-S),n.impostorAng>0){N=new Float32Array(s.length*4),_=new Float32Array(s.length*4);const x=e.regolith.albedo;s.forEach((D,V)=>{const v=Math.hypot(...D.c),U=D.c.map(q=>q/v),z=D.c.map((q,X)=>q+U[X]*D.s*.6);N.set([D.c[0]/o,D.c[1]/o,D.c[2]/o,D.s/o],V*4),_.set([x*(.7+.75*D.tone*D.tone),O.lit(z[0],z[1],z[2],U[0],U[1],U[2]),V*.618034%1,D.dust],V*4)});const b=new wt;b.index=new bt(new Uint16Array([0,1,2,0,2,3]),1),b.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),b.setAttribute("aC",new xe(new Float32Array(s.length*4),4)),b.setAttribute("aP",new xe(new Float32Array(s.length*4),4));const k=l.uniforms,g=new pe(b,new oe({uniforms:{uSun:k.uSun,uWk:k.uWk,uWk2:k.uWk2},vertexShader:`attribute vec4 aC; attribute vec4 aP; varying vec2 vUv; varying vec4 vP; varying vec3 vVw;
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
          gl_FragColor = vec4(c, 1.0); }`}));g.name="wkRocksImp",g.frustumCulled=!1,g.count=0,g.visible=!1,g.renderOrder=-10,Object.defineProperty(g,"count",{get(){return b.instanceCount},set(D){b.instanceCount=D}}),a.add(g),R.push(g),L=g}return{rocks:s,meshes:R,stat:m,relod:$,hide:x=>{let b=0;const k=a.position;for(const g of s)x([k.x+g.c[0],k.y+g.c[1],k.z+g.c[2]])&&(g.off=!0,b++);return P.set(1e9,0,0),b},dirty:()=>P.set(1e9,0,0)}}const xa=[{id:"detail_gravel",kind:"detail",title:"Щебень 5-10 см (Poly Haven gray_rocks)",source:"https://polyhaven.com/a/gray_rocks",license:"CC0-1.0",credit:"Poly Haven (polyhaven.com), CC0",from:"gray_rocks 2k: nor_gl, disp, diff",tile:1.8,files:[{path:"detail/detail_gravel.ktx2",bytes:1380537,sha256:"acfd4252851d567f3c74b36eadf2fd6e89bc761add5049515ff5149a5e214eb3"},{path:"detail/detail_gravel.webp",bytes:2807098,sha256:"dcfdfc548daf86ac4008e1bf40ed5b840e08dfc44f3951f081c99c715bf88986"}]},{id:"detail_ground",kind:"detail",title:"Камни в мелочи 20-60 см (Poly Haven rocks_ground_05)",source:"https://polyhaven.com/a/rocks_ground_05",license:"CC0-1.0",credit:"Poly Haven (polyhaven.com), CC0",from:"rocks_ground_05 2k: nor_gl, disp, diff",tile:6,files:[{path:"detail/detail_ground.ktx2",bytes:1370671,sha256:"6bf2ee46cfaf8567773c922c520279fbc7d5151283ff30edbd35fdb7a6f09dd5"},{path:"detail/detail_ground.webp",bytes:2786596,sha256:"c7ed4bf33c3a663a52ddf18c830020fd46fa97aa772321f9aab7e73814777231"}]},{id:"detail_outcrop",kind:"detail",title:"Скальные выходы 2-6 м (Poly Haven aerial_rocks_02)",source:"https://polyhaven.com/a/aerial_rocks_02",license:"CC0-1.0",credit:"Poly Haven (polyhaven.com), CC0",from:"aerial_rocks_02 2k: nor_gl, disp, diff",tile:60,files:[{path:"detail/detail_outcrop.ktx2",bytes:1371716,sha256:"a11ad765125f2d991aeb6f707301c8b93bb09902135a1c273ca9d53e6b83293e"},{path:"detail/detail_outcrop.webp",bytes:2552432,sha256:"561b1342b4cc8797021c07e39a3a011438de14383f9f788abe64fbdd7b0367cc"}]},{id:"milkyway",kind:"cube",title:"Млечный Путь без ярких звёзд (кубкарта, галактические координаты)",source:"https://svs.gsfc.nasa.gov/4851",license:"NASA-media",credit:"NASA/Goddard Space Flight Center Scientific Visualization Studio. Gaia DR2: ESA/Gaia/DPAC",from:"milkyway_2020_8k_gal.exr",scale:.25,files:[{path:"sky/milkyway_1024_nx.ktx2",bytes:221820,sha256:"b47b51dcad6e6f5a5d322e763eaca20a45dec86544d5fb8ab92bd4655d03b6b5"},{path:"sky/milkyway_1024_nx.webp",bytes:326220,sha256:"558e4d07445110114aa1ade15910f0445e914393a1564071ba6e56ee4ab15d02"},{path:"sky/milkyway_1024_ny.ktx2",bytes:222068,sha256:"a73b29172a5c1b2c124acaff7c937c96a809f5a40c36fcba66ca2e2c2ad5723e"},{path:"sky/milkyway_1024_ny.webp",bytes:314952,sha256:"23684ebe01487da5f5c1638d63b17118ab043e0375960f11db4e2dfed8f7ab15"},{path:"sky/milkyway_1024_nz.ktx2",bytes:211482,sha256:"55818834fa4908db6c6bb91ac873d6dbfa2581d78796b6d7223a08633e9d5b39"},{path:"sky/milkyway_1024_nz.webp",bytes:333498,sha256:"2dadb8e5d8a8f5f490e456b26bf00cd0da83eee6a12afc00451561ca0dfab0f6"},{path:"sky/milkyway_1024_px.ktx2",bytes:228668,sha256:"5731e11e260d5139f4004564836f21b143afcf9ba1db6d4441a2a6cec234befd"},{path:"sky/milkyway_1024_px.webp",bytes:314060,sha256:"9893e0502d9140e909f78bc89dbb75d6ed6899d7c75e5897c98ff12144d75262"},{path:"sky/milkyway_1024_py.ktx2",bytes:221877,sha256:"a469f1b48ebeb7e7b5a4f7a1a6d777005bb55953abfefdbb94374b115dee2498"},{path:"sky/milkyway_1024_py.webp",bytes:320460,sha256:"c275634547cd02bce676bbedd063ba870b492cb87866f5231a0d0b0712bf648a"},{path:"sky/milkyway_1024_pz.ktx2",bytes:211995,sha256:"04791d24eecf2d9aee43a0fe3ee316ee14f04f672e762c1d99883a2533a9db5d"},{path:"sky/milkyway_1024_pz.webp",bytes:323392,sha256:"b3826d61f1cf6258146bd65ae210946524b7aa528e8e89e55436d83b87ff6994"},{path:"sky/milkyway_2048_nx.ktx2",bytes:824721,sha256:"7a741737019548a05941672f8969a0e74a9676de9b206f545831104b8d52c58a"},{path:"sky/milkyway_2048_nx.webp",bytes:1344772,sha256:"0075cf5fb08161663bcbe79bdb2dbb239a8422bab6aedf7e2decdf1860922227"},{path:"sky/milkyway_2048_ny.ktx2",bytes:820921,sha256:"ae874c925e67f56a79e23b5d995b72e474847657f2279783881aa636b87d6bdb"},{path:"sky/milkyway_2048_ny.webp",bytes:1315594,sha256:"c52bb60fc6de365789a4074291e6003cf2bf3b6d8809788677c3e58312568ede"},{path:"sky/milkyway_2048_nz.ktx2",bytes:796149,sha256:"b21e9e8002fa3b6980ee1e9eebb4de6d3e0c1d4d74655d568ffb277abc567f85"},{path:"sky/milkyway_2048_nz.webp",bytes:1296712,sha256:"8917b4bc4f0f045e481a5d7e504b56092fb1a3630050b87577ba1ead37c5f2c4"},{path:"sky/milkyway_2048_px.ktx2",bytes:838625,sha256:"1f833f97e3d7294563c7fe4b94adeb34e15406cfa32d60b24a471060812102df"},{path:"sky/milkyway_2048_px.webp",bytes:1282752,sha256:"b9843b0723e11bc1aa7ffcbacc12ef1ebdc02cecc46eacb567bf714a61aaa574"},{path:"sky/milkyway_2048_py.ktx2",bytes:821706,sha256:"24765d337fb69c6d3e8fde3d9047a58a69b98653c2c6a31aa5c7bc12adf86720"},{path:"sky/milkyway_2048_py.webp",bytes:1335128,sha256:"a70ce28782b27ed1d90600804319fd56a2a6e4734c0e02aa0160993af3c3958c"},{path:"sky/milkyway_2048_pz.ktx2",bytes:796658,sha256:"c2c9f3d3bbc67e243414b3570e23dd2d8afed737c7d1778b11ac748e8f22261a"},{path:"sky/milkyway_2048_pz.webp",bytes:1255748,sha256:"c2de15bd75abf0e48e4ebe6b44020235c0c584a697e4c45243e89ecfd499320a"}]},{id:"stars_hyg",kind:"stars",title:"Звёзды каталога HYG v4.1 до 7 величины (величина и B−V каталога)",source:"https://github.com/astronexus/HYG-Database",license:"CC-BY-SA-4.0",licenseFile:"data/LICENSE-HYG.txt",approved:"Рен, 26.11.2026: HYG разрешён отдельным файлом со своей лицензией",credit:"HYG Database v4.1, David Nash (astronexus.com), CC BY-SA 4.0",from:"hygdata_v41.csv",files:[{path:"data/stars_hyg.bin",bytes:124792,sha256:"1ab289ed32c7f0894e19b1041b641e99f45d2c0e4f977d073ce85d63c5481e82"},{path:"data/LICENSE-HYG.txt",bytes:775,sha256:"08b192c538776cdc9524b2a19b9b7102940bfccf35ee3aef834bcba220446810"}]}],nt={assets:xa};let re=null;function wa(a){re=a}const ba=a=>re?re.urlOf(a):null,ne={bytes:0,files:0,textureBytes:0,list:[]},Re=a=>nt.assets.find(e=>e.id===a)||null;async function ve(a){const e=ba(a);if(!e)throw new Error(`ассет ${a}: нет в сборке`);const t=await fetch(e);if(!t.ok)throw new Error(`ассет ${a}: ${t.status}`);const i=await t.arrayBuffer();return ne.bytes+=i.byteLength,ne.files++,ne.list.push([a,i.byteLength]),i}async function rt(a){const e=await ve(a);return createImageBitmap(new Blob([e],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"none"})}function st(a){return a.reduce((e,t)=>e+(t.data?t.data.byteLength:t.width*t.height*4),0)}const lt=()=>re&&re.ext||"webp",ct=(a,e)=>{const t=a.files.find(i=>i.path.endsWith(e));return t?t.path:null};async function _a(a,e,t){const i=Re(e);if(!i)throw new Error(`нет ассета ${e} в манифесте`);const n=lt(),o=["px","nx","py","ny","pz","nz"].map(c=>{const h=ct(i,`_${t}_${c}.${n}`);if(!h)throw new Error(`ассет ${e}: нет грани ${t} ${c} (${n})`);return h});if(n==="webp"){const c=await Promise.all(o.map(rt)),h=new Mt(c);return h.colorSpace=Lt,h.generateMipmaps=!0,h.minFilter=Ie,h.magFilter=we,h.flipY=!1,h.needsUpdate=!0,ne.textureBytes+=c.reduce((d,p)=>d+p.width*p.height*4*4/3,0),h}const u=re.ktx(a),s=await Promise.all(o.map(async c=>{const h=await ve(c);return new Promise((d,p)=>u.parse(h,d,p))})),r=s[0],l=new kt(s.map(c=>({width:c.image.width,height:c.image.height,mipmaps:c.mipmaps,format:c.format,type:c.type})),r.format,r.type);return l.minFilter=r.mipmaps.length>1?Ie:we,l.magFilter=we,l.generateMipmaps=!1,l.colorSpace=r.colorSpace,l.needsUpdate=!0,ne.textureBytes+=s.reduce((c,h)=>c+st(h.mipmaps),0),l}async function Da(a,e){const t=Re(e);if(!t)throw new Error(`нет ассета ${e} в манифесте`);const i=lt(),n=ct(t,"."+i);if(!n)throw new Error(`ассет ${e}: нет файла .${i}`);let o;if(i==="webp"){const u=await rt(n);o=new Et(u),o.flipY=!1,o.generateMipmaps=!0,o.minFilter=Ie,ne.textureBytes+=u.width*u.height*4*4/3}else{const u=re.ktx(a),s=await ve(n);o=await new Promise((r,l)=>u.parse(s,r,l)),ne.textureBytes+=st(o.mipmaps)}return o.wrapS=o.wrapT=At,o.colorSpace=Ct,o.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()),o.needsUpdate=!0,{tex:o,tile:t.tile}}async function Ma(a){const e=Re(a);if(!e)throw new Error(`нет ассета ${a} в манифесте`);return ve(e.files[0].path)}function La(){const a=new Set;return nt.assets.map(e=>e.credit).filter(e=>e&&!a.has(e)&&a.add(e))}const ka=["desktop","phone","miniapp"];function Ea({q:a=null,env:e=typeof window<"u"?window:null}={}){const t=a&&a.get&&a.get("tier");if(ka.includes(t))return t;if(!e)return"desktop";const i=e.location?e.location.hash+e.location.search:"";if(/tgWebApp/.test(i)||e.Telegram&&e.Telegram.WebApp&&e.Telegram.WebApp.initData)return"miniapp";const n=typeof e.matchMedia=="function"&&e.matchMedia("(pointer: coarse)").matches,o=Math.min(e.innerWidth||1920,e.innerHeight||1080)<820;return n&&o?"phone":"desktop"}const f=(a,e,t)=>({type:"number",minimum:a,maximum:e,description:t}),le=(a,e,t)=>({type:"array",items:f(a,e),minItems:3,maxItems:3,description:t}),K=(a,e=Object.keys(a),t="")=>({type:"object",properties:a,required:e,additionalProperties:!1,...t?{description:t}:{}}),me=(a,e,t)=>({type:"array",items:f(a,e),minItems:2,maxItems:2,description:t}),Aa=["desktop","phone","miniapp"],Ca=K({dpr:f(.5,3,"потолок devicePixelRatio"),msaa:{type:"integer",enum:[0,2,4],description:"выборок MSAA в цели рендера"},fxaa:{type:"boolean",description:"FXAA в последнем проходе (уровень без MSAA)"},cascades:K({count:{type:"integer",minimum:1,maximum:4},size:{type:"integer",enum:[512,1024,2048,4096]}}),skyFace:{type:"integer",enum:[512,1024,2048],description:"сторона грани кубкарты Млечного Пути"},stars:{type:"integer",minimum:100,maximum:2e5,description:"сколько ярких звёзд рисуется"},rocks:{type:"integer",minimum:0,maximum:2e5,description:"потолок камней рассыпки (этап 4)"},parallax:{type:"boolean"},detail:{type:"integer",minimum:0,maximum:3,description:"сколько масштабов детали грунта (этап 3): 3 - щебень, камни, выходы"},prepass:{type:"boolean",description:"проход глубины для астероида и камней (двойники удваивают вершины)"},voidFlow:{type:"integer",minimum:0,maximum:2e4,description:"частиц края Пятна «поток»"},shadowBake:{type:"integer",enum:[1024,2048,4096],description:"сторона запечённой карты тени астероида с камнями (этап 4)"},budget:K({calls:{type:"integer",minimum:10,maximum:5e3},triangles:{type:"integer",minimum:1e4,maximum:2e7},textureMB:f(8,2048),firstLoadMB:f(.5,100)})}),Ye=K({key:f(.005,2,"целевая средняя яркость кадра после экспозиции"),min:f(.02,8),max:f(.05,16),floor:f(1e-5,1,"пол замера: точки темнее весят как эта яркость (чёрное небо не тянет экспозицию к потолку)"),hi:f(.1,1e9,"потолок яркости ярчайшей ячейки кадра после экспозиции: освещённое в кадре неба не выгорает")});({...K({id:{type:"string",pattern:"^[a-z0-9][a-z0-9_-]{1,31}$"},schema:{const:1},episode:{type:"string",enum:["veresk9"]},mapVersion:{type:"string",pattern:"^[0-9a-f]{8}$",description:"версия карты эпизода (traces_zones.js MAP_V): ворота 8"},sun:K({axis:f(-1,1,"доля направления на Солнце вдоль оси кольца (ext_data.js SUN_AX.axis)"),plane:f(-180,180,"угол в плоскости обода, градусы (SUN_AX.plane)"),diameterDeg:f(.05,2,"угловой размер диска"),irradiance:f(.1,100,"освещённость от Солнца, единицы сцены"),color:le(.5,1.2)}),sky:K({background:{type:"string",pattern:"^[a-z0-9_]+$",description:"ассет кубкарты фона"},stars:{type:"string",pattern:"^[a-z0-9_]+$",description:"ассет звёздного каталога"},spotLonDeg:f(0,360,"галактическая долгота, на которую ложится Пятно (плоскость Галактики = полоса BAND_POLE)"),bgGain:f(0,50,"яркость фона, единицы сцены на единицу файла"),starGain:f(0,1e6,"поток звезды нулевой величины, единицы сцены"),starMinPx:f(1,4,"наименьший размер звезды, пикселей"),starMaxMag:f(2,10,"звёзды слабее не рисуются"),starSat:f(0,1,"насыщенность цвета звезды по B−V у ярких (1 - цвет чёрного тела)"),starSatMag:me(-2,10,"величины: до первой цвет в полную starSat, к второй падает до десятой доли"),void:K({dir:le(-1,1,"направление на центр Пятна, мировое (канон - ext_data.js SPOT_DIR)"),radiusDeg:f(1,40,"угловой радиус ядра"),lobe:f(0,1,"неровность края"),ragged:f(0,1,"ширина зоны, где звёзды гаснут по одной"),edge:{type:"string",enum:["none","lens","rim","flow"],description:"вид края: линза, ободок, поток вещества"},edgeK:f(0,3,"сила края"),dust:K({share:f(.01,1,"доля частиц потока (tiers.voidFlow)"),width:f(.05,3,"полоса у кромки, в радиусах Пятна"),k:f(0,10,"яркость, доли потока звезды нулевой величины"),speed:f(.01,2,"скорость, доля скорости потока")},["share","width","k","speed"],"редкая тусклая пыль у края поверх любого вида края (Рен 28.11: линза + пыль)")},["dir","radiusDeg","lobe","ragged","edge","edgeK"],"ПЯТНО (Войд): сюжетный объект неба"),eye:K({exposure:f(0,20,"экспозиция, при которой небо не поднимается (глаз, смотрящий в небо)"),boost:f(1,16,"наибольший подъём неба над светлым грунтом")},["exposure","boost"],"НЕБО ГЛАЗОМ: звёзды и полоса читают экспозицию кадра и поднимаются, когда её прижал освещённый грунт"),satellite:K({dir:le(-1,1,"направление на спутник от окна коридора, мировое"),dist:f(200,2e3,"расстояние, м"),insideGain:f(.01,1,"доля света спутника для взгляда изнутри станции (тонировка стекла окна; глаз раскрыт под тёмный интерьер)")},["dir","dist"],"СПУТНИК (глыба в окне коридора): место на небе. Плейтест 28.11: глыба с терминатором, не силуэт против Солнца")}),exposure:K({inside:Ye,outside:Ye,adaptSec:f(.2,6),center:f(0,1,"вес центра кадра в замере"),maxRate:f(.1,20,"наибольшая скорость глаза, логарифм в секунду (без скачков яркости кадра)"),hotCut:f(10,1e4,"ярче этого - диск Солнца, в потолок не идёт")}),regolith:K({albedo:f(.01,.3,"альбедо грунта, линейное"),rocks:me(.01,.4,"разброс альбедо отдельных камней"),model:{type:"string",enum:["lambert","lommel-seeliger"]},opposition:K({amp:f(0,2),widthDeg:f(.5,30)}),detail:{type:"array",maxItems:3,description:"масштабы детали, мелкий первым (ассеты kind detail; плитка в манифесте)",items:K({id:{type:"string",pattern:"^[a-z0-9_]+$"},k:f(0,3,"сила нормали"),far:f(2,5e3,"дальность, м: дальше масштаб гаснет")})},procedural:{type:"boolean",description:"прежние процедурные слои шейдера эпизода (шумовой рельеф, камни-эллипсоиды, тон, лёд); false - вырезаны при сборке, их даёт деталь"},oldRelief:f(0,1,"доля прежнего рельефа шума и округлых камней шейдера эпизода"),oldTone:f(0,1,"доля прежнего тона крупных пятен"),ice:f(0,1,"доля льда и наледи шейдера эпизода (у груды щебня их нет)"),shadowSoft:f(1,6,"во сколько раз мягче сравнение глубины запечённой тени (кляксы-ступеньки)")}),fill:K({ambient:f(0,.2,"окружающий свет снаружи"),bounce:f(0,.3,"отражённый от грунта"),lamps:f(0,4,"множитель огней станции на породе")}),rocks:K({seed:{type:"integer",minimum:1,maximum:1e9},shapes:{type:"integer",minimum:3,maximum:16,description:"разных форм"},slope:f(-5,-2,"показатель N(>D) ~ D^slope для крупных"),split:f(1,20,"граница законов, м"),fBig:f(0,.1,"доля крупных"),k:f(.3,3,"Вейбулл: форма"),lambda:f(.05,5,"Вейбулл: масштаб, м"),dMin:f(.03,2,"наименьший диаметр, м"),radius:f(20,800,"дуга россыпи вокруг станции, м"),sink:me(0,.8,"утоплен на долю высоты"),minRel:f(0,.05,"не ставить камень мельче этой доли расстояния до игрока"),lod:me(1,1e3,"границы ступеней подробности, м"),lodAng:{type:"array",items:f(1e-4,.2),minItems:3,maxItems:3,description:"угловой радиус камня из камеры (рад): полная ступень, средняя, грубая; мельче последнего - не рисуется"},relodM:f(.2,50,"пересчёт ступеней камней, когда камера ушла дальше, м"),impostorAng:f(0,.05,"камень с угловым радиусом из камеры меньше этого (рад) - импостер (квадрат лицом к камере); 0 - без импостеров"),debrisFrom:f(.5,50,"у камня крупнее - мелочь у основания, м"),debrisPerM:f(0,20,"мелочи на метр диаметра")}),grade:K({outsideTint:le(.8,1.2,"оттенок кадра снаружи (у станции свой по помещениям)"),outsideCool:f(0,1,"доля «холодных теней» последнего прохода снаружи")}),bloom:K({outsideThreshold:f(1,1e3,"порог свечения снаружи, после экспозиции глаза")}),tiers:K(Object.fromEntries(Aa.map(a=>[a,Ca]))),cameras:{type:"array",minItems:1,maxItems:16,items:K({id:{type:"string",pattern:"^[a-z0-9_]+$"},name:{type:"string"},pos:le(-200,200),yaw:f(-7,7),pitch:f(-1.6,1.6),target:le(-200,200),cam:{type:"string",description:"имя камеры CAMERAS (scene.js): кадр «до» в боевой игре"}},["id","name","pos"])}})});function Pa(a){const e=Math.sqrt(1-a.axis*a.axis),t=a.plane*Math.PI/180,i=[-a.axis,e*Math.sin(t),-e*Math.cos(t)],n=Math.hypot(...i);return i.map(o=>o/n)}async function Na(a,{renderer:e,tier:t=null,q:i=null,src:n=null}={}){n&&wa(n);const o=t||Ea({q:i}),u=a.tiers[o],s={def:a,tierName:o,T:u,cube:null,stars:[],detail:[],errors:[],credits:La(),kit:{makePostFor:Ta,attachWorld:za}},r=(c,h,d)=>Promise.race([c,new Promise((p,R)=>setTimeout(()=>R(new Error(`${d}: нет ответа за ${h} с`)),h*1e3))]);try{s.cube=await r(_a(e,a.sky.background,u.skyFace),60,"кубкарта")}catch(c){s.errors.push("фон: "+(c&&c.message||c))}try{s.stars=Jt(await r(Ma(a.sky.stars),30,"звёзды"))}catch(c){s.errors.push("звёзды: "+(c&&c.message||c))}const l=(a.regolith.detail||[]).slice(0,u.detail??0);try{s.detail=await r(Promise.all(l.map(async c=>({...await Da(e,c.id),k:c.k,far:c.far}))),60,"деталь грунта")}catch(c){s.errors.push("деталь: "+(c&&c.message||c)),s.detail=[]}return s}function Ta(a,e,t,i,n){const o=Kt(e,t,i,n);return o.ctl.fxaa=!!a.T.fxaa,o}function za(a,{renderer:e,scene:t,camera:i,sky:n,hemi:o,post:u,prepassScene:s=null,depthMat:r=null}){const{def:l,T:c}=a,h=Pa(l.sun),d=Xt(t,i,{dir:h,irradiance:l.sun.irradiance,color:l.sun.color,cascades:c.cascades.count,size:c.cascades.size}),p=la(n,l,{cube:a.cube,stars:a.stars,tier:c,toSun:d.toSun,eyeTex:u.uniforms.tEye}),R=fa(t,l,Pt,a.detail);let m=null;if(l.rocks&&c.rocks>0){let S=null;t.traverse(y=>{!S&&y.isGroup&&y.name==="asteroid"&&y.userData&&y.userData.lodOf&&(S=y)}),S&&(m=Sa(S,l,c,Tt))}const M=new E(...et.toCenter).negate(),C=new Ae,H=new Ae,W=l.exposure,w=u.ctl;let P=0;if(s&&r&&c.prepass){let S=null;if(t.traverse(y=>{!S&&y.isGroup&&y.name==="asteroid"&&y.userData&&y.userData.lodOf&&(S=y)}),S){S.updateMatrixWorld(!0);for(const y of S.children){if(!y.isMesh||!y.visible)continue;const O=y.isInstancedMesh?new Qe(y.geometry,r,y.count):new pe(y.geometry,r);if(y.isInstancedMesh){if(O.instanceMatrix=y.instanceMatrix,O.count=y.count,y.onBeforeRender){const G=y.onBeforeRender;O.onBeforeRender=(j,x,b)=>{G(j,x,b),O.count=y.count}}}else y.onBeforeRender&&(O.onBeforeRender=y.onBeforeRender);O.matrixAutoUpdate=!1,O.matrix.copy(y.matrixWorld),O.matrixWorld.copy(y.matrixWorld),O.frustumCulled=!1,O.userData.room="outside",s.add(O),P++}}}t.traverse(S=>{S.isInstancedMesh&&/^wkRocks/.test(S.name)&&(S.renderOrder=-10)});let A=!1,B=!1,I=0;const T=p.sat&&p.sat.material&&p.sat.material.uniforms&&p.sat.material.uniforms.uWk?p.sat.material:null,F={rocks:R.length,prepassTwins:P,out:!1,frames:0,scatter:m?m.stat:null},L=t.environmentIntensity;let N=null,_=null;const $=new Z;return{def:l,T:c,sun:d,sky:p,stat:F,post:u,rockMats:R,rocksW:m,tier:a.tierName,errors:a.errors,setExpCap(S){_=S},mutate(S){if(S==="oldalbedo")l.regolith.albedo=.131,Xe(R,l);else if(S==="softsun")l.fill.ambient=.15,l.fill.bounce=.3,Xe(R,l);else if(S==="darkeye")l.exposure.outside.key*=.5,l.exposure.outside.hi*=.5;else if(S==="nostars")p.starU.uGain.value=0;else if(S==="starpx"){const y=.42462845010615713;p.starU.uSigK.value=y/p.starU.uMinSig.value,p.starU.uMinSig.value=y}else if(S==="skyturn")p.setSpotLon((l.sky.spotLonDeg+90)%360);else{if(S==="noaa")return u.ctl.fxaa=!1,"msaa";if(S==="slow")u.ctl.slow=!0;else if(S==="novoid")p.noVoid();else if(S==="satread")B=!0;else if(S==="noimp")l.rocks.impostorAng=0,m&&m.dirty();else if(S==="jumpy")l.exposure.maxRate=1e3,l.exposure.adaptSec=.05,l.exposure.hotCut=1e9,u.ctl.sparse=!0;else return!1}return!0},live(S){A=!!S},pageCanvas:!1,canvasScale(S){if(this.pageCanvas)return S;I||(I=e.getPixelRatio()||S),u.ctl.scale=Math.max(.5,Math.min(1,S/I));const y=e.domElement;return e.getPixelRatio()===I&&y.clientWidth===window.innerWidth&&y.clientHeight===window.innerHeight?null:I},frame(S,y,O,G,j,x){const b=x&&!A;F.frames++,G!==N&&(G&&d.adopt(t),d.set(G),N=G,F.out=G,w.eyeReset=w.eyeReset||b),G?(C.setRGB(...l.sun.color).multiplyScalar(l.sun.irradiance*l.fill.bounce),H.setRGB(1,1,1).multiplyScalar(l.sun.irradiance*l.fill.ambient),o.color.copy(H),o.groundColor.copy(C),o.intensity=1,o.position.copy(M),t.environmentIntensity=.012,w.bloomFrom=l.bloom.outsideThreshold,u.uniforms.uTint.value.set(...l.grade.outsideTint),u.uniforms.uCool.value=l.grade.outsideCool):(w.bloomFrom=.95,t.environmentIntensity=L,u.uniforms.uCool.value=1);const k=G?W.outside:W.inside;w.key=[k.key,k.min,G&&_!==null?Math.max(k.min,Math.min(k.max,_)):k.max],w.floor=k.floor,w.center=W.center,w.hi=k.hi,w.hotCut=W.hotCut,w.maxStep=W.maxRate*Math.max(0,j),w.k=b?1:1-Math.exp(-Math.max(0,j)/W.adaptSec),b&&(w.eyeReset=!0),d.update(),e.getDrawingBufferSize($);const g=l.sky.satellite&&l.sky.satellite.insideGain,D=B?p.sat&&p.sat.material:T;D&&g&&(B||D.uniforms.uWk)&&(D.uniforms.uWk.value.z=l.sun.irradiance/Math.PI*(G?1:g)),p.update(i,$.y,y&&y.t||0),m&&G&&m.relod(i)}}}export{za as attachWorld,ne as budget,Ta as makePostFor,Ea as pickTier,Na as prepareWorld};
