/**
 * A small kit for building the house in code: boxes, turned shapes, leaves and
 * ink lines, each belonging to a part that knows when and how it arrives.
 *
 * Nothing here imports anything, so the bake script can run it in Node as is.
 */

export type V3 = readonly [number, number, number];

/** What a surface is made of. The renderer's shader reads these numbers. */
export const mat = {
  paint: 0, timber: 1, tile: 2, stairTile: 3, stone: 4, glaze: 5, leaf: 6, glow: 7,
  ground: 8, carved: 9, fringe: 10, weave: 11, tea: 12, far: 13, path: 14, flower: 15, food: 16,
} as const;
export type Mat = (typeof mat)[keyof typeof mat];

/** How a part arrives: `from` is where it flies in from, `swing` turns it on a hinge, `grow` scales it up. */
export type Arrival = {
  /** When it starts, 0 to 1 through the build. */
  at: number;
  /** How long it takes, in the same units. */
  takes?: number;
  from?: V3;
  /** Degrees about the upright axis at `hinge`. */
  swing?: number;
  hinge?: V3;
  grow?: boolean;
  /** Degrees of tumble while flying in. */
  tilt?: number;
};

/** A flat patch whose soft light is stored in the light picture. */
export type Chart = {
  name: string;
  origin: V3;
  u: V3;
  v: V3;
  normal: V3;
  /** Place in the light picture, in pixels. */
  x: number;
  y: number;
  w: number;
  h: number;
};

export type Lit = readonly string[] | 'vertex' | number | { sky: number; lamp: number };

export type BoxOptions = {
  mat: Mat;
  colour: number;
  part: Arrival;
  /** Names of the light patches its faces use, else light kept at the corners. A number is a fixed brightness. */
  lit?: Lit;
  /** Rotation in degrees: about x, then z, then y. */
  turn?: V3;
  /** Faces to leave out because nothing can see them: any of 'x','X','y','Y','z','Z' (capital is the positive side). */
  skip?: string;
  /** Cuts along the longest side, so light kept at corners can change along it. */
  cuts?: number;
  seed?: number;
  /** Draw this box's edges in the opening drawing. */
  ink?: number;
};

const rad = Math.PI / 180;
export const atlasSize = 1024;

/** Repeatable random numbers, so the page and the bake script build the same house. */
export function dice(seed: number) {
  let s = seed >>> 0 || 1;
  return (a = 0, b = 1) => {
    s = Math.imul(s ^ (s >>> 15), 2246822519) + 1;
    s = Math.imul(s ^ (s >>> 13), 3266489917) >>> 0;
    return a + ((s >>> 8) / 16777216) * (b - a);
  };
}

function turner([x, y, z]: V3): (p: V3) => V3 {
  if (!x && !y && !z) return (p) => p;
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(x * rad), Math.sin(x * rad), Math.cos(y * rad), Math.sin(y * rad), Math.cos(z * rad), Math.sin(z * rad)];
  return ([a, b, c]) => {
    const [b1, c1] = [b * cx - c * sx, b * sx + c * cx];
    const [a2, b2] = [a * cz - b1 * sz, a * sz + b1 * cz];
    return [a2 * cy + c1 * sy, b2, -a2 * sy + c1 * cy];
  };
}

const faces: readonly { key: string; n: V3; u: V3; v: V3 }[] = [
  { key: 'X', n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] },
  { key: 'x', n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
  { key: 'Y', n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] },
  { key: 'y', n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  { key: 'Z', n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
  { key: 'z', n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
];
const edges: readonly (readonly [V3, V3])[] = (() => {
  const list: (readonly [V3, V3])[] = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) list.push([[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]);
  return list;
})();

/** The finished geometry, ready to hand to the graphics card. */
export type Mesh = {
  count: number;
  place: Float32Array;
  /** Normal, then material. */
  facing: Int8Array;
  /** Colour, then a random number for the part. */
  colour: Uint8Array;
  /** Position on the face and the face's size, in millimetres. */
  face: Int16Array;
  /** Light: patch coordinates, or the corner's own number, then which of the two. */
  light: Uint16Array;
  /** Where the part turns or grows from (cm), and when it starts. */
  pivot: Int16Array;
  /** Flight in decimetres, and the swing or tilt in units of 2 degrees. */
  move: Int8Array;
  /** Length, kind (0 fly, 1 swing, 2 grow), spare, spare. */
  how: Uint8Array;
  index: Uint32Array;
  /** The index runs ground, then everything solid, then leaves. These are where the second and third start. */
  ground: number;
  leaves: number;
  /** How many corners keep their own light. */
  corners: number;
  /** Ink lines: from, to, width, seed. */
  ink: Float32Array;
};

export class Kit {
  place: number[] = [];
  facing: number[] = [];
  colour: number[] = [];
  face: number[] = [];
  light: number[] = [];
  pivot: number[] = [];
  move: number[] = [];
  how: number[] = [];
  soil: number[] = [];
  solid: number[] = [];
  green: number[] = [];
  ink: number[] = [];
  corners = 0;
  charts = new Map<string, Chart>();
  private shelf = { x: 1, y: 1, tall: 0 };
  private inkSeed = 1;

  /** Declares a flat patch and finds it room in the light picture. `perMetre` is its detail. */
  chart(name: string, origin: V3, u: V3, v: V3, normal: V3, perMetre: number) {
    const w = Math.max(3, Math.round(Math.hypot(...u) * perMetre));
    const h = Math.max(3, Math.round(Math.hypot(...v) * perMetre));
    const s = this.shelf;
    if (s.x + w + 3 > atlasSize) {
      s.y += s.tall + 3;
      s.x = 1;
      s.tall = 0;
    }
    if (s.y + h + 2 > atlasSize) throw new Error(`No room left in the light picture for ${name}`);
    this.charts.set(name, { name, origin, u, v, normal, x: s.x, y: s.y, w, h });
    s.x += w + 3;
    s.tall = Math.max(s.tall, h);
  }

  /** Adds one corner and returns its number. */
  point(p: V3, n: V3, o: { mat: Mat; colour: number; part: Arrival; lit?: Lit; seed?: number }, uv: readonly [number, number], size: readonly [number, number], centre: V3) {
    const id = this.place.length / 3;
    this.place.push(...p);
    const len = Math.hypot(...n) || 1;
    this.facing.push(Math.round((n[0] / len) * 127), Math.round((n[1] / len) * 127), Math.round((n[2] / len) * 127), o.mat);
    this.colour.push((o.colour >> 16) & 255, (o.colour >> 8) & 255, o.colour & 255, Math.round((o.seed ?? 0.5) * 255));
    const mm = (v: number) => Math.round(Math.min(32, Math.max(-32, v)) * 1000);
    this.face.push(mm(uv[0]), mm(uv[1]), mm(size[0]), mm(size[1]));

    const lit = o.lit ?? 'vertex';
    if (typeof lit === 'number') this.light.push(Math.round(lit * 1000), 0, 2, 0);
    else if (typeof lit === 'object' && 'sky' in lit) this.light.push(Math.round(lit.sky * 1000), Math.round(lit.lamp * 1000), 2, 0);
    else {
      let used = false;
      if (lit !== 'vertex')
        for (const [i, name] of lit.entries()) {
          const c = this.charts.get(name);
          if (!c) throw new Error(`No light patch called ${name}`);
          // A face turned away tries the next patch; the last one takes whatever is left, such as a board's thin edges.
          if (i < lit.length - 1 && c.normal[0] * n[0] + c.normal[1] * n[1] + c.normal[2] * n[2] < -0.3 * len) continue;
          const d: V3 = [p[0] - c.origin[0], p[1] - c.origin[1], p[2] - c.origin[2]];
          const along = (a: V3) => Math.min(1, Math.max(0, (d[0] * a[0] + d[1] * a[1] + d[2] * a[2]) / (a[0] ** 2 + a[1] ** 2 + a[2] ** 2)));
          this.light.push(Math.round((c.x + 0.5 + along(c.u) * (c.w - 1)) * 32), Math.round((c.y + 0.5 + along(c.v) * (c.h - 1)) * 32), 1, 0);
          used = true;
          break;
        }
      if (!used) {
        // Too small for a patch: this corner keeps its own light, by number.
        this.light.push(this.corners & 65535, this.corners >> 16, 0, 0);
        this.corners += 1;
      }
    }

    const { part } = o;
    const pivot = part.hinge ?? centre;
    this.pivot.push(Math.round(pivot[0] * 100), Math.round(pivot[1] * 100), Math.round(pivot[2] * 100), Math.round(part.at * 10000));
    const f = part.from ?? [0, 0, 0];
    const dm = (v: number) => Math.round(Math.min(12.7, Math.max(-12.7, v)) * 10);
    this.move.push(dm(f[0]), dm(f[1]), dm(f[2]), Math.round((part.swing ?? part.tilt ?? 0) / 2));
    this.how.push(Math.round((part.takes ?? 0.06) * 1000), part.swing !== undefined ? 1 : part.grow ? 2 : 0, 0, 0);
    return id;
  }

  quad(a: number, b: number, c: number, d: number, leaf = false) {
    (leaf ? this.green : this.solid).push(a, b, c, a, c, d);
  }

  /** A box given its middle and its full size. */
  box(middle: V3, size: V3, o: BoxOptions) {
    const spin = turner(o.turn ?? [0, 0, 0]);
    const half: V3 = [size[0] / 2, size[1] / 2, size[2] / 2];
    const at = (q: V3): V3 => {
      const r = spin([q[0] * half[0], q[1] * half[1], q[2] * half[2]]);
      return [middle[0] + r[0], middle[1] + r[1], middle[2] + r[2]];
    };
    for (const f of faces) {
      if (o.skip?.includes(f.key)) continue;
      const n = spin(f.n);
      const axis = (a: V3) => Math.abs(a[0]) * size[0] + Math.abs(a[1]) * size[1] + Math.abs(a[2]) * size[2];
      const [su, sv] = [axis(f.u), axis(f.v)];
      const wide = su >= sv;
      const [nu, nv] = [wide ? (o.cuts ?? 1) : 1, wide ? 1 : (o.cuts ?? 1)];
      const ids: number[] = [];
      for (let j = 0; j <= nv; j += 1)
        for (let i = 0; i <= nu; i += 1) {
          const [s, t] = [(i / nu) * 2 - 1, (j / nv) * 2 - 1];
          const q: V3 = [f.n[0] + f.u[0] * s + f.v[0] * t, f.n[1] + f.u[1] * s + f.v[1] * t, f.n[2] + f.u[2] * s + f.v[2] * t];
          // The grain always runs along the longer side.
          const uv: [number, number] = wide ? [(s * su) / 2, (t * sv) / 2] : [(t * sv) / 2, (s * su) / 2];
          ids.push(this.point(at(q), n, o, uv, wide ? [su / 2, sv / 2] : [sv / 2, su / 2], middle));
        }
      for (let j = 0; j < nv; j += 1)
        for (let i = 0; i < nu; i += 1) {
          const k = j * (nu + 1) + i;
          this.quad(ids[k], ids[k + 1], ids[k + nu + 2], ids[k + nu + 1]);
        }
    }
    if (o.ink) for (const [a, b] of edges) this.line(at(a), at(b), o.ink);
  }

  /** A flat four-cornered panel, seen from both sides when `both` is set. */
  panel(corners: readonly [V3, V3, V3, V3], size: readonly [number, number], o: Omit<BoxOptions, 'turn'> & { both?: boolean }) {
    const [a, b, , d] = corners;
    const e: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const g: V3 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const n: V3 = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
    const mid: V3 = [0, 1, 2].map((i) => corners.reduce((sum, c) => sum + c[i], 0) / 4) as unknown as V3;
    const uvs = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const;
    for (const side of o.both ? [1, -1] : [1]) {
      const ids = corners.map((c, i) => this.point(c, [n[0] * side, n[1] * side, n[2] * side], o, [(uvs[i][0] * size[0]) / 2, (uvs[i][1] * size[1]) / 2], [size[0] / 2, size[1] / 2], mid));
      if (o.mat === mat.ground) this.soil.push(ids[0], ids[1], ids[2], ids[0], ids[2], ids[3]);
      else if (side > 0) this.quad(ids[0], ids[1], ids[2], ids[3]);
      else this.quad(ids[3], ids[2], ids[1], ids[0]);
    }
  }

  /** A turned shape (a plate, a glass, a lamp) from its outline of [radius, height] pairs. */
  turned(base: V3, outline: readonly (readonly [number, number])[], sides: number, o: Omit<BoxOptions, 'turn' | 'skip'>, inside = false) {
    const rows: number[][] = [];
    for (let k = 0; k + 1 < outline.length; k += 1) {
      const [[r0, y0], [r1, y1]] = [outline[k], outline[k + 1]];
      const s = inside ? -1 : 1;
      const slope: readonly [number, number] = [(y1 - y0) * s, (r0 - r1) * s];
      for (const [r, y] of [[r0, y0], [r1, y1]] as const) {
        const row: number[] = [];
        for (let i = 0; i <= sides; i += 1) {
          const a = (i / sides) * Math.PI * 2;
          const [c, d] = [Math.cos(a), Math.sin(a)];
          row.push(this.point([base[0] + c * r, base[1] + y, base[2] - d * r], [c * slope[0], slope[1] || 0.0001, -d * slope[0]], o, [c * r, d * r], [9, 9], base));
        }
        rows.push(row);
      }
      const [low, high] = [rows[rows.length - 2], rows[rows.length - 1]];
      for (let i = 0; i < sides; i += 1) if (inside) this.quad(high[i], high[i + 1], low[i + 1], low[i]);
      else this.quad(low[i], low[i + 1], high[i + 1], high[i]);
    }
    if (o.ink)
      for (const [r, y] of [outline[0], outline[outline.length - 1]])
        for (let i = 0; i < 12; i += 1) {
          const p = (k: number): V3 => [base[0] + Math.cos((k / 12) * Math.PI * 2) * r, base[1] + y, base[2] - Math.sin((k / 12) * Math.PI * 2) * r];
          this.line(p(i), p(i + 1), o.ink);
        }
  }

  /** A round stem through `points`, each with its own radius. */
  stem(points: readonly V3[], radius: readonly number[], sides: number, o: Omit<BoxOptions, 'turn' | 'skip'>) {
    let last: number[] | null = null;
    let run = 0;
    points.forEach((p, k) => {
      if (k) run += Math.hypot(p[0] - points[k - 1][0], p[1] - points[k - 1][1], p[2] - points[k - 1][2]);
      const row: number[] = [];
      for (let i = 0; i <= sides; i += 1) {
        const a = (i / sides) * Math.PI * 2;
        const n: V3 = [Math.cos(a), 0, -Math.sin(a)];
        row.push(this.point([p[0] + n[0] * radius[k], p[1], p[2] + n[2] * radius[k]], n, o, [run, (i / sides) * radius[0] * 6.28], [9, 9], points[0]));
      }
      if (last) for (let i = 0; i < sides; i += 1) this.quad(last[i], last[i + 1], row[i + 1], row[i]);
      last = row;
    });
  }

  /** A rounded lump: rice, kuih, a bulb, a bush far away. */
  ball(c: V3, r: V3, sides: number, o: Omit<BoxOptions, 'turn' | 'skip'> & { rough?: number; half?: boolean }) {
    const roll = dice(Math.round((c[0] * 91 + c[1] * 47 + c[2] * 13) * 100) + 7);
    const rings = Math.max(3, Math.round(sides / 2));
    const bumps = Array.from({ length: (rings + 1) * sides }, () => 1 + roll(-1, 1) * (o.rough ?? 0));
    const ids: number[] = [];
    for (let j = 0; j <= rings; j += 1)
      for (let i = 0; i <= sides; i += 1) {
        const phi = (j / rings) * (o.half ? Math.PI / 2 : Math.PI);
        const th = (i / sides) * Math.PI * 2;
        const n: V3 = [Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)];
        const k = j === 0 || (j === rings && !o.half) ? 1 : bumps[j * sides + (i % sides)];
        ids.push(this.point([c[0] + n[0] * r[0] * k, c[1] + n[1] * r[1] * k, c[2] + n[2] * r[2] * k], [n[0] / r[0], n[1] / r[1], n[2] / r[2]], o, [th * r[0], phi * r[1]], [9, 9], [c[0], c[1] - (o.half ? 0 : r[1]), c[2]]));
      }
    const row = sides + 1;
    for (let j = 0; j < rings; j += 1) for (let i = 0; i < sides; i += 1) this.quad(ids[j * row + i], ids[j * row + i + 1], ids[(j + 1) * row + i + 1], ids[(j + 1) * row + i], o.mat === mat.leaf);
  }

  /** One leaf: a bent strip from `root` along `way`, `wide` at its widest, drooping as it goes. */
  leaf(root: V3, way: V3, long: number, wide: number, droop: number, steps: number, o: { mat: Mat; colour: number; part: Arrival; lit: number; lamp?: number; seed?: number; fold?: number; base?: V3 }) {
    const flat = Math.hypot(way[0], way[2]) || 1e-4;
    const side: V3 = [-way[2] / flat, 0, way[0] / flat];
    const w = Math.hypot(...way);
    let p: V3 = root;
    let d: [number, number, number] = [way[0] / w, way[1] / w, way[2] / w];
    let last: number[] | null = null;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const half = (wide / 2) * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)) ** 0.7 * (t > 0.98 ? 0.1 : 1);
      const n: V3 = [side[1] * d[2] - side[2] * d[1], side[2] * d[0] - side[0] * d[2], side[0] * d[1] - side[1] * d[0]];
      const up = n[1] < 0 ? -1 : 1;
      const fold = (o.fold ?? 0.25) * half;
      const ids = [-1, 0, 1].map((s) =>
        this.point(
          [p[0] + side[0] * s * half, p[1] + side[1] * s * half + (s ? fold : 0), p[2] + side[2] * s * half],
          [n[0] * up - side[0] * s * 0.35, n[1] * up, n[2] * up - side[2] * s * 0.35],
          { ...o, lit: { sky: o.lit * (0.75 + 0.25 * t), lamp: o.lamp ?? 0 } },
          [t * long, s * half],
          [long, wide / 2],
          o.base ?? root,
        ),
      );
      if (last) {
        this.quad(last[0], last[1], ids[1], ids[0], true);
        this.quad(last[1], last[2], ids[2], ids[1], true);
      }
      last = ids;
      const s = long / steps;
      p = [p[0] + d[0] * s, p[1] + d[1] * s, p[2] + d[2] * s];
      const drop = d[1] - (droop / steps) * (0.4 + t * 1.2);
      const k = Math.hypot(d[0], drop, d[2]);
      d = [d[0] / k, drop / k, d[2] / k];
    }
  }

  /** An ink line of the opening drawing. It overshoots its corners a little, as a ruled line does. */
  line(a: V3, b: V3, width = 1) {
    this.inkSeed += 1;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    if (len < 0.01) return;
    const over = Math.min(0.07, len * 0.05) / len;
    const at = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    this.ink.push(...at(-over), ...at(1 + over), width, (this.inkSeed * 0.618034) % 1);
  }

  path(points: readonly V3[], width = 1) {
    for (let i = 0; i + 1 < points.length; i += 1) this.line(points[i], points[i + 1], width);
  }

  done(): Mesh {
    return {
      count: this.place.length / 3,
      place: new Float32Array(this.place),
      facing: new Int8Array(this.facing),
      colour: new Uint8Array(this.colour),
      face: new Int16Array(this.face),
      light: new Uint16Array(this.light),
      pivot: new Int16Array(this.pivot),
      move: new Int8Array(this.move),
      how: new Uint8Array(this.how),
      index: new Uint32Array(this.soil.concat(this.solid, this.green)),
      ground: this.soil.length,
      leaves: this.soil.length + this.solid.length,
      corners: this.corners,
      ink: new Float32Array(this.ink),
    };
  }
}
