/**
 * The shapes the home page's grain takes: a stalk, a milled pile and a packed
 * sack, for each crop. Every shape is the same number of points, so one can
 * turn into the next. There are no picture files behind them, only this maths.
 *
 * Shapes are built from a fixed seed, so they come out the same every time.
 * World units: y is up, z is toward the viewer, and the ground is y = 0.
 */
export const crops = ['padi', 'jagung', 'lada'] as const;
export type CropId = (typeof crops)[number];
export type Grade = 0 | 1 | 2;

export type Shape = {
  /** x, y, z and size of each point. */
  place: Float32Array;
  /** The surface's direction (x, y, z), then how round the point is: 1 is a ball, 0.4 a grain of rice. */
  facing: Float32Array;
  /** Red, green, blue, and how glossy it is, 0 to 255. */
  colour: Uint8Array;
};

type V3 = [number, number, number];
type Rgb = [number, number, number];

/** Reads a colour for a spot on the sack's front (u, v from 0 to 1, top left first), or null for bare weave. */
export type Label = (u: number, v: number) => Rgb | null;

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Shapes are only ever seen from the front and a little above, so points facing away are skipped. */
const seen = (n: V3) => n[1] * 0.34 + n[2] * 0.94 > -0.12;

/** Fills a shape one point at a time. */
class Heap {
  readonly shape: Shape;
  readonly size: number;
  /** With fewer points, each one is drawn larger, so a solid thing still looks solid. */
  gain: number;
  count = 0;
  constructor(size: number) {
    this.size = size;
    this.gain = Math.min(2, Math.sqrt(170000 / size));
    this.shape = { place: new Float32Array(size * 4), facing: new Float32Array(size * 4), colour: new Uint8Array(size * 4) };
  }
  put(p: V3, n: V3, c: Rgb, size: number, round = 1, gloss = 0.25) {
    if (this.count >= this.size) return;
    const i = this.count * 4;
    this.shape.place.set([p[0], p[1], p[2], size * this.gain], i);
    this.shape.facing.set([n[0], n[1], n[2], round], i);
    this.shape.colour.set([clamp(c[0], 0, 255), clamp(c[1], 0, 255), clamp(c[2], 0, 255), clamp(gloss) * 255], i);
    this.count += 1;
  }
  get left() {
    return this.size - this.count;
  }
}

/** A curve through space, as points at even steps with the direction at each. */
function curve(points: V3[], steps = 80) {
  const at = (t: number): V3 => {
    let row = points;
    while (row.length > 1) row = row.slice(1).map((q, i) => add(row[i], add(q, row[i], -1), t));
    return row[0];
  };
  const spots = Array.from({ length: steps + 1 }, (_, i) => at(i / steps));
  return {
    at: (t: number): V3 => {
      const f = clamp(t) * steps;
      const i = Math.min(steps - 1, Math.floor(f));
      return add(spots[i], add(spots[i + 1], spots[i], -1), f - i);
    },
    along: (t: number): V3 => {
      const i = Math.min(steps - 1, Math.floor(clamp(t) * steps));
      return unit(add(spots[i + 1], spots[i], -1));
    },
  };
}
type Curve = ReturnType<typeof curve>;

/** Two directions square to a line, to build rings around it. */
function around(dir: V3): [V3, V3] {
  const side = unit(cross(Math.abs(dir[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], dir));
  return [side, cross(dir, side)];
}

function tube(heap: Heap, rnd: () => number, line: Curve, n: number, radius: (t: number) => number, colour: (t: number) => Rgb, size: number, from = 0, to = 1) {
  for (let i = 0; i < n; i += 1) {
    const t = from + (to - from) * rnd();
    const [a, b] = around(line.along(t));
    const turn = rnd() * Math.PI * 2;
    const out = add([a[0] * Math.cos(turn), a[1] * Math.cos(turn), a[2] * Math.cos(turn)], b, Math.sin(turn));
    const c = colour(t);
    const k = 0.9 + rnd() * 0.2;
    heap.put(add(line.at(t), out, radius(t)), out, [c[0] * k, c[1] * k, c[2] * k], size);
  }
}

/** A long leaf along a curve. `width` is its half width, `cup` folds it up along the middle. */
function leaf(heap: Heap, rnd: () => number, line: Curve, n: number, width: (t: number) => number, side: V3, cup: number, base: Rgb, tip: Rgb, size: number) {
  for (let i = 0; i < n; i += 1) {
    const t = rnd();
    const across = rnd() * 2 - 1;
    const dir = line.along(t);
    const s = unit(add(side, dir, -(side[0] * dir[0] + side[1] * dir[1] + side[2] * dir[2])));
    const up = cross(s, dir);
    const w = width(t);
    const p = add(add(line.at(t), s, across * w), up, Math.abs(across) * w * cup);
    let facing = unit(add(up, s, -Math.sign(across) * cup));
    if (facing[2] < 0) facing = [-facing[0], -facing[1], -facing[2]];
    const vein = 0.9 + 0.1 * Math.sin(across * 34) + (Math.abs(across) < 0.05 ? 0.16 : 0);
    const c = mixRgb(base, tip, smooth(0.45, 1, t + rnd() * 0.12));
    const k = vein * (0.93 + rnd() * 0.14);
    heap.put(p, facing, [c[0] * k, c[1] * k, c[2] * k], size, 1, 0.3);
  }
}

/* ------------------------------------------------------------------ stalks */

function padiStalk(size: number): Shape {
  const heap = new Heap(size);
  const rnd = seeded(7);
  const stem = curve([[-2.35, 0.05, 0.1], [-1.2, 0.95, 0.05], [0.0, 2.15, 0], [1.35, 2.3, 0.05], [2.2, 1.15, 0.15]]);
  const straw: Rgb = [206, 186, 92];
  const green: Rgb = [170, 190, 78];
  tube(heap, rnd, stem, Math.round(size * 0.055), (t) => 0.034 - t * 0.024, (t) => mixRgb(green, straw, smooth(0.2, 0.6, t)), 0.021);

  // A flag leaf, standing up behind the ear as it does on a ripe plant.
  const flag = curve([stem.at(0.3), add(stem.at(0.3), [0.1, 0.75, -0.25]), add(stem.at(0.3), [0.55, 1.6, -0.35]), add(stem.at(0.3), [1.55, 1.75, -0.2])]);
  leaf(heap, rnd, flag, Math.round(size * 0.1), (t) => 0.085 * Math.sin(Math.PI * Math.min(1, 0.16 + t * 0.84)) + 0.004, [0.75, -0.35, 0.55], 0.28, [158, 184, 72], [214, 190, 92], 0.022);
  const low = curve([stem.at(0.08), add(stem.at(0.08), [0.55, 0.32, 0.3]), add(stem.at(0.08), [1.25, 0.36, 0.45]), add(stem.at(0.08), [1.95, -0.02, 0.4])]);
  leaf(heap, rnd, low, Math.round(size * 0.085), (t) => 0.08 * Math.sin(Math.PI * Math.min(1, 0.14 + t * 0.86)) + 0.004, [0.1, 0.85, 0.5], 0.25, [150, 178, 70], [205, 184, 88], 0.022);

  // The branches of the ear, each hung with grains.
  const spots: { p: V3; dir: V3 }[] = [];
  const branches = 15;
  for (let b = 0; b < branches; b += 1) {
    const t = 0.44 + (b / (branches - 1)) * 0.54;
    const root = stem.at(t);
    const dir = stem.along(t);
    const swing = (b % 2 ? 1 : -1) * (0.55 + rnd() * 0.35);
    const long = (1.05 - 0.62 * (b / (branches - 1))) * (0.88 + rnd() * 0.24);
    const out = unit([dir[0] * 0.8 + 0.12 * swing, dir[1] * 0.5 - 0.1 * swing, swing * 0.75]);
    const twig = curve([root, add(root, out, long * 0.42), add(add(root, out, long * 0.78), [0.08, -1, 0], long * 0.28), add(add(root, out, long * 0.95), [0.1, -1, 0], long * 0.78)], 40);
    tube(heap, rnd, twig, Math.round(size * 0.0016), () => 0.006, () => straw, 0.014);
    const grains = Math.round(6 + long * 11);
    for (let g = 0; g < grains; g += 1) {
      const s = 0.2 + (g / (grains - 1)) * 0.8;
      const d = twig.along(s);
      const [a, c] = around(d);
      const turn = g * 2.4 + b;
      const lean = add([a[0] * Math.cos(turn), a[1] * Math.cos(turn), a[2] * Math.cos(turn)], c, Math.sin(turn));
      spots.push({ p: add(twig.at(s), lean, 0.036), dir: unit(add(d, lean, 0.42)) });
    }
  }
  const each = Math.floor((heap.left - 40) / spots.length);
  for (const { p, dir } of spots) {
    const [a, b] = around(dir);
    const ripe = rnd();
    const husk = mixRgb([232, 178, 66], ripe > 0.86 ? [196, 186, 84] : [206, 140, 44], rnd() * 0.7);
    for (let i = 0; i < each; i += 1) {
      // A husk is a pointed barrel with ribs running along it.
      const y = rnd() * 2 - 1;
      const turn = rnd() * Math.PI * 2;
      const r = Math.sqrt(1 - y * y) * (1 - 0.18 * y);
      const out = add([a[0] * Math.cos(turn), a[1] * Math.cos(turn), a[2] * Math.cos(turn)], b, Math.sin(turn));
      const rib = 0.86 + 0.18 * Math.abs(Math.cos(turn * 3));
      const n = unit(add([out[0] * r, out[1] * r, out[2] * r], dir, y * 0.35));
      if (!seen(n)) {
        i -= 1;
        continue;
      }
      heap.put(add(add(p, dir, 0.088 + y * 0.092), out, r * 0.036), n, [husk[0] * rib, husk[1] * rib, husk[2] * rib], 0.0165, 1, 0.35);
    }
  }
  while (heap.left > 0) {
    const s = spots[Math.floor(rnd() * spots.length)];
    heap.put(add(s.p, s.dir, 0.18 + rnd() * 0.05), s.dir, [238, 204, 120], 0.009);
  }
  return heap.shape;
}

function jagungStalk(size: number): Shape {
  const heap = new Heap(size);
  const rnd = seeded(21);
  const from: V3 = [-1.15, 0.72, 0.1];
  const dir = unit([0.86, 0.46, 0.1]);
  const [a, b] = around(dir);
  const long = 2.75;
  const ring = (turn: number): V3 => add([a[0] * Math.cos(turn), a[1] * Math.cos(turn), a[2] * Math.cos(turn)], b, Math.sin(turn));
  const girth = (t: number) => 0.44 * Math.pow(1 - Math.pow(t, 3.2), 0.5) * (0.9 + 0.1 * Math.sin(Math.PI * t)) + 0.012;

  // Kernels in straight rows, each one a rounded pad with a dark seam around it.
  const rows = 16;
  const deep = 33;
  const kernels = Math.round(size * 0.63);
  const tints = Array.from({ length: rows * deep }, () => rnd());
  for (let i = 0; i < kernels; ) {
    const t = Math.pow(rnd(), 0.92);
    const turn = rnd() * Math.PI * 2;
    if (!seen(ring(turn))) continue;
    i += 1;
    const row = (turn / (Math.PI * 2)) * rows;
    const step = t * deep + (Math.floor(row) % 2) * 0.5;
    const u = (row - Math.floor(row)) * 2 - 1;
    const v = (step - Math.floor(step)) * 2 - 1;
    const pad = Math.pow(clamp(1 - Math.pow(Math.abs(u), 3.4)), 0.5) * Math.pow(clamp(1 - Math.pow(Math.abs(v), 3.2)), 0.5);
    const out = ring(turn);
    const tilt = unit(add(add(out, ring(turn + Math.PI / 2), u * Math.abs(u) * 0.75), dir, v * Math.abs(v) * 0.7 + t * t * 0.35));
    const tint = tints[(Math.floor(row) % rows) * deep + (Math.floor(step) % deep)];
    const c = mixRgb(mixRgb([250, 190, 32], [255, 216, 84], tint), [150, 84, 8], 1 - smooth(0.05, 0.62, pad));
    heap.put(add(add(from, dir, t * long), out, girth(t) - 0.055 + pad * 0.055), tilt, c, 0.024, 1, 0.75);
  }

  // Husks peeled back from the foot of the cob.
  const husks: [number, number, number][] = [[0.4, 1.7, 0.7], [1.5, 1.75, 0.86], [2.7, 1.6, 0.62], [3.9, 1.7, 0.78], [5.2, 1.85, 0.95]];
  const foot = add(from, dir, -0.12);
  for (const [turn, reach, open] of husks) {
    const out = ring(turn);
    const line = curve([foot, add(add(foot, dir, 0.42), out, 0.62), add(add(foot, dir, 0.55 * reach), out, 0.62 + open * 0.5), add(add(foot, dir, 0.5 * reach), out, 0.7 + open * 1.0)]);
    leaf(heap, rnd, line, Math.round(size * 0.058), (t) => 0.3 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.8)), 0.8) + 0.01, ring(turn + Math.PI / 2), 0.32, [214, 226, 146], [140, 184, 74], 0.036);
  }
  const shank = curve([add(foot, dir, -0.75), add(foot, dir, -0.35), add(foot, dir, 0.1)]);
  tube(heap, rnd, shank, Math.round(size * 0.03), (t) => 0.085 + t * 0.08, () => [178, 200, 108], 0.026);

  // Dry silk at the tip.
  const top = add(from, dir, long * 0.985);
  const strands = Array.from({ length: 26 }, () => {
    const o = ring(rnd() * Math.PI * 2);
    return curve([top, add(add(top, dir, 0.18), o, 0.05), add(add(top, dir, 0.3 + rnd() * 0.16), o, 0.1 + rnd() * 0.12), add(add(add(top, dir, 0.36), o, 0.2 + rnd() * 0.2), [0, -1, 0], 0.1 + rnd() * 0.24)], 24);
  });
  while (heap.left > 0) {
    const t = rnd();
    heap.put(strands[Math.floor(rnd() * strands.length)].at(t), [0, 0.4, 0.9], mixRgb([232, 196, 120], [150, 84, 40], t), 0.012);
  }
  return heap.shape;
}

function ladaStalk(size: number): Shape {
  const heap = new Heap(size);
  const rnd = seeded(33);
  const vine = curve([[-2.2, 0.75, -0.1], [-1.4, 1.65, -0.1], [-0.4, 2.0, -0.15], [0.7, 2.2, -0.15], [1.5, 1.95, -0.1], [1.95, 2.25, -0.1]]);
  tube(heap, rnd, vine, Math.round(size * 0.055), (t) => 0.05 - 0.022 * t + 0.02 * Math.exp(-Math.pow((((t * 4) % 1) - 0.5) * 9, 2)), (t) => mixRgb([126, 104, 58], [120, 152, 66], t), 0.024);

  // Heart-shaped leaves with a pale middle vein and curved side veins.
  const leaves: { at: number; dir: V3; side: V3; long: number }[] = [
    { at: 0.3, dir: [-0.62, 0.55, 0.3], side: [0.55, 0.7, 0.1], long: 1.12 },
    { at: 0.62, dir: [0.45, 0.72, 0.28], side: [0.85, -0.5, 0.1], long: 1.0 },
    { at: 0.9, dir: [0.62, -0.62, 0.35], side: [0.7, 0.6, 0.1], long: 0.86 },
  ];
  for (const { at, dir, side, long } of leaves) {
    const root = vine.at(at);
    const line = curve([root, add(root, unit(dir), long * 0.5), add(add(root, unit(dir), long), [0, -1, 0], long * 0.22)]);
    const n = Math.round(size * 0.082);
    for (let i = 0; i < n; i += 1) {
      const t = Math.pow(rnd(), 0.9);
      const across = rnd() * 2 - 1;
      const w = long * 0.4 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.85);
      const d = line.along(t);
      const s = unit(add(side, d, -(side[0] * d[0] + side[1] * d[1] + side[2] * d[2])));
      let up = cross(s, d);
      if (up[2] < 0) up = [-up[0], -up[1], -up[2]];
      const wave = Math.sin(t * 9 + Math.abs(across) * 5);
      const vein = Math.abs(across) < 0.035 ? 1.35 : Math.abs(((t * 3.2 - Math.abs(across) * 0.75 + 10) % 0.62) - 0.31) < 0.035 ? 1.2 : 1;
      const k = vein * (0.92 + rnd() * 0.14);
      heap.put(add(add(line.at(t), s, across * w), up, (Math.abs(across) * 0.1 + wave * 0.018) * long), unit(add(add(up, s, -Math.sign(across) * 0.22), d, wave * 0.12)), [52 * k, 116 * k, 58 * k], 0.026, 1, 0.55);
    }
  }

  // Three hanging spikes of berries, mostly green with a few ripening.
  const berries: { p: V3; r: number; c: Rgb }[] = [];
  const spikes: [number, number, number, V3][] = [[0.42, 1.78, 0.098, [0.1, -1, 0.14]], [0.6, 1.36, 0.09, [0.26, -1, 0.05]], [0.24, 1.2, 0.088, [-0.1, -1, 0.02]]];
  const rods: Curve[] = [];
  for (const [at, long, r, way] of spikes) {
    const root = vine.at(at);
    const rod = curve([root, add(root, unit(way), long * 0.45), add(add(root, unit(way), long), [0.12, 0, 0.05], 1)]);
    rods.push(rod);
    const count = Math.round((long / r) * 3.1);
    for (let i = 0; i < count; i += 1) {
      const t = 0.12 + (i / (count - 1)) * 0.86;
      const [a, b] = around(rod.along(t));
      const turn = i * 2.39996;
      const small = 1 - 0.32 * smooth(0.72, 1, t);
      const out = add([a[0] * Math.cos(turn), a[1] * Math.cos(turn), a[2] * Math.cos(turn)], b, Math.sin(turn));
      const ripe = rnd();
      const c: Rgb = ripe > 0.93 ? [226, 98, 44] : ripe > 0.84 ? [214, 176, 62] : mixRgb([124, 172, 62], [92, 146, 56], rnd());
      berries.push({ p: add(rod.at(t), out, r * 0.98 * small), r: r * small * (0.92 + rnd() * 0.14), c });
    }
  }
  for (const rod of rods) tube(heap, rnd, rod, Math.round(size * 0.01), () => 0.02, () => [150, 160, 84], 0.02);
  let i = 0;
  while (heap.left > 0) {
    const { p, r, c } = berries[i % berries.length];
    const z = rnd() * 2 - 1;
    const turn = rnd() * Math.PI * 2;
    const flat = Math.sqrt(1 - z * z);
    const n: V3 = [flat * Math.cos(turn), z, flat * Math.sin(turn)];
    if (!seen(n)) continue;
    i += 1;
    const k = 0.92 + rnd() * 0.16;
    heap.put(add(p, n, r), n, [c[0] * k, c[1] * k, c[2] * k], 0.021, 1, 0.7);
  }
  return heap.shape;
}

/* ------------------------------------------------------------------- piles */

type Milled = { size: number; round: number; gloss: number; tones: [Rgb, number][]; low: number };
const milled: Record<CropId, [Milled, Milled, Milled]> = {
  padi: [
    { size: 0.046, round: 0.36, gloss: 0.3, tones: [[[198, 150, 88], 0.55], [[176, 124, 66], 0.3], [[214, 178, 120], 0.15]], low: 1 },
    { size: 0.045, round: 0.34, gloss: 0.6, tones: [[[250, 247, 236], 0.72], [[238, 233, 216], 0.28]], low: 1 },
    { size: 0.026, round: 0.72, gloss: 0.45, tones: [[[246, 242, 228], 0.7], [[232, 226, 206], 0.3]], low: 0.9 },
  ],
  jagung: [
    { size: 0.07, round: 0.84, gloss: 0.7, tones: [[[250, 184, 34], 0.55], [[255, 206, 72], 0.3], [[232, 150, 22], 0.15]], low: 1.06 },
    { size: 0.03, round: 0.8, gloss: 0.35, tones: [[[252, 204, 74], 0.6], [[244, 184, 50], 0.25], [[255, 228, 140], 0.15]], low: 0.95 },
    { size: 0.017, round: 1, gloss: 0.05, tones: [[[255, 224, 122], 0.7], [[250, 210, 98], 0.3]], low: 0.86 },
  ],
  lada: [
    { size: 0.066, round: 0.94, gloss: 0.35, tones: [[[52, 40, 34], 0.6], [[74, 56, 44], 0.28], [[36, 28, 26], 0.12]], low: 1.04 },
    { size: 0.032, round: 0.78, gloss: 0.15, tones: [[[58, 46, 38], 0.5], [[222, 200, 160], 0.26], [[120, 92, 66], 0.24]], low: 0.95 },
    { size: 0.017, round: 1, gloss: 0.02, tones: [[[120, 102, 82], 0.6], [[92, 76, 62], 0.25], [[176, 156, 126], 0.15]], low: 0.84 },
  ],
};

/** Half the width and depth of a pile, used to turn a pointer position into a furrow. */
export const pileSpan = { x: 2.5, z: 1.5 };

/** How far out from the middle a spot is, on a heap whose foot is not quite round. */
const spread = (x: number, z: number) => {
  const turn = Math.atan2(z / 1.22, x / 2.2);
  return Math.hypot(x / 2.2, z / 1.22) / (1 + 0.045 * Math.sin(turn * 3 + 0.6) + 0.03 * Math.sin(turn * 5 + 2) + 0.012 * Math.sin(turn * 13));
};

/** The height of a poured heap: a slack mound with a second, lower shoulder and slips down its sides. */
function heapHeight(x: number, z: number, low: number) {
  const d = spread(x, z);
  if (d >= 1) return 0;
  const main = 1.12 * Math.pow(1 - smooth(0, 1.02, Math.hypot((x + 0.22) / 2.05, z / 1.18)), 0.92);
  const shoulder = 0.42 * Math.exp(-Math.pow((x - 0.95) / 0.62, 2) - Math.pow((z - 0.1) / 0.55, 2));
  const slips = 0.05 * Math.sin(x * 2.6 + 1 + Math.sin(z * 2.2)) * Math.cos(z * 3.1) + 0.022 * Math.sin(x * 6.4 - z * 5.1) + 0.012 * Math.sin(x * 13 + z * 9);
  const foot = smooth(1, 0.82, d);
  return Math.max(0, (main + shoulder + slips) * low * (0.1 + 0.9 * foot) * smooth(1, 0.97, d));
}

function pile(size: number, crop: CropId, grade: Grade): Shape {
  const heap = new Heap(size);
  heap.gain = 1;
  const rnd = seeded(101 + crops.indexOf(crop) * 17 + grade);
  const kind = milled[crop][grade];
  const pick = () => {
    let r = rnd();
    for (const [c, share] of kind.tones) {
      r -= share;
      if (r <= 0) return c;
    }
    return kind.tones[0][0];
  };
  // A bed of larger points under the grain, or the ground shows through.
  const fine = kind.size < 0.035;
  const bed = Math.round(size * (fine ? 0.26 : 0.13));
  const bedSize = Math.min(0.13, (fine ? 0.055 : 0.078) * Math.sqrt(170000 / size));
  const loose = Math.round(size * 0.035);
  while (heap.left > 0) {
    const under = heap.count < bed;
    const stray = heap.left <= loose;
    const turn = rnd() * Math.PI * 2;
    // Strays roll out past the foot of the heap, thinner the further they go.
    const d = stray ? 0.96 + Math.pow(rnd(), 2.4) * 0.36 : Math.sqrt(rnd());
    const x = Math.cos(turn) * d * 2.24;
    const z = Math.sin(turn) * d * 1.25;
    const y = heapHeight(x, z, kind.low);
    if (!stray && spread(x, z) > (under ? 0.93 : 1)) continue;
    const e = 0.03;
    const slope = unit([heapHeight(x - e, z, kind.low) - heapHeight(x + e, z, kind.low), 2 * e, heapHeight(x, z - e, kind.low) - heapHeight(x, z + e, kind.low)]);
    if (!seen(slope)) continue;
    const c = under ? kind.tones[0][0] : pick();
    const k = under ? (fine ? 0.95 : 0.84) : 0.9 + rnd() * 0.18;
    const s = under ? bedSize : kind.size * (0.86 + rnd() * 0.28);
    heap.put([x, y + (under ? -0.3 * bedSize : s * (0.2 + rnd() * 0.5)), z], slope, [c[0] * k, c[1] * k, c[2] * k], s, under ? 1 : clamp(kind.round * (0.9 + rnd() * 0.2)), under ? 0 : kind.gloss);
  }
  return heap.shape;
}

/* -------------------------------------------------------------------- sack */

function sack(size: number, label: Label): Shape {
  const heap = new Heap(size);
  const rnd = seeded(404);
  const tall = 2.2;
  // The front is laid out in rows, like threads, so the printing on it stays sharp.
  const cols = Math.floor(Math.sqrt(size * 0.86 * 0.74));
  const rows = Math.floor((size * 0.86) / cols);
  const front = cols * rows;
  while (heap.left > 0) {
    const i = heap.count;
    const isFront = i < front;
    const v = isFront ? (Math.floor(i / cols) + 0.3 + rnd() * 0.4) / rows : rnd(); // 0 at the foot, 1 at the seam
    const u = isFront ? (((i % cols) + 0.3 + rnd() * 0.4) / cols) * 2 - 1 : (rnd() < 0.5 ? -1 : 1) * (1 - Math.pow(rnd(), 2) * 0.3);
    // Full and square at the foot, pulled in a little below the seam, with the corners left as ears.
    const full = Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.9));
    const wide = 0.76 + 0.07 * full - 0.045 * Math.exp(-Math.pow((v - 0.9) / 0.07, 2)) - 0.1 * Math.exp(-v * 22);
    const deep = 0.5 * Math.pow(clamp(1 - Math.pow(v, 6)), 0.6) * (0.72 + 0.28 * full) + 0.015;
    const bulge = Math.pow(clamp(1 - Math.pow(Math.abs(u), 3.4)), 0.55);
    const pull = smooth(0.62, 0.95, v);
    const crease = (0.022 * Math.sin(u * 8 + v * 7) + 0.012 * Math.sin(u * 19 - v * 11)) * pull + 0.01 * Math.sin(v * 17 + u * 3) * (1 - v);
    const side = isFront ? 1 : -1;
    const lift = 0.05 * Math.pow(Math.abs(u), 5) * smooth(0.9, 1, v) + 0.035 * Math.pow(Math.abs(u), 4) * Math.exp(-v * 9);
    const p: V3 = [u * wide, v * tall + 0.01 + lift, side * (deep * bulge + crease)];
    const n = unit([
      Math.sign(u) * Math.pow(Math.abs(u), 2.6) * 1.5 - Math.cos(u * 8 + v * 7) * 0.3 * pull,
      0.42 * smooth(0.55, 0.95, v) - 0.5 * Math.exp(-v * 13),
      side * (bulge + 0.12),
    ]);
    const print = isFront ? label((u + 1) / 2, 1 - v) : null;
    const seam = v > 0.948 && v < 0.962 && Math.sin(u * 84) > -0.2;
    const base: Rgb = seam ? [206, 62, 40] : print ?? [250, 245, 228];
    const weave = 0.96 + 0.04 * Math.sign(Math.sin(u * 150) * Math.sin(v * 200));
    const k = weave * (0.98 + rnd() * 0.04);
    heap.put(p, n, [base[0] * k, base[1] * k, base[2] * k], 0.0185, 1, 0.06);
  }
  return heap.shape;
}

export function makeStalk(crop: CropId, size: number): Shape {
  return crop === 'padi' ? padiStalk(size) : crop === 'jagung' ? jagungStalk(size) : ladaStalk(size);
}
export const makePile = (crop: CropId, grade: Grade, size: number): Shape => pile(size, crop, grade);
export const makeSack = (size: number, label: Label): Shape => sack(size, label);
