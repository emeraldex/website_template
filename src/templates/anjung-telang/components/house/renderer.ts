import type { Mesh, V3 } from './mesh';
import { depthFragment, depthVertex, glowFragment, glowVertex, inkFragment, inkVertex, meshFragment, meshVertex, skyFragment, skyVertex } from './shaders';
import type { Shot } from './story';

/** Draws the house with plain WebGL 2. It knows nothing about scrolling or the page. */

export type Rgb = readonly [number, number, number];
export type Look = {
  shot: Shot;
  /** Small turns of the head towards the pointer, in radians. */
  glance: readonly [number, number];
  /** 0 a drawing, 1 finished. */
  build: number;
  /** How far the colour has spread over the paper, for the ground and the sky. */
  wash: number;
  skyWash: number;
  ink: number;
  /** 0 before the roof is on, 1 once the stored light is right. */
  baked: number;
  sunWay: V3;
  sun: Rgb;
  skyTop: Rgb;
  skyLow: Rgb;
  /** What the sky looks like, as opposed to the light it gives. */
  skyPaintTop: Rgb;
  skyPaintLow: Rgb;
  far: Rgb;
  haze: Rgb;
  lamps: number;
  night: number;
  expose: number;
  time: number;
};

type Program = { use: () => void; at: (name: string) => WebGLUniformLocation | null };

function program(gl: WebGL2RenderingContext, vertex: string, fragment: string): Program {
  const made = gl.createProgram();
  if (!made) throw new Error('WebGL program');
  const shaders = ([[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const).map(([type, source]) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('WebGL shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
    return shader;
  });
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(shaders.map((s) => gl.getShaderInfoLog(s)).join('\n') || gl.getProgramInfoLog(made) || 'WebGL link');
  shaders.forEach((s) => gl.deleteShader(s));
  const places = new Map<string, WebGLUniformLocation | null>();
  return {
    use: () => gl.useProgram(made),
    at: (name) => {
      if (!places.has(name)) places.set(name, gl.getUniformLocation(made, name));
      return places.get(name) ?? null;
    },
  };
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** What full white stands for in the stored light (TOP in scripts/anjung-telang/pack.py), and how far bounced sun is lifted. */
const stored = { lamps: 2.6, bounce: 0.25 * 3.2 };

/** How wide and deep an area the sun's shadows cover, in metres, and its middle. */
const sunSpan = { half: 12.5, middle: [-1.2, 2.4, 2.2] as V3, far: 60 };

export class HouseStage {
  private gl: WebGL2RenderingContext;
  private depth: Program;
  private mesh: Program;
  private sky: Program;
  private ink: Program;
  private glow: Program;
  private body: WebGLVertexArrayObject;
  private lines: WebGLVertexArrayObject;
  private bulbs: WebGLVertexArrayObject;
  private patches: WebGLTexture;
  private corners: WebGLTexture;
  private shadeMap: WebGLTexture;
  private shadeBuffer: WebGLFramebuffer;
  private sunView = new Float32Array(16);
  private shadeKey = '';
  private inkCount: number;

  constructor(
    private canvas: HTMLCanvasElement,
    private shape: Mesh,
    light: { patches: TexImageSource; corners: TexImageSource & { height: number } },
    private bulbAt: readonly V3[],
    private o: { fine: boolean; shade: number; software?: boolean },
  ) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !o.software });
    if (!gl) throw new Error('WebGL 2 is not available');
    this.gl = gl;
    this.depth = program(gl, depthVertex, depthFragment);
    this.mesh = program(gl, meshVertex, o.fine ? meshFragment.replace('#version 300 es', '#version 300 es\n#define FINE') : meshFragment);
    this.sky = program(gl, skyVertex, skyFragment);
    this.ink = program(gl, inkVertex, inkFragment);
    this.glow = program(gl, glowVertex, glowFragment);

    const fill = (slot: number, data: AllowSharedBufferSource, size: number, type: number, normal = false, stride = 0, offset = 0, each = 0) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, size, type, normal, stride, offset);
      if (each) gl.vertexAttribDivisor(slot, each);
    };
    this.body = gl.createVertexArray() as WebGLVertexArrayObject;
    gl.bindVertexArray(this.body);
    fill(0, shape.place, 3, gl.FLOAT);
    fill(1, shape.facing, 4, gl.BYTE);
    fill(2, shape.colour, 4, gl.UNSIGNED_BYTE, true);
    fill(3, shape.face, 4, gl.SHORT);
    fill(4, shape.light, 4, gl.UNSIGNED_SHORT);
    fill(5, shape.pivot, 4, gl.SHORT);
    fill(6, shape.move, 4, gl.BYTE);
    fill(7, shape.how, 4, gl.UNSIGNED_BYTE);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, shape.index, gl.STATIC_DRAW);

    this.lines = gl.createVertexArray() as WebGLVertexArrayObject;
    gl.bindVertexArray(this.lines);
    fill(0, shape.ink, 3, gl.FLOAT, false, 32, 0, 1);
    for (const [slot, size, offset] of [[1, 3, 12], [2, 2, 24]] as const) {
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, size, gl.FLOAT, false, 32, offset);
      gl.vertexAttribDivisor(slot, 1);
    }
    this.inkCount = shape.ink.length / 8;
    this.bulbs = gl.createVertexArray() as WebGLVertexArrayObject;
    gl.bindVertexArray(this.bulbs);
    fill(0, new Float32Array(bulbAt.flat()), 3, gl.FLOAT, false, 0, 0, 1);
    gl.bindVertexArray(null);

    const picture = (source: TexImageSource, smooth: boolean) => {
      const tex = gl.createTexture() as WebGLTexture;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, source);
      const f = smooth ? gl.LINEAR : gl.NEAREST;
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      return tex;
    };
    this.patches = picture(light.patches, true);
    this.corners = picture(light.corners, false);
    this.cornerRows = light.corners.height / 3;

    this.shadeMap = gl.createTexture() as WebGLTexture;
    gl.bindTexture(gl.TEXTURE_2D, this.shadeMap);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, o.shade, o.shade);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.shadeBuffer = gl.createFramebuffer() as WebGLFramebuffer;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadeBuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shadeMap, 0);
    gl.drawBuffers([gl.NONE]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  private cornerRows: number;

  /** Matches the drawing to its element. Returns true when the size changed. */
  fit(ratio: number) {
    const w = Math.max(1, Math.round(this.canvas.clientWidth * ratio));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * ratio));
    if (this.canvas.width === w && this.canvas.height === h) return false;
    this.canvas.width = w;
    this.canvas.height = h;
    return true;
  }

  private all(from: number, to: number) {
    this.gl.drawElements(this.gl.TRIANGLES, to - from, this.gl.UNSIGNED_INT, from * 4);
  }

  /** The sun's shadows, redrawn only when the sun or the building has moved. */
  private shade(look: Look) {
    const key = `${look.sunWay.map((v) => v.toFixed(3))}|${Math.min(look.build, 1.1).toFixed(4)}`;
    if (key === this.shadeKey || look.sun[0] < 0.002) return;
    this.shadeKey = key;
    const { gl, o } = this;
    const z = unit(look.sunWay);
    const x = unit(cross([0, 1, 0], z));
    const y = cross(z, x);
    const { half, middle, far } = sunSpan;
    // Snap to whole texels so still edges don't shimmer as the sun turns.
    const row = (v: V3, k: number) => [v[0] * k, v[1] * k, v[2] * k, -dot(v, middle) * k];
    const m = [row(x, 1 / half), row(y, 1 / half), row(z, -2 / far), [0, 0, 0, 1]];
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) this.sunView[c * 4 + r] = m[r][c];
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadeBuffer);
    gl.viewport(0, 0, o.shade, o.shade);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 2);
    this.depth.use();
    gl.uniformMatrix4fv(this.depth.at('uView'), false, this.sunView);
    gl.uniform1f(this.depth.at('uBuild'), look.build);
    gl.uniform1f(this.depth.at('uTime'), 0);
    this.all(this.shape.ground, this.shape.index.length);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  draw(look: Look, ratio: number) {
    const { gl, shape } = this;
    if (gl.isContextLost()) return;
    const { shot } = look;
    gl.bindVertexArray(this.body);
    this.shade(look);

    // The camera.
    const aim = unit(sub(shot.look, shot.eye));
    const yaw = Math.atan2(aim[0], -aim[2]) + look.glance[0];
    const pitch = Math.asin(aim[1]) + look.glance[1];
    const ahead: V3 = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
    const right = unit(cross(ahead, [0, 1, 0]));
    const up = cross(right, ahead);
    const [w, h] = [this.canvas.width, this.canvas.height];
    const tan = Math.tan((shot.fov * Math.PI) / 360);
    const [near, far] = [0.08, 320];
    const row = (v: V3, k: number) => [v[0] * k, v[1] * k, v[2] * k, -dot(v, shot.eye) * k];
    const x = row(right, h / (w * tan));
    const y = row(up, 1 / tan);
    const z = row(ahead, 1);
    const view = new Float32Array(16);
    const rows = [x.map((v, i) => v + z[i] * shot.shift[0]), y.map((v, i) => v + z[i] * shot.shift[1]), z.map((v, i) => v * ((far + near) / (far - near)) + (i === 3 ? (-2 * far * near) / (far - near) : 0)), z];
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) view[c * 4 + r] = rows[r][c];

    gl.viewport(0, 0, w, h);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    const paper: Rgb = [243 / 255, 245 / 255, 241 / 255];

    // Sky.
    const s = this.sky;
    s.use();
    gl.uniform3f(s.at('uRight'), ...right);
    gl.uniform3f(s.at('uUp'), ...up);
    gl.uniform3f(s.at('uAhead'), ...ahead);
    gl.uniform3f(s.at('uSunWay'), ...look.sunWay);
    gl.uniform3f(s.at('uTop'), ...look.skyPaintTop);
    gl.uniform3f(s.at('uLow'), ...look.skyPaintLow);
    gl.uniform3f(s.at('uGlow'), ...look.sun);
    gl.uniform3f(s.at('uPaper'), ...paper);
    gl.uniform2f(s.at('uTan'), (tan * w) / h, tan);
    gl.uniform2f(s.at('uShift'), ...shot.shift);
    gl.uniform1f(s.at('uWash'), look.skyWash);
    gl.uniform1f(s.at('uNight'), look.night);
    gl.uniform1f(s.at('uTime'), look.time);
    gl.uniform1f(s.at('uGrain'), 1.5 / 255);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const m = this.mesh;
    m.use();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.patches);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.corners);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.shadeMap);
    gl.uniform1i(m.at('uPatches'), 0);
    gl.uniform1i(m.at('uCorners'), 1);
    gl.uniform1i(m.at('uShade'), 2);
    gl.uniform1i(m.at('uCornerRows'), this.cornerRows);
    gl.uniformMatrix4fv(m.at('uView'), false, view);
    gl.uniformMatrix4fv(m.at('uSunView'), false, this.sunView);
    gl.uniform1f(m.at('uBuild'), look.build);
    gl.uniform1f(m.at('uTime'), look.time);
    gl.uniform3f(m.at('uEye'), ...shot.eye);
    gl.uniform3f(m.at('uSunWay'), ...look.sunWay);
    gl.uniform3f(m.at('uSun'), ...look.sun);
    gl.uniform3f(m.at('uSky'), ...look.skyTop);
    gl.uniform3f(m.at('uSkyLow'), ...look.skyLow);
    gl.uniform3f(m.at('uFar'), ...look.far);
    gl.uniform3f(m.at('uHaze'), ...look.haze);
    gl.uniform3f(m.at('uLamp'), look.lamps * stored.lamps, look.lamps * stored.lamps * 0.6, look.lamps * stored.lamps * 0.3);
    gl.uniform3f(m.at('uBounce'), look.sun[0] * stored.bounce, look.sun[1] * stored.bounce * 0.92, look.sun[2] * stored.bounce * 0.82);
    gl.uniform3f(m.at('uPaper'), ...paper);
    gl.uniform1f(m.at('uBaked'), look.baked);
    gl.uniform1f(m.at('uWash'), look.wash);
    gl.uniform1f(m.at('uExpose'), look.expose);
    gl.uniform1f(m.at('uTexel'), 1 / this.o.shade);
    gl.uniform1f(m.at('uSoft'), this.o.shade / 1100);
    gl.uniform1f(m.at('uGrain'), 2 / 255);

    gl.bindVertexArray(this.body);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    if (look.ink > 0.01) {
      // The ground first, then the finished house as an invisible shape that hides the lines behind it, then the lines.
      this.all(0, shape.ground);
      gl.colorMask(false, false, false, false);
      const d = this.depth;
      d.use();
      gl.uniformMatrix4fv(d.at('uView'), false, view);
      gl.uniform1f(d.at('uBuild'), 3);
      gl.uniform1f(d.at('uTime'), 0);
      this.all(shape.ground, shape.leaves);
      gl.colorMask(true, true, true, true);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
      const i = this.ink;
      i.use();
      gl.uniformMatrix4fv(i.at('uView'), false, view);
      gl.uniform2f(i.at('uPixels'), w / 2, h / 2);
      gl.uniform1f(i.at('uWide'), 1.25 * ratio * Math.min(1.25, Math.max(0.8, h / ratio / 820)));
      gl.uniform3f(i.at('uInk'), 35 / 255, 42 / 255, 107 / 255);
      gl.uniform1f(i.at('uAlpha'), look.ink);
      gl.bindVertexArray(this.lines);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 12, this.inkCount);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.bindVertexArray(this.body);
      m.use();
    } else this.all(0, shape.ground);
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    this.all(shape.ground, shape.index.length);
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);

    if (look.lamps > 0.01 && look.build > 0.7) {
      const g = this.glow;
      g.use();
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.depthMask(false);
      gl.uniformMatrix4fv(g.at('uView'), false, view);
      gl.uniform2f(g.at('uSize'), (0.62 * h) / (w * tan), 0.62 / tan);
      gl.uniform1f(g.at('uLit'), look.lamps * 0.5);
      gl.bindVertexArray(this.bulbs);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.bulbAt.length);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
    }
    gl.bindVertexArray(null);
  }

  destroy() {
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}
