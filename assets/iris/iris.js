/* Iris — the landing pupil. Pratibha Devi · Portfolio 2027.

   A huge, soft iris that fills the screen, drawn in living lines: grey and ink fibres that
   never stop breathing and jiggling, warm gold streaks around the collarette, tiny twinkles,
   and a hole in the middle that opens like a camera shutter. The hole is truly transparent,
   so whatever sits behind the canvas (the other world) is seen through it.

   Usage
     const iris = Iris.mount(canvas);
     iris.set({ open: .3, fade: 1, zoom: 1, center: [0, 0] });
       open   hole radius, in half-screen units (0 = shut, ~.3 = peek, 3 = past the corners)
       fade   1 = iris visible … 0 = gone
       zoom   1 = at rest, >1 = pushing in                                                     */
(function (global) {
  'use strict';

  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  const FRAG = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2  uRes, uCenter;
uniform float uTime, uOpen, uFade, uZoom, uSeed;
#define PI  3.14159265
#define TAU 6.2831853

float h1(float x){ return fract(sin(x * 91.17 + uSeed * 13.1) * 43758.55); }
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21) + uSeed); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * n2(p); p = p * 2.03 + 7.1; a *= .5; } return s; }

/* anti-aliased stroke centred on the integers of x; fw = pixel footprint of x, w = half width in px */
float stroke(float x, float fw, float w){
  float d = abs(fract(x + .5) - .5) / fw;
  return (1. - smoothstep(w - .9, w + .9, d)) * smoothstep(.55, .2, fw);
}

void main(){
  float m  = min(uRes.x, uRes.y);
  vec2  uv = (gl_FragCoord.xy - .5 * uRes) / (.5 * m);
  float px = 2. / m / uZoom;                       // one pixel, in iris units
  vec2  p  = uv / uZoom - uCenter;
  float r  = max(length(p), 1e-4), a = atan(p.y, p.x);
  vec2  dir = p / r;
  float t  = uTime;
  float R  = max(length(uRes / m) / uZoom + length(uCenter), 1.2) * 1.02;   // reaches every corner

  /* ---- the shutter: a 7-blade aperture that turns as it opens ---- */
  float rh = uOpen;
  float nb = 7., tw = uOpen * 2.4 + t * .035;
  float sa = mod(a - tw, TAU / nb) - PI / nb;
  float poly = cos(PI / nb) / cos(sa);
  float edge = rh * mix(1., poly, .22) * (1. + .016 * sin(3. * a + t * 1.1) + .01 * sin(5. * a - t * .8));
  float d = r - edge;                              // > 0 : on the iris
  float s = clamp(d / max(R - edge, .001), 0., 1.);   // 0 at the hole … 1 at the corners
  float near = 1. - smoothstep(0., .5, s);

  /* ---- living warp: the fibres sway and breathe in a loop ---- */
  float lr = log(r + .02);
  vec2  q  = dir * (1.7 + s * 1.4);
  float wob = (fbm(q * 1.2 + vec2(t * .09, -t * .06)) - .5) * .42
            + .04  * sin(lr * 7. - t * .9 + 2. * a)
            + .025 * sin(lr * 13. + t * .7 - 3. * a);
  float ang = a + wob * .5 + .3 * s * s + tw * .2;     // a gentle spiral as they leave the well
  float fpx = px / r;

  /* ---- relief: fibres are ridges on a funnel that sinks into the hole ---- */
  float h = 0., ridgeHi = 0., fid = 0.;
  float N1 = 120., N2 = 260., N3 = 54.;
  float x1 = ang * N1 / TAU, x2 = ang * N2 / TAU + .37, x3 = ang * N3 / TAU + .11;
  float i1 = floor(x1 + .5), i2 = floor(x2 + .5), i3 = floor(x3 + .5);
  float f1 = abs(fract(x1 + .5) - .5) * 2., f2 = abs(fract(x2 + .5) - .5) * 2., f3 = abs(fract(x3 + .5) - .5) * 2.;
  float w1 = .55 + .45 * h1(i1), w3 = .5 + .5 * h1(i3 + 40.);
  float len1 = .35 + .65 * h1(i1 + 7.), len2 = .2 + .6 * h1(i2 + 3.);
  float aa1 = smoothstep(.6, .25, N1 / TAU * fpx), aa2 = smoothstep(.6, .25, N2 / TAU * fpx), aa3 = smoothstep(.6, .25, N3 / TAU * fpx);
  float r1 = pow(clamp(1. - f1 / w1, 0., 1.), 1.6) * smoothstep(len1, len1 - .25, s) * aa1;
  float r2 = pow(clamp(1. - f2 / .6, 0., 1.), 1.4) * smoothstep(len2, len2 - .2, s) * aa2;
  float r3 = pow(clamp(1. - f3 / w3, 0., 1.), 2.2) * smoothstep(.95, .5, s) * aa3;        // thick bundles
  h = r1 * .55 + r2 * .25 + r3 * .9;
  ridgeHi = max(r1, max(r2 * .7, r3));
  float valley = (1. - smoothstep(0., .25, r1 + r2 + r3)) * aa1;
  float hz = h * .02 - near * near * .08;                    // the well
  vec3  nrm = normalize(vec3(-dFdx(hz), -dFdy(hz), px * 1.4));
  vec3  L = normalize(vec3(-.55, .6, .6));
  float dif = clamp(dot(nrm, L), 0., 1.);
  float spec = pow(clamp(dot(reflect(-L, nrm), vec3(0, 0, 1)), 0., 1.), 22.);

  /* ---- colour: black well, molten amber, honey gold, dark limbus ---- */
  vec3 black = vec3(.02, .012, .008);
  vec3 ember = vec3(.55, .2, .03);
  vec3 amber = vec3(1., .62, .14);
  vec3 gold  = vec3(.98, .78, .34);
  vec3 honey = vec3(.62, .4, .14);
  vec3 umber = vec3(.16, .09, .04);
  vec3 cream = vec3(1., .94, .78);
  vec3 col = mix(ember, amber, smoothstep(.0, .07, s));
  col = mix(col, gold,  smoothstep(.1, .26, s));
  col = mix(col, honey, smoothstep(.24, .42, s));
  col = mix(col, umber, smoothstep(.42, .72, s));
  col = mix(col, black, smoothstep(.72, 1., s));
  float patch = fbm(dir * 2.6 + vec2(s * 3., t * .04));
  col *= .7 + .55 * patch;                                   // warm, uneven pigment
  // fibres catch the light; the gaps fall into shadow
  col = mix(col, col * .1, valley * .82);
  col = mix(col, gold * (.3 + .85 * dif) * (1.15 - .6 * s), ridgeHi * .5);
  col += cream * spec * ridgeHi * .5;

  /* ---- shine: soft light pulses travel along the fibres, forever ---- */
  float pulse = pow(.5 + .5 * sin(lr * 9. - t * 1.5 + h1(i1 + 11.) * 6.283), 14.) * r1
              + pow(.5 + .5 * sin(lr * 6. + t * 1.1 + h1(i3 + 5.) * 6.283), 10.) * r3 * .8;
  col += mix(gold, cream, .45) * pulse * (.6 - .4 * s);

  /* ---- collarette: a glowing, zig-zag ring of molten gold ---- */
  float rc = edge + (.17 + .5 * rh) * (1. + .05 * sin(9. * a + t * .7) + .03 * sin(17. * a - t * 1.1));
  float cr = (r - rc) / px;
  col = mix(col, umber, exp(-cr * cr / 10.) * .55);
  col += amber * exp(-pow((r - rc + .035) / .05, 2.)) * .55;
  col += gold * exp(-pow((r - rc - .06) / .09, 2.)) * .25;

  /* ---- crypts: dark lens-shaped hollows with golden lips ---- */
  vec2 cg = vec2(ang * 20. / TAU, lr * 3.2 - t * .015);
  vec2 ci = floor(cg), cf = fract(cg) - .5;
  float ch = h2(ci + 3.7);
  float cd = length(cf * vec2(1.6, .8));
  float crypt = smoothstep(.27, .1, cd) * step(.62, ch) * smoothstep(.05, .14, s) * smoothstep(.62, .3, s);
  col = mix(col, black, crypt * .9);
  col += amber * smoothstep(.3, .26, cd) * smoothstep(.2, .26, cd) * step(.62, ch) * smoothstep(.05, .14, s) * smoothstep(.62, .3, s) * .45;

  /* ---- blade seams of the shutter, thin golden edges near the hole ---- */
  float bx = (a - tw + 1.1 * log(r / max(edge, .001))) * nb / TAU;
  col = mix(col, black, stroke(bx, nb / TAU * fpx * 1.5, 1.5) * (1. - smoothstep(0., .14, s)) * .6);
  col += gold * stroke(bx + .012, nb / TAU * fpx * 1.5, .9) * (1. - smoothstep(0., .14, s)) * .35;

  /* ---- pupillary ruff: a dark, crinkled rim lit from inside ---- */
  float ruff = edge + px * (9. + 2. * sin(a * 28. + t * 1.4) + 1.1 * sin(a * 47. - t)) * (1. + min(rh, .5) * .5);
  col = mix(col, black, (1. - smoothstep(ruff - px * 4., ruff + px * 5., r)) * .95);
  col += amber * exp(-pow((r - ruff - px * 6.) / (px * 10.), 2.)) * .7;

  /* ---- particles: shining gold dust drifting and spiralling into the well ---- */
  vec3 dust = vec3(0.);
  for (int k = 0; k < 2; k++){
    float fk = float(k);
    float NA = 70. + 50. * fk;
    vec2 g = vec2((a + t * (.03 + .02 * fk)) * NA / TAU, lr * (7. + 4. * fk) + t * (.22 + .1 * fk));
    vec2 gi = floor(g), gf = fract(g) - .5;
    float gh = h2(gi + 17.1 * fk);
    vec2 o = vec2(h2(gi + 1.3), h2(gi + 2.9)) - .5;
    vec2 dd = (gf - o * .6) * vec2(r * TAU / NA, 1. / (7. + 4. * fk) * r) / px;   // in pixels
    float dist = length(dd);
    float tw2 = pow(.5 + .5 * sin(t * (1.3 + gh * 2.) + gh * 40.), 6.) * step(.72, gh);
    float sz = 1.4 + 1.8 * h2(gi + 9.);
    float core = exp(-dist * dist / (sz * sz));
    float halo = exp(-dist / (sz * 5.)) * .35;
    float flare = (exp(-abs(dd.x) / 1.2) * exp(-abs(dd.y) / (sz * 6.)) + exp(-abs(dd.y) / 1.2) * exp(-abs(dd.x) / (sz * 6.))) * .5;
    dust += mix(gold, cream, .5 + .5 * h2(gi + 4.)) * (core + halo + flare) * tw2 * smoothstep(.0, .05, s) * (1. - .5 * s);
  }
  col += dust;

  /* ---- cornea: a glassy catchlight and a slow sheen over everything ---- */
  vec2 cl = (uv - vec2(-.55, .42)) * vec2(1., 1.6);
  float catchL = smoothstep(.2, .05, length(cl) - .1) * (1. - smoothstep(-.02, .02, cl.y + .06 * cl.x * cl.x - .0));
  col = mix(col, vec3(1.), catchL * .22);
  float sheen = exp(-pow((dot(uv, normalize(vec2(1., .5))) - .9 * sin(t * .18)) / .35, 2.));
  col += cream * sheen * .05;
  col = mix(col, col * .55, smoothstep(.65, 1.05, length(uv) / length(uRes / m)) * .6);   // mysterious vignette

  /* ---- alpha: solid iris; a see-through hole with an inner shadow and a glowing lip ---- */
  float aa = px * 1.5;
  float inside = 1. - smoothstep(-aa, aa, d);
  float shade = smoothstep(-.08 - min(rh, .6) * .1, 0., d) * .55;
  float lip = exp(-pow(d / (px * 10. + .012), 2.)) * inside;
  vec4 o = mix(vec4(col, 1.), vec4(black * shade, shade), inside);
  o.a *= uFade;
  vec3 pm = o.rgb * o.a + amber * lip * .55 * uFade;          // additive glow spills into the hole
  gl_FragColor = vec4(pm, o.a);
}`;

  function compile(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  }

  function mount(canvas, opts = {}) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!opts.preserve })
            || canvas.getContext('experimental-webgl');
    if (!gl || !gl.getExtension('OES_standard_derivatives')) {
      canvas.classList.add('iris--fallback');
      return { ok: false, set() {}, destroy() {} };
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.clearColor(0, 0, 0, 0);
    const U = {};
    ['uRes', 'uTime', 'uOpen', 'uFade', 'uZoom', 'uSeed', 'uCenter'].forEach(k => U[k] = gl.getUniformLocation(prog, k));

    const st = Object.assign({ open: 0, fade: 1, zoom: 1, center: [0, 0], quality: 1, seed: .37 }, opts);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches || opts.still;
    let raf = 0, visible = true, scale = 1, slow = 0;
    const t0 = performance.now();

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5) * st.quality * scale;
      const w = Math.max(2, Math.round(canvas.clientWidth * dpr)), h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    }
    function frame(now) {
      raf = 0;
      if (st.fade <= .001) { gl.clear(gl.COLOR_BUFFER_BIT); return; }
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform1f(U.uTime, 4 + (now - t0) / 1000);
      gl.uniform1f(U.uOpen, st.open);
      gl.uniform1f(U.uFade, st.fade);
      gl.uniform1f(U.uZoom, st.zoom);
      gl.uniform1f(U.uSeed, st.seed);
      gl.uniform2f(U.uCenter, st.center[0], st.center[1]);
      const s = performance.now();
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (performance.now() - s > 14) { if (++slow > 20 && scale > .5) { scale -= .1; slow = 0; resize(); } } else slow = 0;
      if (!still && visible) raf = requestAnimationFrame(frame);
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); });
    io.observe(canvas);
    resize(); kick();

    return {
      ok: true,
      set(o) { Object.assign(st, o); if ('quality' in o) resize(); kick(); },
      get state() { return { ...st }; },
      destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); }
    };
  }

  global.Iris = { mount };
})(window);
