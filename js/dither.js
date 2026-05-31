/**
 * Dither — pure WebGL1 (zero dependencies, no CDN, no ES modules)
 * Brand: Orange wave (#FF5600) + Bayer 8x8 dithering + mouse interaction.
 */
(function () {
  var container = document.getElementById('hero-dither');
  if (!container) {
    console.warn('[dither] Container #hero-dither not found');
    return;
  }

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Props (brand-tuned) ---
  var WAVE_SPEED = 0.04;
  var WAVE_FREQUENCY = 3.0;
  var WAVE_AMPLITUDE = 0.3;
  var WAVE_COLOR = [1.0, 0.337, 0.0]; // #FF5600
  var COLOR_NUM = 4.0;
  var PIXEL_SIZE = 2.0;
  var MOUSE_RADIUS = 0.5;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);

  // --- Create canvas ---
  var canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.cursor = 'crosshair';

  var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) {
    console.warn('[dither] WebGL not available, using CSS fallback');
    container.classList.add('dither-fallback');
    return;
  }
  container.appendChild(canvas);
  console.log('[dither] WebGL context created');

  // --- Shaders ---
  var vertexSrc =
    'attribute vec2 position;' +
    'void main() { gl_Position = vec4(position, 0.0, 1.0); }';

  var fragmentSrc = [
    'precision highp float;',
    'uniform vec2 resolution;',
    'uniform float time;',
    'uniform float waveSpeed;',
    'uniform float waveFrequency;',
    'uniform float waveAmplitude;',
    'uniform vec3 waveColor;',
    'uniform vec2 mousePos;',
    'uniform int enableMouseInteraction;',
    'uniform float mouseRadius;',
    'uniform float colorNum;',
    'uniform float pixelSize;',
    '',
    'vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }',
    'vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }',
    'vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }',
    'vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }',
    '',
    'float cnoise(vec2 P) {',
    '  vec4 Pi = floor(P.xyxy) + vec4(0.0,0.0,1.0,1.0);',
    '  vec4 Pf = fract(P.xyxy) - vec4(0.0,0.0,1.0,1.0);',
    '  Pi = mod289(Pi);',
    '  vec4 ix = Pi.xzxz;',
    '  vec4 iy = Pi.yyww;',
    '  vec4 fx = Pf.xzxz;',
    '  vec4 fy = Pf.yyww;',
    '  vec4 i = permute(permute(ix) + iy);',
    '  vec4 gx = fract(i * (1.0/41.0)) * 2.0 - 1.0;',
    '  vec4 gy = abs(gx) - 0.5;',
    '  vec4 tx = floor(gx + 0.5);',
    '  gx = gx - tx;',
    '  vec2 g00 = vec2(gx.x, gy.x);',
    '  vec2 g10 = vec2(gx.y, gy.y);',
    '  vec2 g01 = vec2(gx.z, gy.z);',
    '  vec2 g11 = vec2(gx.w, gy.w);',
    '  vec4 norm = taylorInvSqrt(vec4(dot(g00,g00), dot(g01,g01), dot(g10,g10), dot(g11,g11)));',
    '  g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;',
    '  float n00 = dot(g00, vec2(fx.x, fy.x));',
    '  float n10 = dot(g10, vec2(fx.y, fy.y));',
    '  float n01 = dot(g01, vec2(fx.z, fy.z));',
    '  float n11 = dot(g11, vec2(fx.w, fy.w));',
    '  vec2 fade_xy = fade(Pf.xy);',
    '  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);',
    '  return 2.3 * mix(n_x.x, n_x.y, fade_xy.y);',
    '}',
    '',
    'float fbm(vec2 p) {',
    '  float value = 0.0;',
    '  float amp = 1.0;',
    '  float freq = waveFrequency;',
    '  for (int i = 0; i < 4; i++) {',
    '    value += amp * abs(cnoise(p));',
    '    p *= freq;',
    '    amp *= waveAmplitude;',
    '  }',
    '  return value;',
    '}',
    '',
    'float pattern(vec2 p) {',
    '  vec2 p2 = p - time * waveSpeed;',
    '  return fbm(p + fbm(p2));',
    '}',
    '',
    'float Bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }',
    'float Bayer4(vec2 a) { return Bayer2(0.5 * a) * 0.25 + Bayer2(a); }',
    'float Bayer8(vec2 a) { return Bayer4(0.5 * a) * 0.25 + Bayer2(a); }',
    '',
    'void main() {',
    '  vec2 pixelCoord = floor(gl_FragCoord.xy / pixelSize) * pixelSize;',
    '  vec2 uv = pixelCoord / resolution.xy;',
    '  uv -= 0.5;',
    '  uv.x *= resolution.x / resolution.y;',
    '  float f = pattern(uv);',
    '  if (enableMouseInteraction == 1) {',
    '    vec2 mouseNDC = (mousePos / resolution - 0.5) * vec2(1.0, -1.0);',
    '    mouseNDC.x *= resolution.x / resolution.y;',
    '    float dist = length(uv - mouseNDC);',
    '    float effect = 1.0 - smoothstep(0.0, mouseRadius, dist);',
    '    f -= 0.5 * effect;',
    '  }',
    '  vec3 col = mix(vec3(0.03, 0.05, 0.10), waveColor, f);',
    '  float threshold = Bayer8(gl_FragCoord.xy / pixelSize) - 0.5;',
    '  float stepv = 1.0 / (colorNum - 1.0);',
    '  col += threshold * stepv;',
    '  col = clamp(col, 0.0, 1.0);',
    '  col = floor(col * (colorNum - 1.0) + 0.5) / (colorNum - 1.0);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  // --- Compile helpers ---
  function compileShader(type, src) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('[dither] Shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  var vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
  var fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vs || !fs) {
    console.warn('[dither] Shader compile failed, using CSS fallback');
    container.classList.add('dither-fallback');
    if (canvas.parentElement === container) container.removeChild(canvas);
    return;
  }

  var program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('[dither] Program link error:', gl.getProgramInfoLog(program));
    container.classList.add('dither-fallback');
    if (canvas.parentElement === container) container.removeChild(canvas);
    return;
  }
  gl.useProgram(program);
  console.log('[dither] Shader compiled & linked OK');

  // --- Fullscreen triangle ---
  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var posLoc = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  // --- Uniform locations ---
  var u = {
    resolution: gl.getUniformLocation(program, 'resolution'),
    time: gl.getUniformLocation(program, 'time'),
    waveSpeed: gl.getUniformLocation(program, 'waveSpeed'),
    waveFrequency: gl.getUniformLocation(program, 'waveFrequency'),
    waveAmplitude: gl.getUniformLocation(program, 'waveAmplitude'),
    waveColor: gl.getUniformLocation(program, 'waveColor'),
    mousePos: gl.getUniformLocation(program, 'mousePos'),
    enableMouseInteraction: gl.getUniformLocation(program, 'enableMouseInteraction'),
    mouseRadius: gl.getUniformLocation(program, 'mouseRadius'),
    colorNum: gl.getUniformLocation(program, 'colorNum'),
    pixelSize: gl.getUniformLocation(program, 'pixelSize')
  };

  // Set static uniforms
  gl.uniform1f(u.waveSpeed, WAVE_SPEED);
  gl.uniform1f(u.waveFrequency, WAVE_FREQUENCY);
  gl.uniform1f(u.waveAmplitude, WAVE_AMPLITUDE);
  gl.uniform3fv(u.waveColor, WAVE_COLOR);
  gl.uniform1i(u.enableMouseInteraction, 1);
  gl.uniform1f(u.mouseRadius, MOUSE_RADIUS);
  gl.uniform1f(u.colorNum, COLOR_NUM);

  var mouseX = 0, mouseY = 0;

  // --- Resize ---
  function resize() {
    var w = container.clientWidth || window.innerWidth;
    var h = container.clientHeight || 400;
    canvas.width = Math.floor(w * DPR);
    canvas.height = Math.floor(h * DPR);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.resolution, canvas.width, canvas.height);
    gl.uniform1f(u.pixelSize, PIXEL_SIZE * DPR);
  }
  var ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // --- Mouse ---
  function onPointerMove(e) {
    var rect = canvas.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) * DPR;
    mouseY = (e.clientY - rect.top) * DPR;
  }
  canvas.addEventListener('pointermove', onPointerMove);

  // --- Loop ---
  var raf, destroyed = false;
  var start = performance.now();
  function loop() {
    if (destroyed) return;
    raf = requestAnimationFrame(loop);
    if (!prefersReducedMotion) {
      gl.uniform1f(u.time, (performance.now() - start) * 0.001);
    }
    gl.uniform2f(u.mousePos, mouseX, mouseY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  raf = requestAnimationFrame(loop);

  // --- Cleanup ---
  window.addEventListener('pagehide', function () {
    destroyed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    canvas.removeEventListener('pointermove', onPointerMove);
  }, { once: true });

  console.log('[dither] Running (pure WebGL)', { waveColor: WAVE_COLOR, colorNum: COLOR_NUM, dpr: DPR });
})();
