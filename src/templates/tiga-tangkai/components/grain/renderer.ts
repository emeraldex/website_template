import { pileSpan, type Shape } from './shapes';

/**
 * Draws a shape as tens of thousands of small lit grains, and pours one shape
 * into another. Plain WebGL 2, so the site carries no 3D library.
 */

type Buffers = { vao: WebGLVertexArrayObject; own: WebGLBuffer[] };
type Rgb = readonly [number, number, number];
export type Ground = { top: Rgb; foot: Rgb };

export type Frame = {
  /** 0 shows shape `a`, 1 shows shape `b`, and the grains travel in between. */
  mix: number;
  /** How much each shape sways, in radians, and how far it is turned to one side. */
  swayA: number;
  swayB: number;
  turnA: number;
  turnB: number;
  /** 1 while the shape is a pile the pointer can draw in. */
  pileA: number;
  pileB: number;
  /** Camera: closer is larger, and the shift moves the shape across the screen (-1 to 1). */
  zoom: number;
  shift: readonly [number, number];
  look: number;
  ground: Ground;
};

const common = `#version 300 es
precision highp float;
uniform mat4 uView;
uniform float uMix, uScale, uSwayA, uSwayB, uTurnA, uTurnB, uPileA, uPileB;
uniform vec2 uSpan;
uniform highp sampler2D uFurrow;
layout(location=0) in vec4 placeA;
layout(location=1) in vec4 facingA;
layout(location=2) in vec4 colourA;
layout(location=3) in vec4 placeB;
layout(location=4) in vec4 facingB;
layout(location=5) in vec4 colourB;
float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }
vec3 swing(vec3 p, float sway, float turn){
  float s=sin(turn), c=cos(turn);
  p=vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z);
  float a=sway*(0.35+0.25*(p.x+2.0)); s=sin(a); c=cos(a);
  return vec3(p.x, c*p.y-s*p.z*0.6, p.z+s*p.y*0.35);
}
/* Where the pointer has been, the heap is lower and its edges are pushed up. */
vec3 furrow(vec3 p, float pile, inout vec3 n){
  if(pile<0.01) return p;
  vec2 uv=p.xz/(uSpan*2.0)+0.5;
  float e=1.0/96.0;
  float h=texture(uFurrow,uv).r-0.5, hx=texture(uFurrow,uv+vec2(e,0.)).r-0.5, hz=texture(uFurrow,uv+vec2(0.,e)).r-0.5;
  float d=0.62*pile;
  p.y=max(0.012, p.y+h*d);
  n=normalize(n-vec3((hx-h)*d/(e*uSpan.x*2.0),0.,(hz-h)*d/(e*uSpan.y*2.0)));
  return p;
}
void grain(out vec3 p, out vec3 n, out vec4 c, out float size, out float round_, out float r){
  float id=float(gl_VertexID);
  r=hash(id+0.5);
  float r2=hash(id*1.31+7.0), r3=hash(id*0.77+3.0);
  float late=0.30*r+0.26*clamp(placeA.x*0.2+0.5,0.,1.);
  float t=clamp(uMix*1.56-late,0.,1.); t=t*t*(3.-2.*t);
  vec3 nA=swing(facingA.xyz,0.,uTurnA), nB=swing(facingB.xyz,0.,uTurnB);
  vec3 a=furrow(swing(placeA.xyz,uSwayA,uTurnA),uPileA,nA), b=furrow(swing(placeB.xyz,uSwayB,uTurnB),uPileB,nB);
  float mid=sin(3.14159*t);
  float spin=6.2831*r2+t*3.0;
  p=mix(a,b,t)+mid*vec3(cos(spin)*(0.12+0.42*r3), 0.16+0.42*r2, sin(spin)*(0.10+0.36*r3));
  n=normalize(mix(nA,nB,t)+vec3(0.,0.,0.001));
  c=mix(colourA,colourB,smoothstep(0.25,0.85,t));
  size=mix(placeA.w,placeB.w,t);
  round_=mix(facingA.w,facingB.w,t);
}`;

const grainVertex = `${common}
out vec4 vColour; out vec3 vFacing; out vec2 vTurn; out float vRound; out float vSoft;
void main(){
  vec3 p,n; vec4 c; float size,ro,r;
  grain(p,n,c,size,ro,r);
  gl_Position=uView*vec4(p,1.);
  float px=size*uScale/gl_Position.w;
  gl_PointSize=max(px,1.0);
  vSoft=1.6/max(px,1.6);
  float a=r*3.14159; vTurn=vec2(cos(a),sin(a));
  vColour=c; vFacing=n; vRound=clamp(ro,0.2,1.);
}`;

const grainFragment = `#version 300 es
precision highp float;
in vec4 vColour; in vec3 vFacing; in vec2 vTurn; in float vRound; in float vSoft;
uniform vec3 uRight, uUp, uAway;
out vec4 colour;
const vec3 L=vec3(-0.4362,0.7534,0.4917);
void main(){
  vec2 q=gl_PointCoord*2.-1.; q.y=-q.y;
  vec2 e=vec2(vTurn.x*q.x+vTurn.y*q.y,(-vTurn.y*q.x+vTurn.x*q.y)/vRound);
  float d=dot(e,e);
  float edge=1.-smoothstep(1.-vSoft*2.,1.,d);
  if(edge<0.02) discard;
  float z=sqrt(max(0.,1.-d));
  vec3 n=normalize(vFacing+(q.x*uRight+q.y*uUp-z*uAway)*0.75);
  float light=0.40+0.68*clamp(dot(n,L)*0.75+0.25,0.,1.);
  float shine=pow(clamp(dot(n,normalize(L-uAway)),0.,1.),26.)*vColour.a*0.55;
  colour=vec4(vColour.rgb*light*(0.86+0.14*z)+shine,edge);
}`;

const shadowVertex = `${common}
void main(){
  vec3 p,n; vec4 c; float size,ro,r;
  grain(p,n,c,size,ro,r);
  p-=vec3(-0.4362,0.7534,0.4917)*(p.y/0.7534);
  gl_Position=uView*vec4(p,1.);
  gl_PointSize=max(2.,size*uScale/gl_Position.w*0.3);
}`;
const shadowFragment = `#version 300 es
precision mediump float; out vec4 c; void main(){ c=vec4(1.); }`;

const screenVertex = `#version 300 es
out vec2 uv; void main(){ vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); uv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`;
const blurFragment = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uTex; uniform vec2 uStep; out vec4 c;
void main(){ float s=0.,w=0.; for(int i=-7;i<=7;i++){ float k=exp(-float(i*i)/22.); s+=texture(uTex,uv+uStep*float(i)).r*k; w+=k; } c=vec4(s/w); }`;
const groundFragment = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uTex; uniform vec3 uTop,uFoot; out vec4 c;
void main(){ vec3 g=mix(uFoot,uTop,uv.y); float s=texture(uTex,uv).r*0.38; float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-0.5;
  c=vec4(mix(g,vec3(0.03,0.06,0.08),s)+n/255.,1.); }`;

function program(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const made = gl.createProgram();
  if (!made) throw new Error('WebGL program');
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('WebGL shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'WebGL shader');
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made) ?? 'WebGL link');
  const places = new Map<string, WebGLUniformLocation | null>();
  return {
    use: () => gl.useProgram(made),
    at: (name: string) => {
      if (!places.has(name)) places.set(name, gl.getUniformLocation(made, name));
      return places.get(name) ?? null;
    },
  };
}
type Program = ReturnType<typeof program>;

const pitch = (20 * Math.PI) / 180;
const fov = (30 * Math.PI) / 180;
const right = [1, 0, 0];
const up = [0, Math.cos(pitch), -Math.sin(pitch)];
const away = [0, -Math.sin(pitch), -Math.cos(pitch)];

export class GrainStage {
  private gl: WebGL2RenderingContext;
  private grains: Program;
  private shadow: Program;
  private blur: Program;
  private floor: Program;
  private pair: Buffers | null = null;
  private furrow = new Uint8Array(96 * 96).fill(128);
  private furrowTex: WebGLTexture;
  private furrowNew = true;
  private soft: { fbo: WebGLFramebuffer; tex: WebGLTexture }[] = [];
  private softSize: [number, number] = [0, 0];
  private view = new Float32Array(16);
  private eye = [0, 0, 0];
  private last: Frame | null = null;

  constructor(private canvas: HTMLCanvasElement, private count: number) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) throw new Error('WebGL 2 is not available');
    this.gl = gl;
    this.grains = program(gl, grainVertex, grainFragment);
    this.shadow = program(gl, shadowVertex, shadowFragment);
    this.blur = program(gl, screenVertex, blurFragment);
    this.floor = program(gl, screenVertex, groundFragment);
    const tex = gl.createTexture();
    if (!tex) throw new Error('WebGL texture');
    this.furrowTex = tex;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  }

  /** Sets the two shapes the next frames move between. */
  setPair(a: Shape, b: Shape) {
    const { gl } = this;
    this.dropPair();
    const vao = gl.createVertexArray();
    if (!vao) return;
    gl.bindVertexArray(vao);
    const own: WebGLBuffer[] = [];
    [a, b].forEach((shape, side) => {
      [shape.place, shape.facing, shape.colour].forEach((data, k) => {
        const buffer = gl.createBuffer();
        if (!buffer) return;
        own.push(buffer);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        const slot = side * 3 + k;
        gl.enableVertexAttribArray(slot);
        if (k === 2) gl.vertexAttribPointer(slot, 4, gl.UNSIGNED_BYTE, true, 0, 0);
        else gl.vertexAttribPointer(slot, 4, gl.FLOAT, false, 0, 0);
      });
    });
    gl.bindVertexArray(null);
    this.pair = { vao, own };
  }

  private dropPair() {
    if (!this.pair) return;
    this.pair.own.forEach((buffer) => this.gl.deleteBuffer(buffer));
    this.gl.deleteVertexArray(this.pair.vao);
    this.pair = null;
  }

  /** Matches the drawing buffer to the element. Returns true when the size changed. */
  fit(ratio: number) {
    const w = Math.max(1, Math.round(this.canvas.clientWidth * ratio));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * ratio));
    if (this.canvas.width === w && this.canvas.height === h) return false;
    this.canvas.width = w;
    this.canvas.height = h;
    return true;
  }

  smoothPile() {
    this.furrow.fill(128);
    this.furrowNew = true;
  }

  /** Presses a furrow where the pointer is, given its place on the canvas from -1 to 1. Returns true if it touched the heap. */
  press(x: number, y: number) {
    if (!this.last) return false;
    const { zoom, shift } = this.last;
    const tan = Math.tan(fov / 2);
    const aspect = this.canvas.width / this.canvas.height;
    const px = (x - shift[0]) * tan * aspect;
    const py = (y - shift[1]) * tan;
    const ray = [0, 1, 2].map((i) => away[i] + right[i] * px + up[i] * py);
    const t = (0.5 - this.eye[1]) / ray[1];
    if (!Number.isFinite(t) || t < 0 || !zoom) return false;
    const cx = ((this.eye[0] + ray[0] * t) / (pileSpan.x * 2) + 0.5) * 96;
    const cz = ((this.eye[2] + ray[2] * t) / (pileSpan.z * 2) + 0.5) * 96;
    if (cx < -6 || cx > 102 || cz < -9 || cz > 105) return false;
    const rx = 3.4;
    const rz = rx * (pileSpan.x / pileSpan.z);
    for (let j = Math.max(0, Math.floor(cz - rz * 2.4)); j <= Math.min(95, cz + rz * 2.4); j += 1)
      for (let i = Math.max(0, Math.floor(cx - rx * 2.4)); i <= Math.min(95, cx + rx * 2.4); i += 1) {
        const d = Math.hypot((i - cx) / rx, (j - cz) / rz);
        const now = this.furrow[j * 96 + i];
        const dip = 128 - 70 * Math.exp(-d * d * 1.3);
        const rim = 128 + 17 * Math.exp(-Math.pow((d - 1.55) / 0.42, 2));
        this.furrow[j * 96 + i] = d < 1.15 ? Math.min(now, dip) : now >= 122 ? Math.max(now, rim) : now;
      }
    this.furrowNew = true;
    return true;
  }

  private look(frame: Frame) {
    const dist = 6.9 / frame.zoom;
    this.eye = [0, frame.look + Math.sin(pitch) * dist, Math.cos(pitch) * dist];
    const f = 1 / Math.tan(fov / 2);
    const aspect = this.canvas.width / this.canvas.height;
    const [near, far] = [0.5, 40];
    const dot = (v: number[]) => v[0] * this.eye[0] + v[1] * this.eye[1] + v[2] * this.eye[2];
    const row = (v: number[], k: number) => [v[0] * k, v[1] * k, v[2] * k, -dot(v) * k];
    const x = row(right, f / aspect);
    const y = row(up, f);
    const z = row(away, 1);
    const depth = z.map((v, i) => v * ((far + near) / (far - near)) + (i === 3 ? (-2 * far * near) / (far - near) : 0));
    const shifted = [x.map((v, i) => v + z[i] * frame.shift[0]), y.map((v, i) => v + z[i] * frame.shift[1]), depth, z];
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) this.view[c * 4 + r] = shifted[r][c];
    return f * this.canvas.height * 0.5;
  }

  private softBuffers() {
    const { gl } = this;
    const w = Math.max(2, Math.round(this.canvas.width / 6));
    const h = Math.max(2, Math.round(this.canvas.height / 6));
    if (this.softSize[0] === w && this.softSize[1] === h) return;
    this.soft.forEach(({ fbo, tex }) => {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(tex);
    });
    this.softSize = [w, h];
    this.soft = [0, 1].map(() => {
      const tex = gl.createTexture() as WebGLTexture;
      const fbo = gl.createFramebuffer() as WebGLFramebuffer;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { fbo, tex };
    });
  }

  private feed(p: Program, frame: Frame, scale: number) {
    const { gl } = this;
    p.use();
    gl.uniformMatrix4fv(p.at('uView'), false, this.view);
    gl.uniform1f(p.at('uMix'), frame.mix);
    gl.uniform1f(p.at('uScale'), scale);
    gl.uniform1f(p.at('uSwayA'), frame.swayA);
    gl.uniform1f(p.at('uSwayB'), frame.swayB);
    gl.uniform1f(p.at('uTurnA'), frame.turnA);
    gl.uniform1f(p.at('uTurnB'), frame.turnB);
    gl.uniform1f(p.at('uPileA'), frame.pileA);
    gl.uniform1f(p.at('uPileB'), frame.pileB);
    gl.uniform2f(p.at('uSpan'), pileSpan.x, pileSpan.z);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.furrowTex);
    gl.uniform1i(p.at('uFurrow'), 0);
  }

  draw(frame: Frame) {
    const { gl } = this;
    if (!this.pair || gl.isContextLost()) return;
    this.last = frame;
    const scale = this.look(frame);
    if (this.furrowNew) {
      gl.bindTexture(gl.TEXTURE_2D, this.furrowTex);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 96, 96, 0, gl.RED, gl.UNSIGNED_BYTE, this.furrow);
      this.furrowNew = false;
    }
    this.softBuffers();
    const [sw, sh] = this.softSize;

    // The shadow: every grain dropped along the light onto the ground, then blurred.
    gl.disable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.soft[0].fbo);
    gl.viewport(0, 0, sw, sh);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.feed(this.shadow, frame, scale / 6);
    gl.bindVertexArray(this.pair.vao);
    gl.drawArrays(gl.POINTS, 0, this.count);
    gl.bindVertexArray(null);
    this.blur.use();
    gl.uniform1i(this.blur.at('uTex'), 0);
    for (const [from, to, dx, dy] of [[0, 1, 1.1 / sw, 0], [1, 0, 0, 1.1 / sh]] as const) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.soft[to].fbo);
      gl.bindTexture(gl.TEXTURE_2D, this.soft[from].tex);
      gl.uniform2f(this.blur.at('uStep'), dx, dy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // The ground, then the grains.
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    this.floor.use();
    gl.bindTexture(gl.TEXTURE_2D, this.soft[0].tex);
    gl.uniform1i(this.floor.at('uTex'), 0);
    gl.uniform3f(this.floor.at('uTop'), ...frame.ground.top);
    gl.uniform3f(this.floor.at('uFoot'), ...frame.ground.foot);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    this.feed(this.grains, frame, scale);
    gl.uniform3f(this.grains.at('uRight'), right[0], right[1], right[2]);
    gl.uniform3f(this.grains.at('uUp'), up[0], up[1], up[2]);
    gl.uniform3f(this.grains.at('uAway'), away[0], away[1], away[2]);
    gl.bindVertexArray(this.pair.vao);
    gl.drawArrays(gl.POINTS, 0, this.count);
    gl.bindVertexArray(null);
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  }

  destroy() {
    this.dropPair();
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}
