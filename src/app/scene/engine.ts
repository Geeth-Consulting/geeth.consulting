import { buildShape, COUNT, ShapeName, STRIDE } from './shapes';

/**
 * Draws the site's 3D objects with WebGL 2 and nothing else. Every object is made of the same 5,000 blocks,
 * and the graphics card moves them from one shape to the next, so a frame costs the processor almost nothing.
 */

/** Where the camera stands, and where on the canvas the object is shown (0 is the middle, 1 the edge). */
export interface View {
  yaw: number;
  pitch: number;
  distance: number;
  x: number;
  y: number;
}

export interface Frame extends View {
  from: ShapeName;
  to: ShapeName;
  /** 0 shows the first shape, 1 the second. */
  morph: number;
}

type Matrix = Float32Array;

const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 side;
layout(location=1) in vec3 inset;
layout(location=2) in vec3 normal;
layout(location=3) in vec4 place0;
layout(location=4) in vec3 size0;
layout(location=5) in vec4 turn0;
layout(location=6) in vec4 place1;
layout(location=7) in vec3 size1;
layout(location=8) in vec4 turn1;
layout(location=9) in vec3 seed;
uniform mat4 camera, sun;
uniform float morph, time;
uniform vec3 tones[4];
out vec3 color, world, face;
out vec4 lit;
out float glow;

vec3 rotate(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }

void main() {
  // Every block starts a little later than the one below it, flies in an arc, and tumbles on the way.
  float t = clamp(morph * 1.7 - seed.x * 0.7, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  float air = sin(t * 3.14159265);
  vec3 center = mix(place0.xyz, place1.xyz, t);
  float swing = air * (0.5 + seed.y * 0.9), c = cos(swing), s = sin(swing);
  center.xz = mat2(c, s, -s, c) * center.xz * (1.0 + air * 0.35 * seed.z);
  center += (seed.yzx - 0.5) * air * vec3(1.9, 1.5, 1.9);
  center.y += sin(time * 0.7 + seed.z * 6.283) * 0.008;

  vec4 turn = normalize(mix(turn0, dot(turn0, turn1) < 0.0 ? -turn1 : turn1, t));
  float tumble = air * (seed.y - 0.5) * 7.0;
  vec4 roll = vec4(normalize(seed - 0.45) * sin(tumble * 0.5), cos(tumble * 0.5));
  turn = vec4(roll.w * turn.xyz + turn.w * roll.xyz + cross(roll.xyz, turn.xyz), roll.w * turn.w - dot(roll.xyz, turn.xyz));

  // A block that is hidden in both shapes still shows while it flies.
  vec3 size = mix(size0, size1, t) + air * 0.012;
  float bevel = min(size.x, min(size.y, size.z)) * 0.13;
  world = center + rotate(turn, side * size * 0.5 - side * inset * bevel);
  face = rotate(turn, normal);
  color = mix(tones[int(place0.w)], tones[int(place1.w)], t);
  glow = mix(step(2.5, place0.w), step(2.5, place1.w), t);
  lit = sun * vec4(world, 1.0);
  gl_Position = camera * vec4(world, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 color, world, face;
in vec4 lit;
in float glow;
uniform vec3 eye, toSun, back;
uniform sampler2DShadow shadows;
uniform float shaded;
out vec4 pixel;

float light(vec3 at) {
  if (shaded < 0.5 || at.x < 0.0 || at.x > 1.0 || at.y < 0.0 || at.y > 1.0) return 1.0;
  float sum = 0.0, texel = 1.3 / float(textureSize(shadows, 0).x);
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) sum += texture(shadows, vec3(at.xy + vec2(x, y) * texel, at.z - 0.0022));
  return sum / 9.0;
}

void main() {
  vec3 n = normalize(face), v = normalize(eye - world), h = normalize(toSun + v);
  float sunlit = max(dot(n, toSun), 0.0) * light(lit.xyz * 0.5 + 0.5);
  float sky = 0.5 + 0.5 * n.y, rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  vec3 shown = color * (0.24 + 0.26 * sky + 0.78 * sunlit) + color * glow * 0.22;
  shown += vec3(1.0, 0.95, 0.88) * pow(max(dot(n, h), 0.0), 38.0) * sunlit * 0.32 + color * rim * 0.2;
  // What is farther away sinks into the background.
  float far = smoothstep(-2.0, 4.2, distance(eye, world) - length(eye));
  pixel = vec4(mix(shown, back, far * 0.82), 1.0);
}`;

const SHADOW_FRAGMENT = `#version 300 es
precision highp float;
void main() {}`;

const FLOOR_VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec2 corner;
uniform mat4 camera, sun;
uniform float ground;
out vec3 world;
out vec4 lit;
void main() {
  world = vec3(corner.x * 5.0, ground, corner.y * 5.0);
  lit = sun * vec4(world, 1.0);
  gl_Position = camera * vec4(world, 1.0);
}`;

const FLOOR_FRAGMENT = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 world;
in vec4 lit;
uniform sampler2DShadow shadows;
out vec4 pixel;
void main() {
  vec3 at = lit.xyz * 0.5 + 0.5;
  float sum = 0.0, texel = 2.6 / float(textureSize(shadows, 0).x);
  for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) sum += texture(shadows, vec3(at.xy + vec2(x, y) * texel, at.z - 0.002));
  pixel = vec4(0.0, 0.0, 0.0, (1.0 - sum / 25.0) * 0.34 * (1.0 - smoothstep(1.6, 4.2, length(world.xz))));
}`;

/** A cube with its edges cut off: they catch the light. */
function block(): Float32Array {
  const out: number[] = [];
  type Corner = [side: number[], axis: number];
  const push = (normal: number[], ...corners: Corner[]) => {
    const at = corners.map(([side, axis]) => side.map((s, i) => s * (i === axis ? 1 : 0.8)));
    const u = at[1].map((n, i) => n - at[0][i]);
    const w = at[2].map((n, i) => n - at[0][i]);
    const cross = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const outside = cross[0] * normal[0] + cross[1] * normal[1] + cross[2] * normal[2] > 0;
    const length = Math.hypot(...normal);
    for (let i = 1; i < corners.length - 1; i++) {
      for (const [side, axis] of outside ? [corners[0], corners[i], corners[i + 1]] : [corners[0], corners[i + 1], corners[i]]) {
        out.push(...side, ...[0, 1, 2].map((n) => (n === axis ? 0 : 1)), ...normal.map((n) => n / length));
      }
    }
  };
  const signs = [-1, 1];
  const make = (pairs: [number, number][]) => pairs.sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  for (let a = 0; a < 3; a++) {
    const b = (a + 1) % 3;
    const c = (a + 2) % 3;
    for (const s of signs) {
      const normal = make([[a, s], [b, 0], [c, 0]]);
      push(normal, ...([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => [make([[a, s], [b, p], [c, q]]), a]) as Corner[]));
    }
    // The edges along this axis.
    for (const p of signs) {
      for (const q of signs) {
        const low = make([[a, -1], [b, p], [c, q]]);
        const high = make([[a, 1], [b, p], [c, q]]);
        push(make([[a, 0], [b, p], [c, q]]), [low, b], [high, b], [high, c], [low, c]);
      }
    }
  }
  for (const x of signs) for (const y of signs) for (const z of signs) push([x, y, z], [[x, y, z], 0], [[x, y, z], 1], [[x, y, z], 2]);
  return new Float32Array(out);
}

function multiply(a: Matrix, b: Matrix): Matrix {
  const out = new Float32Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) out[i * 4 + j] += b[i * 4 + k] * a[k * 4 + j];
  return out;
}

function lookAt(eye: number[]): Matrix {
  const length = Math.hypot(...eye);
  const [zx, zy, zz] = eye.map((n) => n / length);
  const flat = Math.hypot(zx, zz);
  const [xx, xz] = [zz / flat, -zx / flat];
  const [yx, yy, yz] = [zy * xz, zz * xx - zx * xz, -zy * xx];
  return new Float32Array([xx, yx, zx, 0, 0, yy, zy, 0, xz, yz, zz, 0, 0, 0, -length, 1]);
}

const SUN = [2.9, 4.6, 5];
const GROUND = -1.27;

/** Lets the page do something else in between. */
export const pause = (time = 0) => new Promise<void>((resolve) => setTimeout(resolve, time));

export class Engine {
  private readonly gl: WebGL2RenderingContext;
  private readonly programs: Record<'blocks' | 'shadow' | 'floor', WebGLProgram>;
  private readonly places = new Map<WebGLProgram, Map<string, WebGLUniformLocation | null>>();
  private readonly vertices: number;
  private readonly blocks: WebGLVertexArrayObject;
  private readonly floor: WebGLVertexArrayObject;
  private readonly shapes = new Map<ShapeName, WebGLBuffer>();
  private readonly shadowMap: WebGLFramebuffer;
  private readonly sun: Matrix;
  private readonly toSun = SUN.map((n) => n / Math.hypot(...SUN));
  private bound = '';
  private tones = new Float32Array(12);
  private back = new Float32Array(3);
  /** Shadows and a sharp picture; switched off on devices that cannot keep up. */
  fine = true;

  /** Fails when the browser has no WebGL 2; the page then simply goes without the object. */
  constructor(private readonly canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('No WebGL 2');
    this.gl = gl;
    this.programs = { blocks: this.program(VERTEX, FRAGMENT), shadow: this.program(VERTEX, SHADOW_FRAGMENT), floor: this.program(FLOOR_VERTEX, FLOOR_FRAGMENT) };

    const mesh = block();
    this.vertices = mesh.length / 9;
    this.blocks = gl.createVertexArray();
    gl.bindVertexArray(this.blocks);
    this.buffer(mesh);
    for (let i = 0; i < 3; i++) this.attribute(i, 3, 36, i * 12);
    const seeds = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      seeds[i * 3] = Math.random() * 0.55 + (i / COUNT) * 0.45;
      seeds[i * 3 + 1] = Math.random();
      seeds[i * 3 + 2] = Math.random();
    }
    this.buffer(seeds);
    this.attribute(9, 3, 12, 0, 1);

    this.floor = gl.createVertexArray();
    gl.bindVertexArray(this.floor);
    this.buffer(new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]));
    this.attribute(0, 2, 8, 0);

    const size = 1536;
    const depth = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, depth);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, size, size);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.shadowMap = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowMap);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);

    const reach = 3.4;
    this.sun = multiply(new Float32Array([1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -2 / 13, 0, 0, 0, -14 / 13, 1]), lookAt(SUN));
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  /** Takes the colors of the visitor's theme from the canvas's place in the page. */
  readColors(): void {
    const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const read = (name: string) => {
      paint.fillStyle = '#888';
      this.canvas.style.color = `var(${name})`;
      paint.fillStyle = getComputedStyle(this.canvas).color;
      paint.fillRect(0, 0, 1, 1);
      return [...paint.getImageData(0, 0, 1, 1).data].slice(0, 3).map((n) => n / 255);
    };
    const [main, second, quiet, glow, back] = ['--scene-main', '--scene-second', '--scene-quiet', '--scene-glow', '--scene-back'].map(read);
    this.canvas.style.color = '';
    this.tones.set([...main, ...second, ...quiet, ...glow]);
    this.back.set(back);
  }

  draw(frame: Frame, time: number): void {
    const { gl, canvas } = this;
    const density = Math.min(devicePixelRatio, this.fine ? 1.75 : 1);
    const width = Math.round(canvas.clientWidth * density);
    const height = Math.round(canvas.clientHeight * density);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) [canvas.width, canvas.height] = [width, height];

    const key = `${frame.from} ${frame.to}`;
    if (key !== this.bound) {
      gl.bindVertexArray(this.blocks);
      [frame.from, frame.to].forEach((name, i) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, this.shape(name));
        this.attribute(3 + i * 3, 4, STRIDE * 4, 0, 1);
        this.attribute(4 + i * 3, 3, STRIDE * 4, 16, 1);
        this.attribute(5 + i * 3, 4, STRIDE * 4, 28, 1);
      });
      this.bound = key;
    }

    // A narrow canvas needs more distance to show the whole object.
    const aspect = width / height;
    const distance = frame.distance * Math.max(1, 1.12 / aspect);
    const flat = Math.cos(frame.pitch) * distance;
    const eye = [Math.sin(frame.yaw) * flat, Math.sin(frame.pitch) * distance, Math.cos(frame.yaw) * flat];
    const f = 1 / Math.tan(0.31);
    const [near, far] = [0.5, 30];
    const lens = new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, -frame.x, -frame.y, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
    const camera = multiply(lens, lookAt(eye));

    if (this.fine) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowMap);
      gl.viewport(0, 0, 1536, 1536);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      this.drawBlocks(this.programs.shadow, this.sun, frame.morph, time);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const { blocks, floor } = this.programs;
    gl.useProgram(blocks);
    gl.uniform3fv(this.place(blocks, 'eye'), eye);
    gl.uniform3fv(this.place(blocks, 'toSun'), this.toSun);
    gl.uniform3fv(this.place(blocks, 'back'), this.back);
    gl.uniform1f(this.place(blocks, 'shaded'), this.fine ? 1 : 0);
    this.drawBlocks(blocks, camera, frame.morph, time);

    if (this.fine) {
      gl.useProgram(floor);
      gl.uniformMatrix4fv(this.place(floor, 'camera'), false, camera);
      gl.uniformMatrix4fv(this.place(floor, 'sun'), false, this.sun);
      gl.uniform1f(this.place(floor, 'ground'), GROUND);
      gl.enable(gl.BLEND);
      gl.disable(gl.CULL_FACE);
      gl.bindVertexArray(this.floor);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.enable(gl.CULL_FACE);
      gl.disable(gl.BLEND);
    }
  }

  /** Prepares a shape before it is needed, so that scrolling does not wait for it. */
  shape(name: ShapeName): WebGLBuffer {
    let buffer = this.shapes.get(name);
    if (!buffer) this.shapes.set(name, (buffer = this.buffer(buildShape(name))));
    return buffer;
  }

  /** Waits until the graphics card's programs are compiled, so that the page never has to. */
  async ready(): Promise<void> {
    const { gl } = this;
    const later = gl.getExtension('KHR_parallel_shader_compile');
    // Any question about a program stops the page until the graphics card has caught up. This mark can be looked at without that.
    const mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    while (mark && !gl.isContextLost() && gl.getSyncParameter(mark, gl.SYNC_STATUS) !== gl.SIGNALED) await pause(20);
    for (const program of Object.values(this.programs)) {
      while (later && !gl.isContextLost() && !gl.getProgramParameter(program, later.COMPLETION_STATUS_KHR)) await pause(20);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'No program');
      await pause();
    }
  }

  dispose(): void {
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  private drawBlocks(program: WebGLProgram, camera: Matrix, morph: number, time: number): void {
    const { gl } = this;
    gl.useProgram(program);
    gl.uniformMatrix4fv(this.place(program, 'camera'), false, camera);
    gl.uniformMatrix4fv(this.place(program, 'sun'), false, this.sun);
    gl.uniform1f(this.place(program, 'morph'), morph);
    gl.uniform1f(this.place(program, 'time'), time);
    gl.uniform3fv(this.place(program, 'tones'), this.tones);
    gl.bindVertexArray(this.blocks);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, this.vertices, COUNT);
  }

  private place(program: WebGLProgram, name: string): WebGLUniformLocation | null {
    let known = this.places.get(program);
    if (!known) this.places.set(program, (known = new Map()));
    if (!known.has(name)) known.set(name, this.gl.getUniformLocation(program, name));
    return known.get(name)!;
  }

  private attribute(index: number, size: number, stride: number, offset: number, divisor = 0): void {
    this.gl.enableVertexAttribArray(index);
    this.gl.vertexAttribPointer(index, size, this.gl.FLOAT, false, stride, offset);
    this.gl.vertexAttribDivisor(index, divisor);
  }

  private buffer(data: Float32Array): WebGLBuffer {
    const buffer = this.gl.createBuffer();
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, buffer);
    this.gl.bufferData(this.gl.ARRAY_BUFFER, data as Float32Array<ArrayBuffer>, this.gl.STATIC_DRAW);
    return buffer;
  }

  private program(vertex: string, fragment: string): WebGLProgram {
    const { gl } = this;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return program;
  }
}
