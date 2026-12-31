import { useEffect, useRef } from "react";

// Live mist for a photo panel. Adapted from "Smoke Login" by Aakash Mehra
// (21st.dev/@aakashmehra/components/smoke-login): same domain-warped noise and
// pointer eddy, but transparent and in the brand greens, so it sits on a photo.
// Purely decorative. Without WebGL the canvas stays empty and the photo stands.

// Mist is all soft gradients, so render small and let the browser upscale it.
const RENDER_SCALE = 0.35;
const FRAME_MS = 1000 / 30;

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

float hash(vec2 p){ p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 r = mat2(.8, .6, -.6, .8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.02 + vec2(1.7, 9.2); a *= .5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float ar = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * ar, uv.y) * 1.6;
  float t = uTime * .07;

  // The pointer stirs a slow eddy into the mist.
  vec2 d = p - vec2(uMouse.x * ar, uMouse.y) * 1.6;
  p += vec2(-d.y, d.x) * exp(-dot(d, d) * 1.6) * .55;

  vec2 q = vec2(fbm(p + vec2(0., t)), fbm(p + vec2(5.2, 1.3) - t * .8));
  vec2 r = vec2(fbm(p + 3. * q + vec2(1.7, 9.2) + t * 1.2), fbm(p + 3. * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 2.6 * r + vec2(t * .4, -t * .3));

  float mist = smoothstep(.34, .8, f);
  float vein = (1. - smoothstep(.0, .05, abs(f - .56))) * smoothstep(.4, .6, r.y);

  // Rises from the bottom and fades out before the face. Alpha is capped so white
  // large text over it keeps at least 3:1.
  float rise = 1. - smoothstep(.08, .42, uv.y);
  float a = min(mist * .24 + vein * .4, .5) * rise;
  vec3 col = mix(vec3(.80, .97, .89), vec3(.094, .886, .6), clamp(vein * 1.2, 0., 1.));
  gl_FragColor = vec4(col * a, a);
}`;

function createProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

// Starts the mist and returns its cleanup, or undefined without WebGL.
function startMist(canvas) {
  const panel = canvas.parentElement;
  const gl = canvas.getContext("webgl", { antialias: false, depth: false, premultipliedAlpha: true });
  const program = gl && createProgram(gl);
  if (!program) return undefined;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uMouse = gl.getUniformLocation(program, "uMouse");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: 0.7, y: 0.3, tx: 0.7, ty: 0.3 };
  let time = 40; // mid-drift, so the first frame is already full of mist
  let frame = 0;
  let last = 0;
  let visible = false;

  const draw = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, time);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (now - last < FRAME_MS - 2) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    time += dt;
    const ease = Math.min(1, dt * 2.2);
    mouse.x += (mouse.tx - mouse.x) * ease;
    mouse.y += (mouse.ty - mouse.y) * ease;
    draw();
  };
  // Runs only while on screen. Reduced motion gets one still frame.
  const play = () => {
    cancelAnimationFrame(frame);
    if (reduce.matches) draw();
    else if (visible) frame = requestAnimationFrame(loop);
  };

  const onMove = (event) => {
    const box = canvas.getBoundingClientRect();
    mouse.tx = (event.clientX - box.left) / box.width;
    mouse.ty = 1 - (event.clientY - box.top) / box.height;
  };
  const resize = new ResizeObserver(() => {
    const scale = Math.min(window.devicePixelRatio || 1, 2) * RENDER_SCALE;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  });
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });

  resize.observe(canvas);
  inView.observe(canvas);
  panel.addEventListener("pointermove", onMove);
  reduce.addEventListener("change", play);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    inView.disconnect();
    panel.removeEventListener("pointermove", onMove);
    reduce.removeEventListener("change", play);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

export default function SmokeCanvas() {
  const ref = useRef(null);

  // Compiling the shader blocks the main thread, so it waits until the photo and
  // the text are on screen and the page is idle. Then the mist fades in.
  useEffect(() => {
    let stop;
    const start = () => {
      const canvas = ref.current;
      stop = startMist(canvas);
      if (stop) canvas.style.opacity = "1";
    };
    const idle = window.requestIdleCallback;
    let handle;
    const timer = setTimeout(() => {
      if (idle) handle = idle(start, { timeout: 2000 });
      else start();
    }, 600);
    return () => {
      clearTimeout(timer);
      if (handle) window.cancelIdleCallback(handle);
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000"
    />
  );
}
