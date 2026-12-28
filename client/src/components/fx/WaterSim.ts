/**
 * GPU water surface.
 *
 * A height-field wave simulation runs in two ping-pong float textures
 * (r = height, g = velocity). Two render modes share the simulation:
 *  - "overlay": transparent light/shadow only, drawn over the whole page
 *  - "scene":   an opaque, procedurally lit deep-water backdrop that the
 *               ripples refract (used behind the hero)
 */

export type WaterMode = "overlay" | "scene";

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const DROP = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uStrength;
uniform float uAspect;
in vec2 vUv;
out vec4 o;
void main() {
  vec4 info = texture(uTex, vUv);
  vec2 d = vUv - uCenter;
  d.x *= uAspect;
  float drop = max(0.0, 1.0 - length(d) / uRadius);
  drop = 0.5 - cos(drop * 3.14159265) * 0.5;
  info.r += drop * uStrength;
  o = info;
}`;

const UPDATE = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uDelta;
uniform float uDamping;
in vec2 vUv;
out vec4 o;
void main() {
  vec4 info = texture(uTex, vUv);
  vec2 dx = vec2(uDelta.x, 0.0);
  vec2 dy = vec2(0.0, uDelta.y);
  float avg = (
    texture(uTex, vUv - dx).r + texture(uTex, vUv + dx).r +
    texture(uTex, vUv - dy).r + texture(uTex, vUv + dy).r
  ) * 0.25;
  info.g += (avg - info.r) * 2.0;
  info.g *= uDamping;
  info.r += info.g;
  info.r *= 0.9978;
  o = info;
}`;

const NORMAL_FN = `
vec3 surfaceNormal(vec2 uv) {
  vec2 dx = vec2(uDelta.x, 0.0);
  vec2 dy = vec2(0.0, uDelta.y);
  float hx = texture(uTex, uv + dx).r - texture(uTex, uv - dx).r;
  float hy = texture(uTex, uv + dy).r - texture(uTex, uv - dy).r;
  // Soft-limit the slope: faint swells stay readable, sharp drops don't blow out.
  vec2 g = vec2(hx, hy) * uNormal;
  g /= 1.0 + 0.55 * length(g);
  return normalize(vec3(-g, 1.0));
}`;

const RENDER_OVERLAY = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uDelta;
uniform float uNormal;
uniform vec4 uMask;
uniform vec2 uRes;
in vec2 vUv;
out vec4 o;
${NORMAL_FN}
void main() {
  vec3 n = surfaceNormal(vUv);
  vec3 L = normalize(vec3(-0.45, 0.6, 0.66));
  float diff = dot(n, L) - L.z;
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 20.0);
  float light = clamp(max(diff, 0.0) * 0.42 + spec * 0.58, 0.0, 0.42);
  float shade = clamp(max(-diff, 0.0) * 0.28, 0.0, 0.22);

  // Fade the overlay out where a scene canvas already draws its own water.
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  float inside = step(uMask.x, px.x) * step(px.x, uMask.z) * step(uMask.y, px.y) * step(px.y, uMask.w);
  float keep = 1.0 - inside;

  // Premultiplied: cool highlights, and troughs tinted like deep water
  // rather than grey so they read as liquid on light backgrounds too.
  vec3 crest = vec3(0.86, 0.96, 1.0);
  vec3 trough = vec3(0.07, 0.24, 0.42);
  o = vec4((crest * light + trough * shade) * keep, (light + shade) * keep);
}`;

const RENDER_SCENE = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uDelta;
uniform float uNormal;
uniform float uTime;
uniform float uAspect;
uniform vec2 uPointer;
in vec2 vUv;
out vec4 o;
${NORMAL_FN}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 n = surfaceNormal(vUv);
  vec2 uv = vUv + n.xy * 0.048;
  vec2 p = vec2(uv.x * uAspect, uv.y);
  float t = uTime * 0.032;

  // Domain-warped flow: slow, silky currents.
  vec2 q = vec2(fbm(p * 1.15 + vec2(0.0, t)), fbm(p * 1.15 + vec2(5.2, -t * 1.3)));
  vec2 r = vec2(
    fbm(p * 1.3 + 2.8 * q + vec2(1.7, 9.2) + t * 0.6),
    fbm(p * 1.3 + 2.8 * q + vec2(8.3, 2.8) - t * 0.5)
  );
  float f = fbm(p * 1.05 + 2.4 * r);

  vec3 ink = vec3(0.012, 0.024, 0.047);
  vec3 navy = vec3(0.027, 0.078, 0.165);
  vec3 blue = vec3(0.055, 0.2, 0.39);
  vec3 aqua = vec3(0.24, 0.85, 1.0);
  vec3 ember = vec3(0.12, 0.65, 1.0);

  vec3 col = mix(ink, navy, smoothstep(0.25, 0.75, f));
  col = mix(col, blue, smoothstep(0.55, 1.05, length(r)) * 0.55);
  col += aqua * pow(smoothstep(0.5, 0.92, f), 3.0) * 0.16;

  // Thin caustic threads where the currents fold.
  float fold = abs(sin((f + r.x * 0.6) * 9.0 + t * 2.0));
  col += aqua * pow(1.0 - fold, 14.0) * 0.07;

  // A warm ember glow rising from the lower right.
  float glow = smoothstep(1.15, 0.0, distance(p, vec2(uAspect * 0.86, 0.08)));
  col += ember * glow * glow * 0.2 * (0.55 + 0.45 * q.x);

  // Light that follows the pointer.
  float pl = smoothstep(0.55, 0.0, distance(vec2(vUv.x * uAspect, vUv.y), vec2(uPointer.x * uAspect, uPointer.y)));
  col += blue * pl * 0.32;

  // Ripple lighting.
  vec3 L = normalize(vec3(-0.4, 0.55, 0.73));
  float diff = dot(n, L) - L.z;
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 42.0);
  col += aqua * spec * 0.62 + mix(aqua, vec3(1.0), 0.4) * max(diff, 0.0) * 0.4;
  col *= 1.0 - max(-diff, 0.0) * 0.55;

  float v = smoothstep(1.25, 0.25, length((vUv - 0.5) * vec2(1.15, 1.0)));
  col *= mix(0.5, 1.0, v);
  col += (hash(vUv * vec2(1733.0, 977.0) + uTime) - 0.5) * 0.022;

  o = vec4(col, 1.0);
}`;

interface Target {
  tex: WebGLTexture;
  fbo: WebGLFramebuffer;
}

export interface WaterOptions {
  mode: WaterMode;
  /** Width of the simulation grid in cells. */
  simWidth?: number;
  /** Simulation steps per frame (controls how fast waves travel). */
  steps?: number;
  damping?: number;
  maxDpr?: number;
}

export class WaterSim {
  readonly canvas: HTMLCanvasElement;
  readonly mode: WaterMode;
  private gl: WebGL2RenderingContext;
  private progDrop: WebGLProgram;
  private progUpdate: WebGLProgram;
  private progRender: WebGLProgram;
  private a!: Target;
  private b!: Target;
  private simW: number;
  private simH = 1;
  private steps: number;
  private damping: number;
  private maxDpr: number;
  private raf = 0;
  private running = false;
  private t0 = performance.now();
  private uniforms = new Map<WebGLProgram, Map<string, WebGLUniformLocation | null>>();
  private mask: [number, number, number, number] = [-1, -1, -1, -1];
  private pointer: [number, number] = [0.5, 0.5];
  private pointerTarget: [number, number] = [0.5, 0.5];
  /** Timestamp of the last disturbance, used to idle the overlay. */
  lastActivity = 0;
  onFrame?: () => void;

  constructor(canvas: HTMLCanvasElement, opts: WaterOptions) {
    this.canvas = canvas;
    this.mode = opts.mode;
    this.simW = opts.simWidth ?? 512;
    this.steps = opts.steps ?? 2;
    this.damping = opts.damping ?? 0.992;
    this.maxDpr = opts.maxDpr ?? 1.5;

    const gl = canvas.getContext("webgl2", {
      alpha: opts.mode === "overlay",
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) throw new Error("WebGL2 unavailable");
    if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) {
      throw new Error("Float render targets unavailable");
    }
    this.gl = gl;

    this.progDrop = this.program(DROP);
    this.progUpdate = this.program(UPDATE);
    this.progRender = this.program(opts.mode === "overlay" ? RENDER_OVERLAY : RENDER_SCENE);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    for (const p of [this.progDrop, this.progUpdate, this.progRender]) {
      const loc = gl.getAttribLocation(p, "aPos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    }
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);

    this.resize();
  }

  private compile(type: number, src: string) {
    const gl = this.gl;
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error(`Shader compile failed: ${log}`);
    }
    return s;
  }

  private program(frag: string) {
    const gl = this.gl;
    const p = gl.createProgram()!;
    gl.attachShader(p, this.compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, this.compile(gl.FRAGMENT_SHADER, frag));
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(`Program link failed: ${gl.getProgramInfoLog(p)}`);
    }
    this.uniforms.set(p, new Map());
    return p;
  }

  private u(p: WebGLProgram, name: string) {
    const cache = this.uniforms.get(p)!;
    if (!cache.has(name)) cache.set(name, this.gl.getUniformLocation(p, name));
    return cache.get(name)!;
  }

  private target(): Target {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, this.simW, this.simH, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo };
  }

  /** Match the drawing buffer and simulation grid to the canvas' CSS size. */
  resize() {
    const gl = this.gl;
    const w = Math.max(1, this.canvas.clientWidth);
    const h = Math.max(1, this.canvas.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    const bw = Math.round(w * dpr);
    const bh = Math.round(h * dpr);
    if (this.canvas.width !== bw || this.canvas.height !== bh) {
      this.canvas.width = bw;
      this.canvas.height = bh;
    }
    const simH = Math.max(8, Math.round((this.simW * h) / w));
    if (simH !== this.simH || !this.a) {
      this.simH = simH;
      if (this.a) {
        for (const t of [this.a, this.b]) {
          gl.deleteTexture(t.tex);
          gl.deleteFramebuffer(t.fbo);
        }
      }
      this.a = this.target();
      this.b = this.target();
    }
  }

  private pass(prog: WebGLProgram, set: () => void) {
    const gl = this.gl;
    gl.useProgram(prog);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.b.fbo);
    gl.viewport(0, 0, this.simW, this.simH);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.a.tex);
    gl.uniform1i(this.u(prog, "uTex"), 0);
    set();
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const tmp = this.a;
    this.a = this.b;
    this.b = tmp;
  }

  /**
   * Disturb the surface.
   * @param u horizontal position, 0..1 from the left
   * @param v vertical position, 0..1 from the TOP
   * @param radius in fractions of the canvas height
   */
  drop(u: number, v: number, radius: number, strength: number) {
    const gl = this.gl;
    const p = this.progDrop;
    this.pass(p, () => {
      gl.uniform2f(this.u(p, "uCenter"), u, 1 - v);
      gl.uniform1f(this.u(p, "uRadius"), radius);
      gl.uniform1f(this.u(p, "uStrength"), strength);
      gl.uniform1f(this.u(p, "uAspect"), this.canvas.width / this.canvas.height);
    });
    this.lastActivity = performance.now();
  }

  /** Disturb the surface at a viewport position (client coordinates). */
  dropAtClient(x: number, y: number, radiusPx: number, strength: number) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const pad = radiusPx;
    if (x < rect.left - pad || x > rect.right + pad || y < rect.top - pad || y > rect.bottom + pad) return;
    this.drop((x - rect.left) / rect.width, (y - rect.top) / rect.height, radiusPx / rect.height, strength);
  }

  setPointerClient(x: number, y: number) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    this.pointerTarget = [(x - rect.left) / rect.width, 1 - (y - rect.top) / rect.height];
  }

  /** Viewport rectangle (CSS px) where the overlay should stay clear. */
  setMask(rect: { left: number; top: number; right: number; bottom: number } | null) {
    const dpr = this.canvas.width / Math.max(1, this.canvas.clientWidth);
    this.mask = rect ? [rect.left * dpr, rect.top * dpr, rect.right * dpr, rect.bottom * dpr] : [-1, -1, -1, -1];
  }

  private frame = () => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.frame);
    this.onFrame?.();
    this.tick();
  };

  tick() {
    const gl = this.gl;
    const up = this.progUpdate;
    for (let i = 0; i < this.steps; i++) {
      this.pass(up, () => {
        gl.uniform2f(this.u(up, "uDelta"), 1 / this.simW, 1 / this.simH);
        gl.uniform1f(this.u(up, "uDamping"), this.damping);
      });
    }

    this.pointer[0] += (this.pointerTarget[0] - this.pointer[0]) * 0.06;
    this.pointer[1] += (this.pointerTarget[1] - this.pointer[1]) * 0.06;

    const r = this.progRender;
    gl.useProgram(r);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.a.tex);
    gl.uniform1i(this.u(r, "uTex"), 0);
    gl.uniform2f(this.u(r, "uDelta"), 1 / this.simW, 1 / this.simH);
    if (this.mode === "overlay") {
      gl.uniform1f(this.u(r, "uNormal"), 115);
      gl.uniform4f(this.u(r, "uMask"), ...this.mask);
      gl.uniform2f(this.u(r, "uRes"), this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    } else {
      gl.uniform1f(this.u(r, "uNormal"), 105);
      gl.uniform1f(this.u(r, "uTime"), (performance.now() - this.t0) / 1000);
      gl.uniform1f(this.u(r, "uAspect"), this.canvas.width / this.canvas.height);
      gl.uniform2f(this.u(r, "uPointer"), this.pointer[0], this.pointer[1]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  clear() {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }

  get isRunning() {
    return this.running;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.stop();
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
