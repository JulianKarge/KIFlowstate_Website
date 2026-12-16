/* One breaking wave: a baked cross-section, swept along the crest in the vertex
   shader. Horizon, breaker and shore are a single sheet.
   This file is loaded twice: the page measures and listens, a worker started
   from the same file compiles and draws, so the water can never hold up
   scrolling. Without worker support the page draws it itself. */
const page = typeof document === 'object';
const presets = {
  swell: { curl: 1, height: 1, speed: 1 },
  calm: { curl: 0.3, height: 0.72, speed: 0.7 },
  classic: null,
};
const hero = page && document.querySelector('.hero');
const wanted = new URLSearchParams(location.search).get('wave');
const preset = page && presets[Object.hasOwn(presets, wanted) ? wanted : hero?.dataset.wave];

// Rows, columns, pixel budget
const tiers = { high: [0.6, 72, 5.2e5], medium: [0.55, 64, 3.5e5], phone: [0.5, 48, 2.2e5] };

// Control points (z, y) at four stages of the curl, light and shade per point.
const BACK = [-3,0, -2.2,.06, -1.5,.24, -.9,.55];
const STAGES = [
  [-.4,.86, -.12,.98, 0,1, .06,.995, .12,.98, .2,.94, .3,.87, .42,.76, .56,.6, .74,.4, .95,.2, 1.25,.05, 1.7,-.01],
  [-.4,.85, -.1,.98, .05,1, .15,.985, .23,.94, .24,.9, .22,.82, .2,.68, .24,.5, .36,.3, .6,.1, 1,-.02, 1.6,-.03],
  [-.4,.86, -.05,.99, .18,1, .4,.93, .54,.79, .48,.8, .34,.85, .1,.8, -.02,.56, .02,.3, .22,.06, .65,-.07, 1.4,-.05],
  [-.42,.87, -.05,1, .36,.98, .74,.78, .95,.38, .87,.44, .6,.76, .15,.85, -.18,.66, -.22,.36, -.02,.1, .45,-.08, 1.3,-.05],
].map(stage => BACK.concat(stage));
const GLOW = [0,0,.02,.1,.3,.55,.68,.8,1,.9,.62,.5,.46,.34,.16,.03,0];
const SHADE = [0,0,0,0,0,0,0,0,.05,.5,.9,.85,.6,.36,.15,.03,0];
const STEPS = [2,2,2,3,4,4,5,6,6,5,4,4,4,4,4,4];
const TIP = 8, LEVELS = 40, DEPTH = 3;

const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
// Catmull-Rom
function spline(list, u, o) {
  const last = list.length / 2 - 1, i = clamp(Math.floor(u), 0, last - 1), f = u - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map(n => list[clamp(i + n, 0, last) * 2 + o]);
  return b + 0.5 * f * (c - a + f * (2*a - 5*b + 4*c - d + f * (3*(b - c) + d - a)));
}

// One row per curl level: z, y, distance to the lip, light and shade.
function bakeSection(density) {
  const [far, near, ...counts] = [9, 8, ...STEPS].map(n => Math.round(n * density));
  const steps = counts.flatMap((m, i) => Array.from({ length: m }, (_, j) => i + j / m)).concat(16);
  const tip = far + steps.indexOf(TIP);
  const rows = far + steps.length + near;
  const data = new Float32Array(rows * LEVELS * 4);
  const points = STAGES[0].map((_, n) => STAGES.flatMap(stage => [stage[n], 0]));
  for (let l = 0; l < LEVELS; l++) {
    const list = points.map(stages => spline(stages, l / (LEVELS - 1) * 3, 0));
    const line = [];
    for (let i = 0; i < far; i++) line.push([-3 - 66 * (1 - i / far) ** 3.2, 0, 0]);
    for (const u of steps) {
      const i = Math.min(15, Math.floor(u));
      const at = key => key[i] + (key[i + 1] - key[i]) * (u - i);
      line.push([spline(list, u, 0), spline(list, u, 1), Math.round(at(GLOW) * 99) + at(SHADE)]);
    }
    const [end] = line.at(-1);
    for (let i = 1; i <= near; i++) line.push([end + (DEPTH - 0.45 - end) * (i / near) ** 0.8, -0.05, 0]);
    let arc = 0;
    const arcs = line.map(([z, y], r) => r && (arc += Math.hypot(z - line[r - 1][0], y - line[r - 1][1])));
    line.forEach(([z, y, tone], r) => data.set([z, y, arcs[r] - arcs[tip], tone], (l * rows + r) * 4));
  }
  return { data, rows };
}

const common = `
precision highp float;
precision highp sampler2D;
uniform float unit;
uniform vec3 now; // time, travel, pointer
uniform vec4 lens; // vanishing point, horizon, focal length
uniform vec4 form; // curl from, to, calm height, strength
uniform vec4 rise; // swell from, to, height at the copy, extra
uniform vec3 free; // copy edge, extra from, to
#define t now.x
#define roll now.y
// smoothstep, also downwards
float ramp(float a, float b, float x) {
  x = clamp((x - a) / (b - a), 0., 1.);
  return x * x * (3. - 2. * x);
}
`;

const waterVertex = common + `
uniform sampler2D table;
out vec3 world, normal, side;
out vec4 tone; // distance to the lip, light, shade, curl
vec4 cell(int x, int y) { return texelFetch(table, ivec2(x, y), 0); }
vec3 surface(float x, int row) {
  float s = x + roll + .1 * sin(t * .21 + x * .9);
  float c = ramp(form.x, form.y, s) * form.w;
  float y = c * float(LEVELS - 1);
  int i = min(int(y), LEVELS - 2);
  y -= float(i);
  vec4 a = mix(cell(row, i), cell(row, i + 1), y);
  tone = vec4(a.z, floor(a.w) / 99., fract(a.w), c);
  // Stay below the copy, tower up beside it.
  float h = mix(rise.z, 1., ramp(free.x, rise.y, x)) + rise.w * ramp(free.y, free.z, x);
  h = mix(form.z, h, ramp(rise.x, rise.y, x + roll));
  h *= 1. + .035 * sin(x * 1.7 - t * .31) + .02 * sin(x * 3.9 + t * .43);
  h += form.w * .04 * exp(-2. * (x - now.z) * (x - now.z));
  // Swells on open water only.
  float z = a.x;
  y = a.y * h + (1. - .85 * ramp(.02, .5, a.y)) * ramp(2.6, .2, z)
    * (.055 * sin(x * .8 + z * 1.9 - t * .42) + .035 * sin(x * 1.9 - z * 2.7 - t * .6));
  return vec3(x, y, z + .1 * sin(x * .75 + t * .12) + .04 * sin(x * 2.1 - t * .2));
}
void main() {
  int row = gl_VertexID % ROWS;
  float u = float(gl_VertexID / ROWS) / float(COLS - 1) * 2.6 - 1.14;
  float x = (u - lens.x) / lens.z * (DEPTH - cell(row, LEVELS / 2).x);
  normal = surface(x, min(row + 1, ROWS - 1)) - surface(x, max(row - 1, 0));
  side = surface(x + .07, row);
  world = surface(x, row);
  side = normalize(side - world);
  normal = cross(normal, side);
  float d = max(DEPTH - world.z, .05);
  gl_Position = vec4(lens.xy * d + lens.zw * vec2(world.x, world.y - EYE), d - .4, d);
}`;

const waterFragment = common + `
uniform sampler2D noise;
uniform vec3 deep, body, glow, high, left, right, foam, page;
uniform vec3 shore; // base, swing, wave length in px
in vec3 world, normal, side;
in vec4 tone;
out vec4 color;
vec2 fx, fy;
float web(vec2 p, vec2 k) { return textureGrad(noise, p * k, fx * k, fy * k).a; }
void main() {
  vec2 px = gl_FragCoord.xy / unit;
#ifndef DEEP
  float s = px.x / shore.z;
  float g = (px.y - shore.x) / shore.y - .5 * sin(s * 1.1 + .6 - t * .11) - .28 * sin(s * 2.3 + t * .16)
    - .1 * sin(s * 5.3 - t * .23);
  if (g < -.14) {
    color = vec4(page, 1.);
    return;
  }
#endif
  float lip = tone.x, dist = DEPTH - world.z;
  float on = ramp(.12, .6, tone.w);
  float hollow = tone.z * on;
  // Water runs up the face and out through the lip.
  vec2 flow = vec2(world.x + lip * .1 * tone.w, lip + t * .085);
  vec3 a = texture(noise, flow * vec2(.62, .5)).rgb - .5;
#ifndef PHONE
  a.gb += (texture(noise, flow.yx * vec2(1.9, 1.6) + .3).bg - .5) * .6;
#endif
  vec3 n = normalize(normal), v = normalize(vec3(-world.x, EYE - world.y, dist));
  float bump = 1.1 * clamp(dot(n, v) * 2.2 + .3, 0., 1.) / (1. + dist * .16);
  n = normalize(n - (side * a.g + cross(side, n) * a.b) * bump);
  n = normalize(n + max(.12 - dot(n, v), 0.) * v);
  float fres = .03 + .6 * pow(1. - clamp(dot(n, v), 0., 1.), 4.);
  vec3 r = reflect(-v, n);

  // Light through the water, in ribs up to the lip.
  float rib = texture(noise, flow * vec2(1.5, .13)).r - .5;
  float lit = tone.y * (.72 + .28 * tone.w) + rib * .5 * ramp(.02, .4, tone.y) + a.r * .12 + .16 * n.y * (1. - tone.z);
  vec3 col = mix(mix(deep, body, ramp(0., .42, lit)), glow, ramp(.34, 1., lit));
  col = mix(col, deep * .72, hollow * .7 * (1. - .6 * tone.y) * ramp(.05, .5, lip));
  col = mix(col, glow, hollow * exp(-abs(lip) * 3.4) * (.5 + rib) * .75);
  col += glow * hollow * max(rib, 0.) * .42 * ramp(1.5, .2, lip);
  vec3 sky = mix(mix(left, right, ramp(-.5, .9, r.x)), high, ramp(0., .75, r.y));
  // Water before the wave mirrors its face.
  sky = mix(sky, mix(deep, body, .55 + a.r), ramp(rise.x, rise.y, world.x + roll) * ramp(.3, .9, lip) * ramp(1., .5, r.y) * .85);
  col = mix(col, mix(sky, body, ramp(.1, -.2, r.y)), fres * (1. - .75 * hollow));
  col = mix(vec3(dot(col, vec3(.3, .59, .11))), col, 1.14);
  col += body * (a.g + a.b) * .3 * ramp(.5, .1, dot(n, v));
  float sun = max(dot(r, vec3(.62, .30, -.725)), 0.);
  col += foam * (pow(sun, 40.) * .14 + pow(sun, 300.) * .3) * (1. - hollow);

  // Foam strands and a frayed lip.
  float alpha = 1. - ramp(10., 50., dist) * .9;
  float edge = exp(-abs(lip) * (lip < 0. ? 4.5 : 9.)) * on;
  fx = dFdx(flow);
  fy = dFdy(flow);
  // Threads of foam drawn up the hollow.
  float pull = on * ramp(2.6, 1.1, lip) * ramp(.15, .5, lip);
  float strand = max(pull, edge) > .02 ? web(flow + a.gb * .03, vec2(2.4, .36)) : 0.;
  if (pull > .02) {
    float thread = strand;
    col = mix(col, glow, ramp(.5, 1., thread) * pull * .32);
    col = mix(col, foam, ramp(.78, 1.12, thread + a.r * .6) * pull * .62);
  }
  if (edge > .02) {
    col = mix(col, foam, ramp(.62, 1.07, strand * .8 + edge * .52) * ramp(.02, .5, edge) * .96);
#ifndef DEEP
    alpha *= 1. - ramp(0., .25, 1. - max(lip * 5., lip * -13.) - web(vec2(world.x, flow.y), vec2(4.5, 1.4)) * 1.25) * on;
#endif
  }
  col = mix(col, left, ramp(3.6, 9., dist) * .7);

#ifdef DEEP
  col = mix(col, page, ramp(shore.y, shore.x, px.y));
#else
  // Shore: foam runs out over the page.
  vec2 wash = world.xz + t * vec2(.006, .015);
  fx = dFdx(wash);
  fy = dFdy(wash);
  if (g < 3.4) {
    float lace = web(wash, vec2(1.5, 1.2)) * .6 + web(wash, vec2(3.7, 2.8)) * .4;
    g += (lace - .5) * .22;
    float thin = exp(-max(g, 0.) * 1.25) * ramp(3.3, 2., g);
    col = mix(col, glow, thin * .55);
    col = mix(col, foam, ramp(.62, .9, lace * .72 + thin * .5) * ramp(.05, .4, thin) * .9);
    col = mix(col, foam, ramp(.16, .03, g));
    col = mix(col, page, ramp(.03, -.02, g));
  }
#endif
  color = vec4(col * alpha, alpha);
}`;

// Drawn once: soft noise, two ripple slopes, a foam web.
const tileVertex = 'void main() { gl_Position = vec4(ivec2(gl_VertexID % 2, gl_VertexID / 2) * 4 - 1, 0, 1); }';
const tileFragment = common + `
out vec4 color;
vec2 hash(vec2 p) {
  return fract(sin(p * mat2(127.1, 311.7, 269.5, 183.3)) * 43758.5);
}
float soft(vec2 p, float n) {
  p = p * n + n;
  vec2 i = floor(p), f = p - i, u = f*f*(3.-2.*f);
  #define G(x, y) dot(hash(mod(i + vec2(x, y), n)) * 2. - 1., f - vec2(x, y))
  return mix(mix(G(0, 0), G(1, 0), u.x), mix(G(0, 1), G(1, 1), u.x), u.y);
}
vec4 octaves(vec2 p, float n) { return vec4(soft(p, n), soft(p, n * 2.), soft(p, n * 4.), soft(p, n * 8.)); }
float cloud(vec2 p, float n) { return dot(octaves(p, n), vec4(1., .52, .27, .2)); }
float ripple(vec2 p) {
  p += .035 * vec2(soft(p, 3.), soft(p + .4, 3.));
  return -1.7 * dot(abs(octaves(p, 5.)), vec4(1., .42, .18, .07));
}
float web(vec2 p, float n) {
  vec2 i = floor(p * n), f = p * n - i;
  float a = 8., b = a;
  for (int k = 0; k < 9; k++) {
    vec2 o = vec2(k % 3, k / 3) - 1.;
    float l = length(o + hash(mod(i + o, n)) - f);
    b = min(b, max(a, l));
    a = min(a, l);
  }
  return 1. - ramp(0., .55, b - a);
}
void main() {
  vec2 p = gl_FragCoord.xy / SIZE, e = vec2(1. / SIZE, 0.);
  vec2 q = p + .05 * vec2(cloud(p, 4.), cloud(p + .37, 4.));
  color = vec4(.5 + .55 * cloud(p, 4.), .5 + (vec2(ripple(p + e.xy), ripple(p + e.yx)) - ripple(p)) * 5.,
    .5 * web(q, 7.) + .4 * web(q + .2, 17.) + .22 * web(q + .6, 37.) + .3 * cloud(p, 6.));
}`;

const light = {
  deep: 0x163f9f, body: 0x2f74ee, glow: 0x7accff, high: 0x2b6fe6, left: 0x2f72ea, right: 0xb4e6ff, foam: 0xf4fbff, page: 0xf8fafc,
};
const dark = {
  deep: 0x0a1f5c, body: 0x1b4dbb, glow: 0x6fb6f7, high: 0x0d2c74, left: 0x163d92, right: 0x6aa9f2, foam: 0xc4dcfa, page: 0x0f1830,
};

// Everything that touches WebGL. Returns a function that takes state changes.
function engine(canvas, options, report) {
  const gl = canvas.getContext('webgl2');
  if (!gl) {
    report('none');
    return;
  }
  const { TEXTURE_2D, TEXTURE_MIN_FILTER, FRAMEBUFFER, NEAREST } = gl;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = info && gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
  const { deviceMemory = 8, hardwareConcurrency = 8, connection } = navigator;
  const { phone } = options;
  const still = connection?.saveData || /swiftshader|llvmpipe|software|basic render/i.test(gpu);
  const weak = still || deviceMemory < 4 || hardwareConcurrency < 4;
  const [density, cols, budget] = tiers[phone ? 'phone' : weak ? 'medium' : 'high'];
  const { data, rows } = bakeSection(density);
  const size = phone ? 256 : 512;
  const head = ['#version 300 es', `ROWS ${rows}`, `COLS ${cols}`, `LEVELS ${LEVELS}`, `SIZE ${size}.`, `DEPTH ${DEPTH}.`,
    'EYE .3', phone ? 'PHONE' : 'FINE', options.deep ? 'DEEP' : 'SHORE'].join('\n#define ') + '\n';
  const state = { box: null, dark: 0, ratio: 1, visible: true, reduced: false, scroll: 0, hand: 0 };
  let set, now, indices;
  let time = 8, travel = 0, handX = 0;
  let ready = false, frame = 0, last = 0, level = 0, late = -40;

  function build() {
    const list = [[tileVertex, tileFragment], [waterVertex, waterFragment]].map(sources => {
      const program = gl.createProgram();
      sources.forEach((source, i) => {
        const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
        gl.shaderSource(shader, head + source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      });
      gl.linkProgram(program);
      return program;
    });
    // Compile without blocking the page.
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const wait = () => {
      const all = key => list.every(p => gl.getProgramParameter(p, key));
      if (gl.isContextLost()) return;
      if (parallel && !all(parallel.COMPLETION_STATUS_KHR)) setTimeout(wait, 30);
      else if (all(gl.LINK_STATUS)) setup(...list);
    };
    wait();
  }

  function setup(tile, program) {
    gl.bindVertexArray(gl.createVertexArray());
    const noise = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(TEXTURE_2D, noise);
    gl.texStorage2D(TEXTURE_2D, Math.log2(size) + 1, gl.RGBA8, size, size);
    gl.bindFramebuffer(FRAMEBUFFER, gl.createFramebuffer());
    gl.framebufferTexture2D(FRAMEBUFFER, gl.COLOR_ATTACHMENT0, TEXTURE_2D, noise, 0);
    gl.viewport(0, 0, size, size);
    gl.useProgram(tile);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(FRAMEBUFFER, null);
    gl.generateMipmap(TEXTURE_2D);
    gl.texParameteri(TEXTURE_2D, TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(TEXTURE_2D, gl.createTexture());
    gl.texImage2D(TEXTURE_2D, 0, gl.RGBA32F, rows, LEVELS, 0, gl.RGBA, gl.FLOAT, data);
    gl.texParameteri(TEXTURE_2D, TEXTURE_MIN_FILTER, NEAREST);
    gl.texParameteri(TEXTURE_2D, gl.TEXTURE_MAG_FILTER, NEAREST);

    // Near to far: early depth, lip blended on top.
    const strips = [];
    for (let r = rows - 1; r--; strips.push(65535)) {
      for (let c = 0; c < cols; c++) strips.push(c * rows + r + 1, c * rows + r);
    }
    indices = strips.length;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(strips), gl.STATIC_DRAW);

    gl.useProgram(program);
    const at = name => gl.getUniformLocation(program, name);
    set = (name, v) => gl[`uniform${v.length}fv`](at(name), v);
    now = at('now');
    gl.uniform1i(at('noise'), 1);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    ready = true;
    layout();
  }

  function layout() {
    if (!ready || !state.box) return;
    const { box, ratio, dark } = state;
    const { width, height } = box;
    const scale = Math.min(ratio, 2, Math.sqrt(budget * 0.6 ** level / width / height));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const colours = options.colours[dark];
    for (const key in colours) set(key, [16, 8, 0].map(bits => (colours[key] >> bits & 255) / 255));
    for (const key of ['lens', 'form', 'rise', 'free', 'shore']) set(key, box[key]);
    set('unit', [scale]);
    draw();
    report('ready');
    run();
  }

  function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(now, time, travel * options.travel, handX);
    gl.drawElements(gl.TRIANGLE_STRIP, indices, gl.UNSIGNED_SHORT, 0);
  }

  function tick(stamp) {
    frame = requestAnimationFrame(tick);
    const pace = Math.abs(state.scroll - travel) > 0.0008 && level < 2 ? 16.7 : 33.3;
    const gap = stamp - last;
    if (gap < pace - 2) return;
    last = stamp;
    const dt = Math.min(gap / 1000, 0.1);
    time += dt * options.speed;
    travel += (state.scroll - travel) * (1 - Math.exp(-dt * 7));
    handX += (state.hand - handX) * dt * 3;
    draw();
    // Late frames lower resolution, then pace, then stop.
    late = clamp(late + (gap > pace * 1.6 ? Math.min(gap, 200) / 33 : -0.7), -40, 20);
    if (late === 20 && level < 3) {
      level++;
      late = -40;
      layout();
    }
  }

  function run() {
    cancelAnimationFrame(frame);
    if (!ready || !state.visible || still || state.reduced || level === 3) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  canvas.addEventListener('webglcontextrestored', build);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    ready = false;
    report('lost');
    run();
  });
  build();
  return change => {
    Object.assign(state, change);
    if ('box' in change || 'dark' in change) layout();
    else if ('visible' in change || 'reduced' in change) run();
  };
}

// The page side: measures, listens and passes changes on.
function mount(canvas, host, { measure, fail, ...options }) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  options.phone = matchMedia('(max-width: 720px), (pointer: coarse) and (max-width: 1024px)').matches;
  let send, box, seen = true;

  function start(threaded) {
    const report = word => {
      if (word === 'none') {
        send = null;
        canvas.removeAttribute('style');
        if (!threaded) return fail?.();
        // Workers without WebGL: a fresh canvas, drawn from the page.
        const fresh = canvas.cloneNode();
        canvas.replaceWith(fresh);
        watch.unobserve(canvas);
        canvas = fresh;
        return start(false);
      }
      canvas.style.visibility = word === 'ready' ? '' : 'hidden';
      host.classList.toggle('has-sea', word === 'ready');
    };
    if (threaded) {
      const worker = new Worker(import.meta.url, { type: 'module' });
      const surface = canvas.transferControlToOffscreen();
      worker.onmessage = ({ data }) => report(data);
      worker.onerror = () => {
        worker.terminate();
        report('none');
      };
      worker.postMessage({ surface, options }, [surface]);
      send = change => worker.postMessage(change);
    } else {
      send = engine(canvas, options, report);
      if (!send) return;
    }
    watch.observe(canvas);
    send({ reduced: motion.matches });
    layout();
  }

  // Layout is read here only.
  function layout() {
    if (!send) return;
    const { at, ...view } = measure();
    box = { ...view, at };
    canvas.style.height = box.height + 'px';
    send({
      box: view, ratio: devicePixelRatio, scroll: progress(),
      dark: +(document.documentElement.dataset.theme === 'dark'),
    });
  }

  const progress = () => clamp((scrollY - box.from) / box.span, 0, 1);
  const show = () => send?.({ visible: seen && !document.hidden });
  const watch = new IntersectionObserver(entries => {
    seen = entries.at(-1).isIntersecting;
    show();
  });
  start('transferControlToOffscreen' in canvas && 'Worker' in window);

  const sizes = new ResizeObserver(layout);
  sizes.observe(host);
  sizes.observe(host.children[2]);
  new MutationObserver(layout).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  addEventListener('scroll', () => seen && send?.({ scroll: progress() }), { passive: true });
  document.addEventListener('visibilitychange', show);
  motion.addEventListener('change', () => send?.({ reduced: motion.matches }));
  host.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') send?.({ hand: box.at(event.clientX / box.width) });
  });
}

// Camera for a crest and horizon in px from the top.
function view(width, height, crest, horizon, vanish) {
  const focal = (horizon - crest) / 0.7 * DEPTH * 2;
  return {
    width, height,
    lens: [vanish, 1 - 2 * horizon / height, focal / width, focal / height],
    at: u => (u * 2 - 1 - vanish) * width / focal * DEPTH,
  };
}

function heroBox() {
  // Offsets ignore the entrance animation of the copy.
  const end = (selector, wide) => {
    let node = hero.querySelector(selector);
    let sum = wide ? node.offsetWidth : node.offsetHeight;
    for (; node !== hero; node = node.offsetParent) sum += wide ? node.offsetLeft : node.offsetTop;
    return sum;
  };
  const { clientWidth: width, clientHeight: full } = hero;
  const copy = end('.hero-social-links');
  const wide = width > 860;
  // The crest passes under the logo, the open sea under the social links.
  let crest = wide ? Math.max(end('.hero-logo-slot') + 34, full * 0.5) : copy + 30;
  const horizon = Math.max(wide ? copy + 26 : 0, crest + (full - crest) * 0.46);
  crest += (horizon - crest) * (1 - preset.height);
  const top = Math.round(crest - (full - crest) * (wide ? 0.34 : 0.12));
  const height = full - top;
  const camera = view(width, height, crest - top, horizon - top, wide ? -0.36 : -0.3);
  const { at } = camera;
  const edge = wide ? end('.hero-social-links', true) / width : 0.1;
  const beach = (full - horizon) * 0.13;
  return {
    ...camera, from: hero.offsetTop, span: full,
    form: [at(Math.max(0.48, edge)), at(0.94), 0.17, preset.curl],
    rise: [at(edge - 0.1), at(0.82), wide ? 0.7 : 1, wide ? 0.26 : 0],
    free: [at(edge), at(0.7), at(1.15)],
    shore: [beach, beach, Math.min(width * 0.34, 420)],
  };
}

function heroSea() {
  const ocean = hero && hero.querySelector('.hero-ocean');
  if (!ocean) return;
  const fail = () => import('../hero-waves.js?v=performance-20261013');
  if (!preset) return fail();
  mount(ocean, hero, { measure: heroBox, fail, colours: [light, dark], speed: preset.speed, travel: 1.6 });
}

// The footer wave, mirrored in CSS, mounts when it comes near.
const pool = page && document.querySelector('.footer-ocean');
const basin = pool && pool.parentElement;

function footerBox() {
  const { clientWidth: width, offsetTop } = basin;
  const height = clamp(width * 0.15, 120, 250);
  const camera = view(width, height, height * 0.15, height * 0.56, -0.4);
  const { at } = camera;
  return {
    ...camera, from: offsetTop - height - innerHeight, span: innerHeight * 0.6,
    form: [at(0.36), at(0.86), 0.2, preset.curl * 0.85],
    rise: [at(0.2), at(0.74), 1, 0],
    free: [at(0), at(2), at(3)],
    shore: [0, height * 0.42, 1],
  };
}

function footerSea() {
  if (!pool || !preset) return;
  new IntersectionObserver(([entry], watch) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    const floor = { page: 0x1e3a8a };
    mount(pool, basin, {
      measure: footerBox, deep: true, speed: preset.speed * 0.8, travel: 0.9,
      colours: [{ ...light, left: 0x8fc2ff, right: 0xdff3ff, high: 0x5b9bf8, ...floor }, { ...dark, ...floor }],
    });
  }, { rootMargin: '700px' }).observe(pool);
}

if (page) {
  heroSea();
  footerSea();
} else {
  let send;
  onmessage = ({ data }) => {
    if (data.surface) send = engine(data.surface, data.options, word => postMessage(word));
    else send?.(data);
  };
}
