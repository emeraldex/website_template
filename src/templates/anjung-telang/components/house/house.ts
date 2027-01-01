import { dice, Kit, mat, type Arrival, type Mesh, type V3 } from './mesh';

/**
 * The blue timber house, in metres, built from parts.
 *
 * It follows the plan in data/rooms.ts: one unit of the plan is 1.7 cm, the
 * road is towards +z, and the garden is on the left (-x). Twelve posts stand
 * where the plan's rooms meet. When a client's own house replaces this one,
 * this file is what changes; after editing it, run scripts/anjung-telang/bake.sh.
 *
 * Objects, food, plants and buildings only: no people and no animals.
 */

export const X = [-5.87, -2.64, 2.55, 6.04] as const;
export const Z = [-4.93, 0.26, 4.93] as const;
export const floorY = 1.6;
export const plateY = 4.35;
export const stair = { x: -4.25, wide: 1.7, steps: 8, rise: 0.2, run: 0.3, top: 4.98 } as const;
export const door = { from: 2.45, to: 3.85 } as const;
export const table = { x: 0.1, z: 3.03, long: 3.5, wide: 0.98, y: floorY + 0.74 } as const;
/** Where the lamps hang: three over the long table, two on the porch, one on the veranda. */
export const lamps: readonly V3[] = [
  [-1.05, floorY + 1.78, 3.03], [0.1, floorY + 1.78, 3.03], [1.25, floorY + 1.78, 3.03],
  [-5.1, floorY + 2.1, 3.5], [-3.4, floorY + 2.1, 4.3], [-4.25, floorY + 2.1, -1.4],
];

const c = {
  wall: 0x3a45a8, wallDeep: 0x232a6b, trim: 0xf6f3e8, cream: 0xefe9d8, timber: 0x8a5a38, timberDark: 0x54321f, timberPale: 0xb98a5c, floor: 0xa06e45,
  tile: 0xa05a3a, stone: 0xbdb9ae, stairWhite: 0xefebe0, pandan: 0x2f6b4a, leaf: 0x3f7d4c, leafPale: 0x76a85a, telang: 0x4a55c8,
  brass: 0xd0a04a, plate: 0xf2f0ea, blueTea: 0x2c38b0, lime: 0xa9c83c, chilli: 0xa62b1f, coconut: 0xfaf6ec, kuihPink: 0xd9799b, kuihGreen: 0x5d9a4e, gula: 0x6e3714,
} as const;

/** Mixes a colour lighter or darker by a small random amount, as real boards and tiles vary. */
function vary(colour: number, by: number) {
  const k = (v: number) => Math.round(Math.min(255, Math.max(0, v * (1 + by))));
  return (k((colour >> 16) & 255) << 16) | (k((colour >> 8) & 255) << 8) | k(colour & 255);
}

/** The roof: a long hipped roof with a smaller gable over the porch. */
const roof = { eaveY: 3.92, ridgeY: 7.95, halfDepth: 5.68, halfLong: 6.72, halfRidge: 3.7, mid: (X[0] + X[3]) / 2 } as const;
const gable = { x: -4.25, half: 2.17, eaveY: 3.93, ridgeY: 5.98, front: 6.45, back: 2.3, face: 6.12 } as const;

type Opening = { a: number; b: number; lo: number; hi: number };

export function buildHouse(light = false): { mesh: Mesh; kit: Kit } {
  const kit = new Kit();
  const roll = dice(41);
  const fly = (at: number, from: V3, takes = 0.07, tilt = 0): Arrival => ({ at, from, takes, tilt });
  const width = X[2] - X[1];
  const deep = Z[2] - Z[1];

  /* ------------------------------------------------ patches of soft light */
  kit.chart('ground', [-13, 0.012, 13], [26, 0, 0], [0, 0, -22], [0, 1, 0], 14);
  kit.chart('roofFront', [-6.72 + roof.mid, roof.eaveY + 0.1, roof.halfDepth], [13.44, 0, 0], [0, 4.03, -5.68], [0, 0.816, 0.578], 9);
  kit.chart('roofLeft', [roof.mid - 6.72, roof.eaveY + 0.1, -5.68], [0, 0, 11.36], [3.02, 4.03, 0], [-0.8, 0.6, 0], 9);
  kit.chart('roofRight', [roof.mid + 6.72, roof.eaveY + 0.1, 5.68], [0, 0, -11.36], [-3.02, 4.03, 0], [0.8, 0.6, 0], 9);
  kit.chart('gableL', [gable.x - gable.half, gable.eaveY + 0.09, gable.back], [0, 0, gable.front - gable.back], [gable.half, 2.05, 0], [-0.687, 0.727, 0], 14);
  kit.chart('gableR', [gable.x + gable.half, gable.eaveY + 0.09, gable.front], [0, 0, gable.back - gable.front], [-gable.half, 2.05, 0], [0.687, 0.727, 0], 14);
  kit.chart('gableFace', [gable.x - gable.half, gable.eaveY, gable.face + 0.03], [gable.half * 2, 0, 0], [0, 2.05, 0], [0, 0, 1], 26);
  kit.chart('veranda', [X[0], floorY + 0.005, Z[2]], [X[1] - X[0], 0, 0], [0, 0, Z[0] - Z[2]], [0, 1, 0], 30);
  kit.chart('verandaCeiling', [X[0], plateY - 0.075, Z[0]], [X[1] - X[0], 0, 0], [0, 0, Z[2] - Z[0]], [0, -1, 0], 16);
  kit.chart('roomFloor', [X[1], floorY + 0.005, Z[2]], [width, 0, 0], [0, 0, -deep], [0, 1, 0], 56);
  kit.chart('roomCeiling', [X[1], plateY - 0.075, Z[1]], [width, 0, 0], [0, 0, deep], [0, -1, 0], 32);
  kit.chart('front', [X[1], floorY - 0.35, Z[2] + 0.045], [X[3] - X[1], 0, 0], [0, 3.1, 0], [0, 0, 1], 28);
  kit.chart('frontIn', [X[2], floorY, Z[2] - 0.045], [-width, 0, 0], [0, 2.75, 0], [0, 0, -1], 40);
  kit.chart('left', [X[1] - 0.045, floorY, Z[0]], [0, 0, Z[2] - Z[0]], [0, 2.75, 0], [-1, 0, 0], 28);
  kit.chart('leftIn', [X[1] + 0.045, floorY, Z[2]], [0, 0, -deep], [0, 2.75, 0], [1, 0, 0], 40);
  kit.chart('backIn', [X[1], floorY, Z[1] + 0.045], [width, 0, 0], [0, 2.75, 0], [0, 0, 1], 44);
  kit.chart('rightIn', [X[2] - 0.045, floorY, Z[1]], [0, 0, deep], [0, 2.75, 0], [-1, 0, 0], 44);
  kit.chart('right', [X[3] + 0.045, floorY - 0.35, Z[2]], [0, 0, Z[0] - Z[2]], [0, 3.1, 0], [1, 0, 0], 16);
  kit.chart('tableTop', [table.x - table.long / 2, table.y + 0.005, table.z + table.wide / 2], [table.long, 0, 0], [0, 0, -table.wide], [0, 1, 0], 130);
  kit.chart('screen', [X[2] - 0.11, floorY + 1.04, table.z - 0.7], [0, 0, 1.4], [0, 1.4, 0], [-1, 0, 0], 60);
  kit.chart('mat', [table.x - 2.2, floorY + 0.018, table.z + 1.25], [4.4, 0, 0], [0, 0, -2.5], [0, 1, 0], 60);

  /* -------------------------------------------------- posts and the frame */
  let k = 0;
  for (const x of X)
    for (const z of Z) {
      const at = 0.02 + k * 0.007;
      kit.box([x, 0.13, z], [0.52, 0.26, 0.52], { mat: mat.stone, colour: vary(c.stone, roll(-0.06, 0.06)), part: { at, grow: true, takes: 0.05 }, seed: roll(), ink: 1 });
      kit.box([x, 0.26 + (plateY - 0.26) / 2, z], [0.2, plateY - 0.26, 0.2], { mat: mat.timber, colour: vary(c.timberDark, roll(-0.05, 0.12)), part: fly(at + 0.035, [0, 9, 0], 0.09, 8), cuts: 9, seed: roll(), ink: 1.4 });
      k += 1;
    }
  for (const z of Z) kit.box([(X[0] + X[3]) / 2, floorY - 0.24, z], [X[3] - X[0] + 0.5, 0.26, 0.14], { mat: mat.timber, colour: c.timberDark, part: fly(0.17, [-12, 0.8, 0], 0.07), cuts: 14, seed: roll(), ink: 1.2 });
  for (const x of X) kit.box([x, floorY - 0.2, 0], [0.13, 0.2, Z[2] - Z[0] + 0.4], { mat: mat.timber, colour: c.timberDark, part: fly(0.19, [0, 0.8, 12], 0.07), cuts: 10, seed: roll() });
  for (let i = 0; i < 13; i += 1) kit.box([0.08, floorY - 0.1, Z[0] + 0.3 + i * 0.77], [X[3] - X[0], 0.1, 0.07], { mat: mat.timber, colour: c.timber, part: fly(0.2 + i * 0.003, [0, 4, 0], 0.05), cuts: 8, skip: 'Y', seed: roll() });
  // The edge of the floor, painted.
  kit.box([(X[0] + X[3]) / 2, floorY - 0.07, Z[2] + 0.13], [X[3] - X[0] + 0.36, 0.2, 0.05], { mat: mat.paint, colour: c.trim, part: fly(0.3, [0, 0, 6], 0.06), cuts: 12, seed: 0.3, ink: 1.2 });
  kit.box([X[0] - 0.13, floorY - 0.07, 0], [0.05, 0.2, Z[2] - Z[0] + 0.3], { mat: mat.paint, colour: c.trim, part: fly(0.3, [-6, 0, 0], 0.06), cuts: 10, seed: 0.4, ink: 1.2 });

  /* --------------------------------------------------------------- floors */
  const lane = 0.19;
  for (let i = 0; i * lane < X[1] - X[0]; i += 1) {
    const x = X[0] + (i + 0.5) * lane;
    kit.box([x, floorY - 0.02, 0], [lane - 0.006, 0.04, Z[2] - Z[0] + 0.2], { mat: mat.timber, colour: vary(c.floor, roll(-0.14, 0.1)), part: fly(0.22 + i * 0.003, [0, 5, 0], 0.06, 4), lit: ['veranda'], skip: 'y', seed: roll() });
  }
  for (let i = 0; i * lane < deep; i += 1) {
    const z = Z[1] + (i + 0.5) * lane;
    kit.box([(X[1] + X[2]) / 2, floorY - 0.02, z], [width, 0.04, lane - 0.006], { mat: mat.timber, colour: vary(c.floor, roll(-0.14, 0.1)), part: fly(0.24 + i * 0.003, [6, 4, 0], 0.06, 4), lit: ['roomFloor'], skip: 'y', seed: roll() });
  }
  kit.box([(X[1] + X[3]) / 2, floorY - 0.03, (Z[0] + Z[1]) / 2], [X[3] - X[1], 0.05, Z[1] - Z[0]], { mat: mat.timber, colour: c.floor, part: fly(0.25, [0, 5, 0]), lit: 0.1 });
  kit.box([(X[2] + X[3]) / 2, floorY - 0.03, (Z[1] + Z[2]) / 2], [X[3] - X[2], 0.05, deep], { mat: mat.timber, colour: c.floor, part: fly(0.25, [0, 5, 0]), lit: 0.1 });

  /* ---------------------------------------------------------------- walls */
  /** A wall of lapped boards along x or z, leaving its openings clear. */
  function wall(run: 'x' | 'z', fixed: number, from: number, to: number, out: 1 | -1, holes: readonly Opening[], o: { lit: string; colour: number; at: number; ink?: number; low?: number }) {
    const board = 0.196;
    const low = o.low ?? floorY;
    const rows = Math.ceil((plateY - low) / board);
    for (let r = 0; r < rows; r += 1) {
      const lo = low + r * board;
      const hi = Math.min(lo + board, plateY);
      const cutsAt = [from, to];
      for (const h of holes) if (hi > h.lo + 0.02 && lo < h.hi - 0.02) cutsAt.push(h.a, h.b);
      cutsAt.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cutsAt.length; i += 2) {
        const [a, b] = [cutsAt[i], cutsAt[i + 1]];
        if (b - a < 0.03) continue;
        const mid = (a + b) / 2;
        const part = fly(o.at + r * 0.0105 + i * 0.004, run === 'x' ? [roll(-2, 2), 0.3, out * 7] : [out * 7, 0.3, roll(-2, 2)], 0.06, 10);
        kit.box(run === 'x' ? [mid, (lo + hi) / 2, fixed + out * 0.03] : [fixed + out * 0.03, (lo + hi) / 2, mid], run === 'x' ? [b - a, hi - lo + 0.012, 0.022] : [0.022, hi - lo + 0.012, b - a], {
          mat: mat.paint, colour: vary(o.colour, roll(-0.07, 0.05)), part, lit: [o.lit], skip: run === 'x' ? (out > 0 ? 'z' : 'Z') : out > 0 ? 'x' : 'X', turn: run === 'x' ? [out * -3.2, 0, 0] : [0, 0, out * 3.2], seed: roll(),
        });
        if (o.ink && r % 2 === 0) kit.line(run === 'x' ? [a, lo, fixed + 0.06 * out] : [fixed + 0.06 * out, lo, a], run === 'x' ? [b, lo, fixed + 0.06 * out] : [fixed + 0.06 * out, lo, b], o.ink);
      }
    }
  }
  /** The plain inside face of a wall: upright boards, cream above a blue dado. */
  function lining(run: 'x' | 'z', fixed: number, from: number, to: number, out: 1 | -1, holes: readonly Opening[], lit: string, at: number) {
    const board = 0.215;
    const count = Math.round((to - from) / board);
    const wide = (to - from) / count;
    const dado = floorY + 0.86;
    for (let i = 0; i < count; i += 1) {
      const mid = from + (i + 0.5) * wide;
      const spans: [number, number][] = [[floorY, plateY]];
      for (const h of holes)
        if (mid > h.a && mid < h.b)
          for (let s = spans.length - 1; s >= 0; s -= 1) {
            const [a, b] = spans[s];
            if (h.hi <= a || h.lo >= b) continue;
            spans.splice(s, 1);
            if (h.lo > a) spans.push([a, h.lo]);
            if (h.hi < b) spans.push([h.hi, b]);
          }
      for (const [a, b] of spans)
        for (const [lo, hi, colour] of [[a, Math.min(b, dado), c.wall], [Math.max(a, dado), b, c.cream]] as const) {
          if (hi - lo < 0.02) continue;
          const part = fly(at + i * 0.003, [0, 6, 0], 0.06, 4);
          kit.box(run === 'x' ? [mid, (lo + hi) / 2, fixed + out * 0.035] : [fixed + out * 0.035, (lo + hi) / 2, mid], run === 'x' ? [wide - 0.005, hi - lo, 0.02] : [0.02, hi - lo, wide - 0.005], {
            mat: mat.paint, colour: vary(colour, roll(-0.03, 0.03)), part, lit: [lit], skip: run === 'x' ? (out > 0 ? 'z' : 'Z') : out > 0 ? 'x' : 'X', seed: roll(),
          });
        }
    }
    if (!holes.some((h) => h.lo < dado && h.hi > dado)) {
      const mid = (from + to) / 2;
      kit.box(run === 'x' ? [mid, dado, fixed + out * 0.055] : [fixed + out * 0.055, dado, mid], run === 'x' ? [to - from, 0.055, 0.035] : [0.035, 0.055, to - from], { mat: mat.paint, colour: c.trim, part: fly(at + 0.08, [0, 3, 0]), lit: [lit], seed: roll() });
    }
  }

  const sill = floorY + 0.78;
  const head = floorY + 2.08;
  const fret = floorY + 2.5;
  const roomWindows: Opening[] = [0, 1, 2].map((i) => ({ a: -2.2 + i * 1.43, b: -2.2 + i * 1.43 + 1.25, lo: sill, hi: fret }));
  const sideWindow: Opening = { a: 3.55, b: 5.05, lo: sill, hi: fret };
  const verandaWindows: Opening[] = [{ a: -3.9, b: -2.4, lo: sill, hi: fret }, { a: -1.5, b: 0, lo: sill, hi: fret }];
  const doorway: Opening = { a: door.from, b: door.to, lo: floorY - 0.1, hi: fret };
  const farWindows: Opening[] = [{ a: 1.6, b: 3.1, lo: sill, hi: fret }, { a: -3.4, b: -1.9, lo: sill, hi: fret }];

  wall('x', Z[2], X[1], X[3], 1, [...roomWindows, sideWindow], { lit: 'front', colour: c.wall, at: 0.3, ink: 0.55 });
  wall('z', X[1], Z[0], Z[2], -1, [...verandaWindows, doorway], { lit: 'left', colour: c.wall, at: 0.32, ink: 0.5 });
  wall('z', X[3], Z[0], Z[2], 1, farWindows, { lit: 'right', colour: c.wall, at: 0.34, ink: 0.5 });
  kit.box([(X[0] + X[3]) / 2 + 1.6, (floorY + plateY) / 2, Z[0]], [X[3] - X[1], plateY - floorY, 0.06], { mat: mat.paint, colour: c.wall, part: { at: 0.42, takes: 0.05, grow: true }, lit: 0.45 });
  lining('x', Z[2], X[1] + 0.05, X[2] - 0.05, -1, roomWindows, 'frontIn', 0.4);
  lining('z', X[1], Z[1] + 0.05, Z[2] - 0.05, 1, [doorway], 'leftIn', 0.41);
  lining('x', Z[1], X[1] + 0.05, X[2] - 0.05, 1, [], 'backIn', 0.38);
  lining('z', X[2], Z[1] + 0.05, Z[2] - 0.05, -1, [], 'rightIn', 0.39);
  const core: Arrival = { at: 0.43, takes: 0.05, grow: true };
  // Solid cores, so no daylight leaks between the boards.
  kit.box([X[2], (floorY + plateY) / 2, (Z[1] + Z[2]) / 2], [0.03, plateY - floorY, deep], { mat: mat.paint, colour: c.wallDeep, part: core, lit: 0.1 });
  kit.box([(X[1] + X[2]) / 2, (floorY + plateY) / 2, Z[1]], [width, plateY - floorY, 0.03], { mat: mat.paint, colour: c.wallDeep, part: core, lit: 0.1 });
  // What can be glimpsed through the other windows: a dim back wall a metre in.
  kit.box([X[1] + 1.2, (floorY + plateY) / 2, (Z[0] + Z[1]) / 2], [0.03, plateY - floorY, Z[1] - Z[0]], { mat: mat.paint, colour: c.cream, part: core, lit: 0.14 });
  kit.box([(X[2] + X[3]) / 2, (floorY + plateY) / 2, Z[2] - 1.2], [X[3] - X[2], plateY - floorY, 0.03], { mat: mat.paint, colour: c.cream, part: core, lit: 0.14 });
  kit.box([X[3] - 1.2, (floorY + plateY) / 2, 0], [0.03, plateY - floorY, Z[2] - Z[0]], { mat: mat.paint, colour: c.cream, part: core, lit: 0.14 });

  /* ------------------------------------- frames, fretwork, shutters, door */
  function opening(run: 'x' | 'z', fixed: number, out: 1 | -1, h: Opening, o: { at: number; swing: readonly [number, number]; leaf: 'louvre' | 'door' | 'none'; lit: string; inner?: string }) {
    const depth = 0.15;
    const place = (along: number, y: number, off = 0): V3 => (run === 'x' ? [along, y, fixed + off] : [fixed + off, y, along]);
    const size = (along: number, y: number, thick: number): V3 => (run === 'x' ? [along, y, thick] : [thick, y, along]);
    const frame = { mat: mat.paint, colour: c.trim, lit: 'vertex' as const, ink: 0.9, cuts: 3 };
    const fall = (n: number) => fly(o.at + n * 0.008, run === 'x' ? [0, 1, out * 5] : [out * 5, 1, 0], 0.06);
    const t = 0.085;
    const bottom = o.leaf === 'door' ? floorY : h.lo;
    kit.box(place(h.a + t / 2, (bottom + h.hi) / 2), size(t, h.hi - bottom, depth), { ...frame, part: fall(0), seed: roll() });
    kit.box(place(h.b - t / 2, (bottom + h.hi) / 2), size(t, h.hi - bottom, depth), { ...frame, part: fall(1), seed: roll() });
    kit.box(place((h.a + h.b) / 2, h.hi - t / 2), size(h.b - h.a, t, depth), { ...frame, part: fall(2), seed: roll() });
    kit.box(place((h.a + h.b) / 2, head), size(h.b - h.a, 0.06, depth - 0.02), { ...frame, part: fall(3), seed: roll() });
    if (o.leaf !== 'door') kit.box(place((h.a + h.b) / 2, h.lo, out * 0.03), size(h.b - h.a + 0.14, 0.07, depth + 0.1), { ...frame, part: fall(4), seed: roll() });
    // The carved panel above, with the light coming through it.
    const [fa, fb, fy] = [h.a + t, h.b - t, [head + 0.03, h.hi - t] as const];
    const corners = [place(out * (run === 'x' ? 1 : -1) > 0 ? fa : fb, fy[0]), place(out * (run === 'x' ? 1 : -1) > 0 ? fb : fa, fy[0]), place(out * (run === 'x' ? 1 : -1) > 0 ? fb : fa, fy[1]), place(out * (run === 'x' ? 1 : -1) > 0 ? fa : fb, fy[1])] as const;
    kit.panel(corners, [fb - fa, fy[1] - fy[0]], { mat: mat.carved, colour: c.trim, part: fall(5), both: true, seed: 0.5 });
    const inkPetals = Math.round((fb - fa) / 0.32);
    for (let i = 0; i < inkPetals; i += 1) {
      const mid = fa + ((i + 0.5) * (fb - fa)) / inkPetals;
      const y = (fy[0] + fy[1]) / 2;
      for (const [dx, dy] of [[0.11, 0.11], [0.11, -0.11], [0.14, 0], [0, 0.13]]) kit.line(place(mid - dx, y - dy, out * 0.06), place(mid + dx, y + dy, out * 0.06), 0.5);
    }
    if (o.leaf === 'none') return;
    // Two leaves, hinged at the sides.
    const clear = (h.b - h.a - t * 2) / 2;
    const [lo, hi] = o.leaf === 'door' ? [floorY + 0.03, head - 0.04] : [h.lo + 0.045, head - 0.04];
    ([0, 1] as const).forEach((side) => {
      const hingeAt = side ? h.b - t : h.a + t;
      const hinge = place(hingeAt, (lo + hi) / 2, out * 0.07);
      const sign = (run === 'x' ? 1 : -1) * out * (side ? 1 : -1);
      const open = o.swing[side] * sign;
      const a = open * (Math.PI / 180);
      // Built where it ends up (open); its arrival swings it there from closed.
      const at = (along: number, y: number, off = 0): V3 => {
        const dx = along - hingeAt;
        const [lx, lz] = run === 'x' ? [dx, off] : [off, dx];
        return [hinge[0] + lx * Math.cos(a) + lz * Math.sin(a), y, hinge[2] - lx * Math.sin(a) + lz * Math.cos(a)];
      };
      const part: Arrival = { at: o.at + 0.24 + side * 0.012 + roll(0, 0.02), takes: 0.13, swing: -open, hinge };
      const turn = (x = 0): V3 => (run === 'x' ? [x, open, 0] : [0, open, x]);
      const s = side ? -1 : 1;
      const [e0, e1] = [hingeAt, hingeAt + s * (clear - 0.01)];
      const mid = (e0 + e1) / 2;
      const stile = 0.07;
      const leafBox = (along: number, y: number, w: number, tall: number, thick: number, tip: number, colour: number, more: object = {}) =>
        kit.box(at(along, y), size(w, tall, thick), { mat: mat.paint, colour, part, turn: turn(tip), seed: roll(), ...more });
      const white = o.leaf === 'door' ? c.wallDeep : c.trim;
      leafBox(e0 + (s * stile) / 2, (lo + hi) / 2, stile, hi - lo, 0.04, 0, white, { ink: 0.8, cuts: 2 });
      leafBox(e1 - (s * stile) / 2, (lo + hi) / 2, stile, hi - lo, 0.04, 0, white, { ink: 0.8, cuts: 2 });
      for (const y of [lo + stile / 2, o.leaf === 'door' ? lo + 0.95 : (lo + hi) / 2, hi - stile / 2]) leafBox(mid, y, clear - stile * 2, stile, 0.036, 0, white);
      const panels = o.leaf === 'door' ? ([[lo + 0.985, hi - stile]] as const) : ([[lo + stile, (lo + hi) / 2 - stile / 2], [(lo + hi) / 2 + stile / 2, hi - stile]] as const);
      for (const [p0, p1] of panels) {
        const slats = Math.round((p1 - p0) / 0.066);
        for (let i = 0; i < slats; i += 1) {
          const y = p0 + ((i + 0.5) * (p1 - p0)) / slats;
          leafBox(mid, y, clear - stile * 2, 0.066, 0.011, out * (run === 'x' ? 1 : -1) * -42, o.leaf === 'door' ? c.telang : c.trim);
          if (i % 2) kit.line(at(e0 + s * stile, y), at(e1 - s * stile, y), 0.45);
        }
      }
      if (o.leaf === 'door') leafBox(mid, lo + 0.51, clear - stile * 2, 0.86, 0.022, 0, c.telang, { ink: 0.6 });
    });
  }
  roomWindows.forEach((h, i) => opening('x', Z[2], 1, h, { at: 0.52 + i * 0.012, swing: [98, 98], leaf: 'louvre', lit: 'front' }));
  opening('x', Z[2], 1, sideWindow, { at: 0.56, swing: [64, 38], leaf: 'louvre', lit: 'front' });
  opening('z', X[1], -1, verandaWindows[0], { at: 0.54, swing: [70, 96], leaf: 'louvre', lit: 'left' });
  opening('z', X[1], -1, verandaWindows[1], { at: 0.55, swing: [104, 84], leaf: 'louvre', lit: 'left' });
  opening('z', X[1], -1, doorway, { at: 0.53, swing: [168, 168], leaf: 'door', lit: 'left' });
  farWindows.forEach((h) => opening('z', X[3], 1, h, { at: 0.56, swing: [80, 60], leaf: 'louvre', lit: 'right' }));
  // White corner boards.
  for (const [x, z] of [[X[3], Z[2]], [X[1], Z[2]]] as const) kit.box([x, (floorY + plateY) / 2, z], [0.24, plateY - floorY, 0.24], { mat: mat.paint, colour: c.trim, part: fly(0.5, [3, 0, 5]), cuts: 6, seed: roll(), ink: 1 });

  /* ------------------------------------------------------------- railings */
  function rail(run: 'x' | 'z', fixed: number, from: number, to: number, at: number) {
    const place = (along: number, y: number): V3 => (run === 'x' ? [along, y, fixed] : [fixed, y, along]);
    const size = (along: number, y: number, t: number): V3 => (run === 'x' ? [along, y, t] : [t, y, along]);
    const mid = (from + to) / 2;
    const part = fly(at, run === 'x' ? [0, 0.5, 6] : [-6, 0.5, 0]);
    kit.box(place(mid, floorY + 0.84), size(to - from, 0.06, 0.11), { mat: mat.paint, colour: c.trim, part, cuts: 8, seed: roll(), ink: 0.9 });
    kit.box(place(mid, floorY + 0.13), size(to - from, 0.055, 0.07), { mat: mat.paint, colour: c.trim, part, cuts: 8, seed: roll(), ink: 0.7 });
    const n = Math.round((to - from) / 0.17);
    for (let i = 1; i < n; i += 1) {
      const along = from + ((to - from) * i) / n;
      const p = fly(at + 0.02 + i * 0.001, [0, 3, 0], 0.05, 30);
      kit.box(place(along, floorY + 0.29), [0.045, 0.28, 0.045], { mat: mat.paint, colour: c.trim, part: p, seed: roll() });
      kit.box(place(along, floorY + 0.62), [0.045, 0.39, 0.045], { mat: mat.paint, colour: c.trim, part: p, seed: roll() });
      kit.box(place(along, floorY + 0.43), [0.075, 0.05, 0.075], { mat: mat.paint, colour: c.wall, part: p, seed: roll() });
      kit.line(place(along, floorY + 0.16), place(along, floorY + 0.81), 0.55);
    }
  }
  const [s0, s1] = [stair.x - stair.wide / 2, stair.x + stair.wide / 2];
  rail('z', X[0], Z[0] + 0.1, Z[1] - 0.1, 0.56);
  rail('z', X[0], Z[1] + 0.1, Z[2] - 0.1, 0.57);
  rail('x', Z[2], X[0] + 0.1, s0 - 0.05, 0.58);
  rail('x', Z[2], s1 + 0.05, X[1] - 0.12, 0.585);
  for (const x of [s0 - 0.05, s1 + 0.05]) kit.box([x, floorY + 0.5, Z[2]], [0.13, 1, 0.13], { mat: mat.paint, colour: c.trim, part: fly(0.58, [0, 3, 0]), seed: roll(), ink: 0.9 });

  /* ---------------------------------------------------- the tiled stairs */
  for (let i = 0; i < stair.steps; i += 1) {
    const top = floorY - i * stair.rise;
    const front = stair.top + 0.1 + (i + 1) * stair.run;
    const part = fly(0.4 + (stair.steps - i) * 0.009, [0, 2.2, 3.5], 0.06);
    kit.box([stair.x, top / 2, front - stair.run / 2], [stair.wide, top, stair.run], { mat: mat.stairTile, colour: c.stairWhite, part, lit: 'vertex', skip: 'zy', cuts: 1, seed: i / 8, ink: 0.9 });
    for (const s of [-1, 1]) kit.box([stair.x + s * (stair.wide / 2 + 0.11), (top + 0.16) / 2, front - stair.run / 2], [0.22, top + 0.16, stair.run], { mat: mat.stone, colour: 0xe9e5da, part, skip: 'zy', seed: 0.2 + i * 0.05 });
  }
  for (const s of [-1, 1]) {
    const x = stair.x + s * (stair.wide / 2 + 0.11);
    const z = stair.top + 0.1 + stair.steps * stair.run + 0.2;
    kit.box([x, 0.42, z], [0.4, 0.84, 0.4], { mat: mat.stone, colour: 0xe9e5da, part: fly(0.49, [0, 3, 2]), seed: 0.7, ink: 0.9 });
    kit.box([x, 0.87, z], [0.5, 0.07, 0.5], { mat: mat.paint, colour: c.wall, part: fly(0.5, [0, 3, 2]), seed: 0.7, ink: 0.7 });
  }

  /* ------------------------------------------------------------- ceilings */
  for (let i = 0; i < 17; i += 1) kit.box([X[0] + 0.095 + i * 0.19, plateY - 0.06, 0], [0.184, 0.02, Z[2] - Z[0]], { mat: mat.paint, colour: vary(c.cream, roll(-0.04, 0.02)), part: fly(0.5 + i * 0.002, [0, 5, 0]), lit: ['verandaCeiling'], skip: 'Y', seed: roll() });
  for (let i = 0; i < 24; i += 1) kit.box([(X[1] + X[2]) / 2, plateY - 0.06, Z[1] + 0.097 + i * 0.1945], [width, 0.02, 0.188], { mat: mat.paint, colour: vary(c.cream, roll(-0.04, 0.02)), part: fly(0.5 + i * 0.002, [0, 5, 0]), lit: ['roomCeiling'], skip: 'Y', seed: roll() });
  for (const x of [-1.6, -0.5, 0.6, 1.7]) kit.box([x, plateY - 0.15, (Z[1] + Z[2]) / 2], [0.11, 0.17, deep], { mat: mat.timber, colour: c.timber, part: fly(0.48, [0, 6, 0]), cuts: 7, seed: roll() });
  for (const z of [-3.2, -1.5, 1.96, 3.6]) kit.box([(X[0] + X[1]) / 2, plateY - 0.15, z], [X[1] - X[0], 0.17, 0.11], { mat: mat.timber, colour: c.timber, part: fly(0.48, [0, 6, 0]), cuts: 4, seed: roll() });
  kit.box([(X[1] + X[3]) / 2 + 2.5, plateY - 0.03, 0], [X[3] - X[2] + 1, 0.03, Z[2] - Z[0]], { mat: mat.paint, colour: c.cream, part: fly(0.5, [0, 5, 0]), lit: 0.2 });

  /* ----------------------------------------------------------------- roof */
  const up = { z: roof.halfDepth, y: roof.ridgeY - roof.eaveY };
  const slope = Math.hypot(up.z, up.y);
  const pitch = Math.atan2(up.y, up.z) * (180 / Math.PI);
  const endRun = roof.halfLong - roof.halfRidge;
  const endSlope = Math.hypot(endRun, up.y);
  const endPitch = Math.atan2(up.y, endRun) * (180 / Math.PI);
  // Rafters and the ridge, seen before the tiles cover them.
  kit.box([roof.mid, roof.ridgeY - 0.12, 0], [roof.halfRidge * 2, 0.22, 0.1], { mat: mat.timber, colour: c.timber, part: fly(0.44, [0, 8, 0]), lit: 0.6, seed: roll() });
  for (let i = 0; i < 12; i += 1) {
    const x = roof.mid - roof.halfRidge + (i * roof.halfRidge * 2) / 11;
    for (const s of [1, -1]) kit.box([x, (roof.eaveY + roof.ridgeY) / 2 - 0.09, (s * up.z) / 2], [0.07, 0.13, slope - 0.1], { mat: mat.timber, colour: c.timber, part: fly(0.45 + i * 0.004, [0, 7, s * 3], 0.07, 12), lit: 0.55, turn: [s * pitch, 0, 0], seed: roll() });
  }
  for (const s of [1, -1])
    for (const e of [1, -1]) {
      const a: V3 = [roof.mid + e * roof.halfRidge, roof.ridgeY, 0];
      const b: V3 = [roof.mid + e * roof.halfLong, roof.eaveY, s * roof.halfDepth];
      kit.line(a, b, 1.5);
    }
  // The back is never seen, so it is one plain sheet.
  kit.panel([[roof.mid + roof.halfLong, roof.eaveY, -up.z], [roof.mid - roof.halfLong, roof.eaveY, -up.z], [roof.mid - roof.halfRidge, roof.ridgeY, 0], [roof.mid + roof.halfRidge, roof.ridgeY, 0]], [13, 7], { mat: mat.tile, colour: c.tile, part: fly(0.56, [0, 6, -4]), lit: 0.9 });
  // Under the tiles, so the eaves are not see-through.
  const under = { mat: mat.timber, colour: c.timberPale, lit: 'vertex' as const, seed: 0.4 };
  for (let i = 0; i < 12; i += 1) {
    const [x0, x1] = [roof.mid - roof.halfLong + (i * roof.halfLong) / 6, roof.mid - roof.halfLong + ((i + 1) * roof.halfLong) / 6];
    const deepIn = 0.9;
    const t = deepIn / up.z;
    const limit = (x: number) => Math.min(roof.mid + roof.halfLong - endRun * t, Math.max(roof.mid - roof.halfLong + endRun * t, x));
    kit.panel([[limit(x1), roof.eaveY + up.y * t - 0.03, up.z - deepIn], [limit(x0), roof.eaveY + up.y * t - 0.03, up.z - deepIn], [x0, roof.eaveY - 0.03, up.z], [x1, roof.eaveY - 0.03, up.z]].reverse() as unknown as [V3, V3, V3, V3], [1, 1.1], { ...under, part: fly(0.53, [0, 5, 2]) });
  }
  for (const e of [1, -1])
    for (let i = 0; i < 10; i += 1) {
      const [z0, z1] = [-up.z + (i * up.z) / 5, -up.z + ((i + 1) * up.z) / 5];
      const inX = roof.mid + e * (roof.halfLong - 0.85);
      const lift = (up.y * 0.85) / endRun;
      const limit = (z: number) => Math.min(up.z - 1.55, Math.max(-up.z + 1.55, z));
      const row: V3[] = [[roof.mid + e * roof.halfLong, roof.eaveY - 0.03, z0], [roof.mid + e * roof.halfLong, roof.eaveY - 0.03, z1], [inX, roof.eaveY + lift - 0.03, limit(z1)], [inX, roof.eaveY + lift - 0.03, limit(z0)]];
      kit.panel((e > 0 ? row : row.reverse()) as unknown as [V3, V3, V3, V3], [1.1, 1.3], { ...under, part: fly(0.53, [e * 5, 5, 0]) });
    }
  // Tiles have their own dice: phones lay fewer of them, and nothing after should change because of that.
  const toss = dice(613);
  /** Rows of tiles up one slope. `at(s, d)` gives the point s along the eave and d up the slope. */
  function tiles(o: { long: number; rows: number; span: (t: number) => number; at: (s: number, d: number) => V3; turn: V3; lit: string; start: number; from: V3; hide?: (p: V3) => boolean }) {
    const wide = light ? 0.5 : 0.255;
    const step = o.long / o.rows;
    for (let r = 0; r < o.rows; r += 1) {
      const t = (r + 0.5) / o.rows;
      const half = o.span(t);
      const n = Math.ceil((half * 2) / wide);
      for (let i = 0; i < n; i += 1) {
        const s = -half + (i + 0.5 + (r % 2 ? 0.25 : -0.25)) * ((half * 2) / n);
        if (Math.abs(s) > half - wide * 0.3) continue;
        const p = o.at(s, (r + 0.45) * step);
        if (o.hide?.(p)) continue;
        kit.box(p, [wide - 0.008, 0.03, step * 1.5], {
          mat: mat.tile, colour: vary(c.tile, toss(-0.2, 0.16)), lit: [o.lit], skip: 'yz', turn: o.turn, seed: toss(),
          part: fly(o.start + (r / o.rows) * 0.2 + toss(0, 0.035), [o.from[0] + toss(-1, 1), o.from[1] + toss(0, 2), o.from[2] + toss(-1, 1)], 0.07, toss(-60, 60)),
        });
      }
    }
  }
  const sin = (d: number) => Math.sin((d * Math.PI) / 180);
  const cos = (d: number) => Math.cos((d * Math.PI) / 180);
  const gableRise = gable.ridgeY - gable.eaveY;
  const gablePitch = Math.atan2(gableRise, gable.half) * (180 / Math.PI);
  /** Inside the porch gable, where a tile of the big roof would only be hidden. */
  const inGable = (p: V3) => p[2] > gable.back && p[1] < gable.ridgeY - (Math.abs(p[0] - gable.x) * gableRise) / gable.half - 0.12;
  const rows = light ? 15 : 29;
  tiles({ long: slope, rows, span: (t) => roof.halfLong - endRun * t, at: (s, d) => [roof.mid + s, roof.eaveY + d * sin(pitch) + 0.05, up.z - d * cos(pitch)], turn: [pitch - 2.5, 0, 0], lit: 'roofFront', start: 0.56, from: [0, 7, 4], hide: inGable });
  for (const e of [-1, 1])
    tiles({ long: endSlope, rows: light ? 11 : 21, span: (t) => up.z * (1 - t), at: (s, d) => [roof.mid + e * (roof.halfLong - d * cos(endPitch)), roof.eaveY + d * sin(endPitch) + 0.05, s], turn: [endPitch - 2.5, e * 90, 0], lit: e < 0 ? 'roofLeft' : 'roofRight', start: 0.57, from: [e * 4, 7, 0] });
  const gableSlope = Math.hypot(gable.half, gableRise);
  const gableMid = (gable.front + gable.back) / 2;
  const gableLong = (gable.front - gable.back) / 2;
  for (const e of [-1, 1])
    tiles({ long: gableSlope, rows: light ? 6 : 12, span: () => gableLong, at: (s, d) => [gable.x + e * (gable.half - d * cos(gablePitch)), gable.eaveY + d * sin(gablePitch) + 0.05, gableMid + s], turn: [gablePitch - 2.5, e * 90, 0], lit: e < 0 ? 'gableL' : 'gableR', start: 0.66, from: [e * 3, 6, 3], hide: (p) => p[1] < roof.eaveY + ((up.z - p[2]) * up.y) / up.z - 0.1 });
  // Caps over the ridge and the hips.
  const cap = { mat: mat.tile, colour: vary(c.tile, -0.1) };
  for (let i = 0; i < 15; i += 1) kit.box([roof.mid - roof.halfRidge + (i + 0.5) * ((roof.halfRidge * 2) / 15), roof.ridgeY + 0.1, 0], [(roof.halfRidge * 2) / 15 + 0.03, 0.15, 0.26], { ...cap, part: fly(0.79 + i * 0.002, [0, 4, 0]), lit: 0.95, seed: roll(), ink: i % 3 ? 0 : 0.7 });
  for (const e of [-1, 1]) {
    const n = 22;
    const d: V3 = [e * endRun, -up.y, up.z];
    const run = Math.hypot(...d);
    const yaw = Math.atan2(d[0], d[2]) * (180 / Math.PI);
    const dip = Math.asin(up.y / run) * (180 / Math.PI);
    for (let i = 0; i < n; i += 1) {
      const t = (i + 0.5) / n;
      kit.box([roof.mid + e * roof.halfRidge + d[0] * t, roof.ridgeY + d[1] * t + 0.09, d[2] * t], [0.2, 0.1, run / n + 0.05], { ...cap, turn: [dip, yaw, 0], part: fly(0.78 + (1 - t) * 0.03, [0, 4, 2]), lit: 0.92, seed: roll() });
    }
  }
  for (let i = 0; i < 9; i += 1) {
    const z = gable.front - 0.02 - (i + 0.5) * 0.4;
    kit.box([gable.x, gable.ridgeY + 0.085, z], [0.2, 0.09, 0.43], { ...cap, part: fly(0.8, [0, 4, 2]), lit: 0.95, seed: roll() });
  }
  // Course lines and outline for the drawing.
  for (let i = 0; i <= 14; i += 1) {
    const t = i / 14;
    const half = roof.halfLong - endRun * t;
    const y = roof.eaveY + up.y * t + 0.09;
    const z = up.z * (1 - t) + 0.05;
    const clear = y < gable.ridgeY ? ((gable.ridgeY - y) * gable.half) / gableRise + 0.05 : 0;
    const w = i === 0 || i === 14 ? 1.5 : 0.5;
    if (clear) {
      kit.line([roof.mid - half, y, z], [gable.x - clear, y, z], w);
      kit.line([gable.x + clear, y, z], [roof.mid + half, y, z], w);
    } else kit.line([roof.mid - half, y, z], [roof.mid + half, y, z], w);
    if (i < 14) {
      const ex = roof.halfLong - endRun * t + 0.05;
      kit.line([roof.mid - ex, y, -up.z * (1 - t)], [roof.mid - ex, y, up.z * (1 - t)], w);
      for (let j = 0; j < 9; j += 1) {
        const x = roof.mid - half + ((j + roll(0.1, 0.9)) * half * 2) / 9;
        if (clear && Math.abs(x - gable.x) < clear + 0.1) continue;
        const t2 = (i + 1) / 14;
        kit.line([x, y, z], [x, roof.eaveY + up.y * t2 + 0.09, up.z * (1 - t2) + 0.05], 0.4);
      }
    }
  }

  /* -------------------------------------------- eaves, fringe, the gable */
  function fringe(a: V3, b: V3, at: number, out: V3) {
    const long = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const dir: V3 = [(b[0] - a[0]) / long, 0, (b[2] - a[2]) / long];
    const mid: V3 = [(a[0] + b[0]) / 2, a[1] + 0.02, (a[2] + b[2]) / 2];
    const part = fly(at, [out[0] * 5, 1.5, out[2] * 5]);
    kit.box(mid, dir[0] ? [long, 0.16, 0.035] : [0.035, 0.16, long], { mat: mat.paint, colour: c.trim, part, cuts: Math.max(1, Math.round(long)), seed: 0.6, ink: 0.9 });
    const n = Math.max(1, Math.round(long));
    for (let i = 0; i < n; i += 1) {
      const p = (t: number, y: number): V3 => [a[0] + dir[0] * long * t, a[1] + y, a[2] + dir[2] * long * t];
      kit.panel([p(i / n, -0.26), p((i + 1) / n, -0.26), p((i + 1) / n, -0.05), p(i / n, -0.05)], [long / n, 0.21], { mat: mat.fringe, colour: c.trim, part, both: true, seed: 0.5 });
    }
    const teeth = Math.max(1, Math.round(long / 0.25));
    for (let i = 0; i < teeth; i += 1) {
      const q = (t: number, y: number): V3 => [a[0] + dir[0] * long * (t / teeth) + out[0] * 0.03, a[1] + y, a[2] + dir[2] * long * (t / teeth) + out[2] * 0.03];
      kit.path([q(i, -0.08), q(i + 0.5, -0.24), q(i + 1, -0.08)], 0.6);
    }
  }
  const eave = roof.eaveY + 0.0;
  fringe([roof.mid - roof.halfLong, eave, up.z + 0.03], [gable.x - gable.half + 0.05, eave, up.z + 0.03], 0.8, [0, 0, 1]);
  fringe([gable.x + gable.half - 0.05, eave, up.z + 0.03], [roof.mid + roof.halfLong, eave, up.z + 0.03], 0.8, [0, 0, 1]);
  fringe([roof.mid - roof.halfLong - 0.03, eave, -up.z], [roof.mid - roof.halfLong - 0.03, eave, up.z], 0.81, [-1, 0, 0]);
  fringe([roof.mid + roof.halfLong + 0.03, eave, up.z], [roof.mid + roof.halfLong + 0.03, eave, -up.z], 0.81, [1, 0, 0]);
  fringe([gable.x - gable.half - 0.02, gable.eaveY, up.z], [gable.x - gable.half - 0.02, gable.eaveY, gable.front], 0.82, [-1, 0, 0]);
  fringe([gable.x + gable.half + 0.02, gable.eaveY, gable.front], [gable.x + gable.half + 0.02, gable.eaveY, up.z], 0.82, [1, 0, 0]);
  fringe([gable.x - gable.half, gable.eaveY + 0.02, gable.face + 0.06], [gable.x + gable.half, gable.eaveY + 0.02, gable.face + 0.06], 0.83, [0, 0, 1]);
  // Barge boards up the gable, and its blue face with the carved flower.
  for (const e of [-1, 1]) {
    kit.box([gable.x + (e * gable.half) / 2, (gable.eaveY + gable.ridgeY) / 2 - 0.02, gable.front], [gableSlope + 0.12, 0.24, 0.05], { mat: mat.paint, colour: c.trim, part: fly(0.82, [e * 4, 2, 4]), turn: [0, 0, -e * gablePitch], cuts: 6, seed: 0.3, ink: 1.3 });
    kit.panel(
      e < 0
        ? [[gable.x - gable.half, gable.eaveY, gable.back + 2.6], [gable.x - gable.half, gable.eaveY, gable.front], [gable.x, gable.ridgeY, gable.front], [gable.x, gable.ridgeY, gable.back + 2.6]].reverse() as unknown as [V3, V3, V3, V3]
        : [[gable.x + gable.half, gable.eaveY, gable.front], [gable.x + gable.half, gable.eaveY, gable.back + 2.6], [gable.x, gable.ridgeY, gable.back + 2.6], [gable.x, gable.ridgeY, gable.front]].reverse() as unknown as [V3, V3, V3, V3],
      [1.6, 3], { ...under, part: fly(0.64, [e * 3, 5, 0]) });
  }
  const faceRows = 10;
  for (let i = 0; i < faceRows; i += 1) {
    const [y0, y1] = [gable.eaveY + (i * gableRise) / faceRows, gable.eaveY + ((i + 1) * gableRise) / faceRows];
    const w = ((gable.ridgeY - (y0 + y1) / 2) / gableRise) * gable.half * 2;
    kit.box([gable.x, (y0 + y1) / 2, gable.face], [w, y1 - y0 + 0.01, 0.025], { mat: mat.paint, colour: vary(c.wall, roll(-0.06, 0.06)), part: fly(0.76 + i * 0.006, [0, 2, 6]), lit: ['gableFace'], turn: [-3, 0, 0], skip: 'z', seed: roll() });
  }
  const flower: V3 = [gable.x, gable.eaveY + 0.76, gable.face + 0.05];
  kit.panel([[flower[0] - 0.62, flower[1] - 0.62, flower[2]], [flower[0] + 0.62, flower[1] - 0.62, flower[2]], [flower[0] + 0.62, flower[1] + 0.62, flower[2]], [flower[0] - 0.62, flower[1] + 0.62, flower[2]]], [1.24, 1.24], { mat: mat.flower, colour: c.trim, part: { at: 0.86, grow: true, takes: 0.07 }, lit: ['gableFace'], seed: 0.5 });
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    const long = i % 2 ? 0.44 : 0.56;
    const petal: V3[] = [];
    for (let j = 0; j <= 10; j += 1) {
      const t = j <= 5 ? j / 5 : (10 - j) / 5;
      const w = Math.sin(Math.PI * t) * 0.1 * (j <= 5 ? 1 : -1);
      const r = 0.08 + t * (long - 0.08);
      petal.push([flower[0] + Math.sin(a) * r + Math.cos(a) * w, flower[1] + Math.cos(a) * r - Math.sin(a) * w, flower[2] + 0.03]);
    }
    kit.path(petal, 0.9);
  }
  // Brackets that carry the gable from the porch posts.
  for (const x of [X[0], X[1]]) kit.box([x, plateY - 0.52, Z[2] + 0.55], [0.1, 0.12, 1.35], { mat: mat.timber, colour: c.timberDark, part: fly(0.5, [0, 3, 3]), turn: [-38, 0, 0], cuts: 5, seed: roll(), ink: 0.8 });
  for (const x of [X[0], X[1]]) kit.box([x, plateY - 0.1, Z[2] + 0.65], [0.13, 0.16, 1.5], { mat: mat.timber, colour: c.timberDark, part: fly(0.5, [0, 3, 3]), cuts: 5, seed: roll() });

  furnish(kit, roll);
  plant(kit, light);
  return { mesh: kit.done(), kit };
}

/* -------------------------------------------------------- inside the house */

function furnish(kit: Kit, roll: (a?: number, b?: number) => number) {
  const set = (at: number): Arrival => ({ at, from: [0, 2.5, 0], takes: 0.06 });
  const t = table;
  kit.box([t.x, floorY + 0.008, t.z], [4.4, 0.016, 2.5], { mat: mat.weave, colour: 0xd9c08c, part: set(0.44), lit: ['mat'], skip: 'y', seed: 0.5 });
  for (let i = 0; i < 5; i += 1) kit.box([t.x, t.y - 0.022, t.z - t.wide / 2 + (i + 0.5) * (t.wide / 5)], [t.long, 0.044, t.wide / 5 - 0.004], { mat: mat.timber, colour: vary(0xad7a4c, roll(-0.08, 0.1)), part: set(0.46), lit: ['tableTop'], skip: 'y', seed: roll() });
  for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box([t.x + x * (t.long / 2 - 0.16), (floorY + t.y - 0.04) / 2, t.z + z * (t.wide / 2 - 0.1)], [0.1, t.y - floorY - 0.04, 0.1], { mat: mat.timber, colour: c.timberDark, part: set(0.45), cuts: 3, seed: roll() });
  for (const z of [-1, 1]) kit.box([t.x, t.y - 0.11, t.z + z * (t.wide / 2 - 0.1)], [t.long - 0.3, 0.12, 0.04], { mat: mat.timber, colour: c.timberDark, part: set(0.45), cuts: 5, seed: roll() });
  kit.box([t.x, t.y + 0.003, t.z], [t.long + 0.02, 0.006, 0.34], { mat: mat.weave, colour: c.wall, part: set(0.47), lit: ['tableTop'], skip: 'y', seed: 0.1 });

  const seats: [number, number][] = [];
  for (let i = 0; i < 5; i += 1) for (const s of [-1, 1]) seats.push([t.x - 1.3 + i * 0.65, s]);
  for (const [x, s] of seats) {
    // Tucked in, with the backs to the walls.
    const z = t.z + s * 0.62;
    const part = set(0.47);
    const wood = { mat: mat.timber, colour: vary(c.timberDark, roll(0, 0.25)), part, seed: roll() };
    kit.box([x, floorY + 0.44, z], [0.42, 0.035, 0.4], { ...wood, colour: vary(c.timber, 0.1) });
    for (const dx of [-0.18, 0.18]) {
      kit.box([x + dx, floorY + 0.21, z - s * 0.17], [0.035, 0.43, 0.035], wood);
      kit.box([x + dx, floorY + 0.45, z + s * 0.18], [0.035, 0.9, 0.035], { ...wood, cuts: 2 });
    }
    for (const y of [0.86, 0.72, 0.6]) kit.box([x, floorY + y, z + s * 0.18], [0.34, y > 0.8 ? 0.075 : 0.035, 0.022], wood);
  }

  // The meal: blue rice, kuih, tea with lime.
  const put = (n: number): Arrival => ({ at: 0.6 + n * 0.004, from: [0, 1.2, 0], takes: 0.05 });
  let n = 0;
  for (const [x, s] of seats) {
    const z = t.z + s * 0.3;
    const y = t.y + 0.001;
    const part = put((n += 1));
    kit.turned([x, y, z], [[0.07, 0], [0.125, 0.012], [0.142, 0.02]], 20, { mat: mat.glaze, colour: c.plate, part, seed: 0.2 });
    kit.turned([x, y, z], [[0.14, 0.021], [0.1, 0.012], [0.001, 0.011]], 20, { mat: mat.glaze, colour: c.plate, part, seed: 0.8 });
    kit.ball([x - 0.02, y + 0.012, z], [0.058, 0.046, 0.058], 12, { mat: mat.food, colour: 0x6f7fd0, part, rough: 0.05, half: true, seed: roll() });
    kit.ball([x + 0.066, y + 0.012, z + 0.03], [0.026, 0.018, 0.026], 8, { mat: mat.food, colour: c.chilli, part, half: true, rough: 0.1, seed: roll() });
    kit.ball([x + 0.05, y + 0.012, z - 0.045], [0.032, 0.016, 0.026], 8, { mat: mat.food, colour: c.kuihGreen, part, half: true, rough: 0.2, seed: roll() });
    // A glass of blue tea with lime on the rim.
    const g: V3 = [x + 0.19, y, t.z + s * 0.25];
    kit.turned(g, [[0.026, 0.004], [0.033, 0.085]], 14, { mat: mat.tea, colour: c.blueTea, part, seed: 0.5 });
    kit.turned(g, [[0.033, 0.085], [0.001, 0.085]], 14, { mat: mat.tea, colour: 0x3f4cc4, part, seed: 0.9 });
    kit.turned(g, [[0.029, 0], [0.037, 0.118]], 14, { mat: mat.tea, colour: 0xdfe8f4, part, seed: 0 });
    kit.box([g[0] + 0.03, g[1] + 0.12, g[2]], [0.006, 0.045, 0.045], { mat: mat.food, colour: c.lime, part, turn: [0, roll(0, 180), 0], seed: 0.4 });
  }
  // Serving dishes along the runner.
  const stand = (x: number, high: number, r: number) => {
    const part = put((n += 1));
    kit.turned([x, t.y + 0.006, t.z], [[0.07, 0], [0.02, 0.02], [0.018, high - 0.01], [r, high], [r + 0.008, high + 0.014]], 24, { mat: mat.glaze, colour: c.brass, part, seed: 0.2 });
    kit.turned([x, t.y + 0.006, t.z], [[r + 0.006, high + 0.013], [0.001, high + 0.006]], 24, { mat: mat.leaf, colour: c.pandan, part, seed: 0.2 });
    return { part, y: t.y + high + 0.014 };
  };
  const one = stand(-0.55, 0.13, 0.17);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const [r, y] = i < 8 ? [0.115, 0.02] : [0.048, i < 12 ? 0.045 : 0.07];
    kit.ball([-0.55 + Math.cos(a) * r, one.y + y, t.z + Math.sin(a) * r], [0.029, 0.027, 0.029], 9, { mat: mat.food, colour: i % 3 ? c.kuihGreen : 0x6faa58, part: one.part, rough: 0.06, seed: roll(0.6, 1) });
  }
  const two = stand(0.68, 0.17, 0.18);
  for (let i = 0; i < 9; i += 1) {
    const [x, z] = [0.68 + ((i % 3) - 1) * 0.082, t.z + (Math.floor(i / 3) - 1) * 0.082];
    [[c.kuihGreen, 0.016], [c.coconut, 0.016]].forEach(([colour, h], j) => kit.box([x, two.y + 0.008 + j * 0.017, z], [0.066, h, 0.066], { mat: mat.food, colour: i % 2 ? colour : j ? c.kuihPink : c.coconut, part: two.part, turn: [0, 8 * (i % 3), 0], seed: 0.1 }));
  }
  const pot = put((n += 1));
  kit.turned([0.1, t.y + 0.006, t.z], [[0.055, 0], [0.088, 0.03], [0.092, 0.075], [0.06, 0.12], [0.03, 0.13]], 22, { mat: mat.glaze, colour: c.wall, part: pot, seed: 0.3 });
  kit.ball([0.1, t.y + 0.15, t.z], [0.016, 0.014, 0.016], 8, { mat: mat.glaze, colour: c.brass, part: pot, seed: 0.3 });
  for (let i = 0; i < 6; i += 1) kit.box([0.1 + 0.095 + i * 0.013, t.y + 0.055 + i * 0.014, t.z], [0.026, 0.024, 0.024], { mat: mat.glaze, colour: c.wall, part: pot, turn: [0, 0, 45], seed: 0.3 });
  for (const x of [-1.2, 1.3]) {
    const part = put((n += 1));
    kit.turned([x, t.y + 0.006, t.z], [[0.035, 0], [0.05, 0.03], [0.045, 0.1], [0.028, 0.13], [0.034, 0.15]], 16, { mat: mat.glaze, colour: c.plate, part, seed: 0.3 });
    for (let i = 0; i < 9; i += 1) {
      const a = i * 2.4;
      const lean: V3 = [Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5];
      kit.leaf([x, t.y + 0.14, t.z], lean, 0.16 + (i % 3) * 0.04, 0.045, 0.6, 3, { mat: mat.leaf, colour: c.leaf, part, lit: 0.42, lamp: 0.42, seed: i / 9 });
      if (i % 2) kit.ball([x + Math.cos(a) * 0.1, t.y + 0.28 + (i % 3) * 0.03, t.z + Math.sin(a) * 0.1], [0.024, 0.018, 0.024], 7, { mat: mat.food, colour: c.telang, part, seed: 0.2 });
    }
  }

  // Lamps: woven shades with a warm bulb inside.
  lamps.forEach(([x, y, z], i) => {
    const part: Arrival = { at: 0.55 + i * 0.006, from: [0, 2, 0], takes: 0.06 };
    const [r, h] = i < 3 ? [0.24, 0.2] : [0.17, 0.16];
    const shade = [[r, 0], [r * 0.86, h * 0.45], [r * 0.5, h * 0.85], [0.03, h]] as const;
    kit.turned([x, y, z], shade, 24, { mat: mat.weave, colour: 0xc79a5a, part, seed: 0.9, ink: i > 2 ? 0.6 : 0 });
    kit.turned([x, y, z], shade.map(([a, b]) => [a - 0.006, b - 0.004] as const), 24, { mat: mat.weave, colour: 0xe0b878, part, seed: 0.95 }, true);
    kit.ball([x, y + 0.05, z], [0.045, 0.05, 0.045], 12, { mat: mat.glow, colour: 0xffd9a0, part, lit: 1 });
    kit.box([x, (y + h + plateY - 0.07) / 2, z], [0.012, plateY - 0.07 - y - h, 0.012], { mat: mat.timber, colour: 0x2a211c, part, seed: 0.5 });
  });

  // The far wall: a carved screen between two shelves of enamel ware.
  const wallX = X[2] - 0.08;
  const midZ = t.z;
  kit.panel([[wallX - 0.02, floorY + 1.12, midZ - 0.62], [wallX - 0.02, floorY + 1.12, midZ + 0.62], [wallX - 0.02, floorY + 2.36, midZ + 0.62], [wallX - 0.02, floorY + 2.36, midZ - 0.62]], [1.24, 1.24], { mat: mat.flower, colour: c.trim, part: set(0.5), lit: ['screen'], both: true, seed: 0.5 });
  kit.box([wallX + 0.015, floorY + 1.74, midZ], [0.012, 1.4, 1.4], { mat: mat.paint, colour: c.wall, part: set(0.49), lit: ['screen'], seed: 0.5 });
  for (const [dy, dz, h, w] of [[0.7, 0, 0.07, 1.47], [-0.7, 0, 0.07, 1.47], [0, 0.7, 1.4, 0.07], [0, -0.7, 1.4, 0.07]]) kit.box([wallX, floorY + 1.74 + dy, midZ + dz], [0.05, h, w], { mat: mat.timber, colour: c.timber, part: set(0.5), cuts: 2, seed: roll() });
  for (const [z, span] of [[1.35, 1.5], [4.42, 0.62]] as const)
    for (const y of [1.25, 1.68, 2.1]) {
      kit.box([wallX - 0.08, floorY + y, z], [0.24, 0.03, span], { mat: mat.timber, colour: c.timber, part: set(0.5), cuts: 3, seed: roll() });
      for (let i = 0; i < Math.floor(span / 0.19); i += 1) {
        const at: V3 = [wallX - 0.09, floorY + y + 0.015, z - span / 2 + 0.11 + i * 0.19];
        const kind = Math.floor(roll(0, 3));
        const colour = [c.plate, c.wall, 0x9fb0e6, c.brass, c.leafPale][Math.floor(roll(0, 5))];
        const o = { mat: mat.glaze, colour, part: set(0.52), seed: roll() };
        if (kind === 0) kit.turned(at, [[0.045, 0], [0.06, 0.05], [0.055, 0.14], [0.03, 0.18]], 12, o);
        else if (kind === 1) kit.turned(at, [[0.05, 0], [0.05, 0.13], [0.054, 0.135], [0.001, 0.15]], 12, o);
        else for (let j = 0; j < 4; j += 1) kit.turned([at[0], at[1] + j * 0.022, at[2]], [[0.04, 0], [0.078, 0.032], [0.001, 0.02]], 14, { ...o, colour: j % 2 ? c.plate : c.wall });
      }
    }
  // A low cabinet against the back wall, with a pot of pandan at each end.
  const back = Z[1] + 0.3;
  kit.box([0.1, floorY + 0.42, back], [2.2, 0.76, 0.42], { mat: mat.timber, colour: c.timber, part: set(0.48), cuts: 4, seed: 0.3 });
  kit.box([0.1, floorY + 0.82, back], [2.3, 0.04, 0.48], { mat: mat.timber, colour: c.timberDark, part: set(0.48), cuts: 4, seed: 0.7 });
  for (let i = 0; i < 4; i += 1) kit.panel([[-0.95 + i * 0.53, floorY + 0.12, back + 0.215], [-0.5 + i * 0.53, floorY + 0.12, back + 0.215], [-0.5 + i * 0.53, floorY + 0.74, back + 0.215], [-0.95 + i * 0.53, floorY + 0.74, back + 0.215]], [0.45, 0.62], { mat: mat.carved, colour: c.timberPale, part: set(0.49), seed: 0.5 });
  const tray = { at: 0.53, from: [0, 1.5, 0] as V3, takes: 0.05 };
  for (let i = 0; i < 3; i += 1) kit.turned([-0.5 + i * 0.55, floorY + 0.84, back], [[0.12, 0], [0.17, 0.02], [0.17, 0.03], [0.001, 0.02]], 20, { mat: mat.glaze, colour: i === 1 ? c.brass : c.plate, part: tray, seed: 0.4 });
  for (let i = 0; i < 3; i += 1) for (let j = 0; j < 7; j += 1) kit.ball([-0.5 + i * 0.55 + Math.cos(j * 1.05) * (j ? 0.09 : 0), floorY + 0.88, back + Math.sin(j * 1.05) * (j ? 0.09 : 0)], [0.036, 0.026, 0.036], 8, { mat: mat.food, colour: [c.gula, c.kuihGreen, c.kuihPink][i], part: tray, rough: 0.06, seed: roll() });
  const potted = (x: number, z: number, y: number, size: number, leaves: number, lit: number, colour: number, part: Arrival, ink = 0, lamp = 0) => {
    kit.turned([x, y, z], [[0.13 * size, 0], [0.19 * size, 0.3 * size], [0.2 * size, 0.34 * size], [0.17 * size, 0.34 * size], [0.001, 0.3 * size]], 16, { mat: mat.glaze, colour, part, seed: 0.3, ink });
    for (let i = 0; i < leaves; i += 1) {
      const a = i * 2.39996;
      const steep = 0.9 + (i % 5) * 0.35;
      kit.leaf([x, y + 0.3 * size, z], [Math.cos(a), steep * 1.3, Math.sin(a)], (0.75 + (i % 4) * 0.14) * size, 0.07 * size, 1.5, 5, { mat: mat.leaf, colour: vary(i % 3 ? c.leaf : c.leafPale, roll(-0.12, 0.12)), part: { at: part.at + 0.03, takes: 0.1, grow: true }, base: [x, y, z], lit, lamp, seed: roll() });
    }
  };
  potted(-1.75, Z[1] + 0.42, floorY, 1.05, 26, 0.34, c.wall, set(0.52), 0, 0.13);
  potted(2.02, Z[1] + 0.45, floorY, 1.15, 28, 0.3, c.plate, set(0.53), 0, 0.12);

  // The porch: two small tables, a rack, and sandals left at the door.
  for (const [x, z] of [[-5.25, 4.2], [-3.22, 4.3]] as const) {
    kit.box([x, floorY + 0.7, z], [0.6, 0.035, 0.6], { mat: mat.timber, colour: c.timber, part: set(0.6), seed: roll() });
    for (const dx of [-0.23, 0.23]) for (const dz of [-0.23, 0.23]) kit.box([x + dx, floorY + 0.35, z + dz], [0.045, 0.7, 0.045], { mat: mat.timber, colour: c.timberDark, part: set(0.6), seed: roll() });
    for (const dz of [-0.5]) {
      kit.box([x, floorY + 0.42, z + dz], [0.34, 0.04, 0.34], { mat: mat.timber, colour: c.timber, part: set(0.61), seed: roll() });
      for (const dx of [-0.13, 0.13]) for (const e of [-0.13, 0.13]) kit.box([x + dx, floorY + 0.2, z + dz + e], [0.035, 0.4, 0.035], { mat: mat.timber, colour: c.timberDark, part: set(0.61), seed: roll() });
    }
    kit.turned([x, floorY + 0.72, z], [[0.03, 0], [0.04, 0.05], [0.036, 0.11], [0.022, 0.14]], 12, { mat: mat.glaze, colour: c.wall, part: set(0.63), seed: 0.3 });
    for (let i = 0; i < 5; i += 1) kit.leaf([x, floorY + 0.85, z], [Math.cos(i * 1.3), 1.5, Math.sin(i * 1.3)], 0.2, 0.05, 0.8, 3, { mat: mat.leaf, colour: c.leafPale, part: set(0.64), lit: 0.45, lamp: 0.25, seed: i / 5 });
  }
  const pairs: [number, number, number, number][] = [[-2.98, 2.2, 84, c.gula], [-3.0, 1.9, 96, c.wallDeep], [-3.02, 1.58, 88, c.timberPale], [-3.05, 4.02, 70, c.kuihGreen]];
  for (const [x, z, a, colour] of pairs)
    for (const s of [-0.06, 0.06]) {
      const r = (a * Math.PI) / 180;
      const [dx, dz] = [Math.cos(r) * s, -Math.sin(r) * s];
      kit.ball([x + dx, floorY + 0.001, z + dz], [0.125 * Math.abs(Math.sin(r)) + 0.02, 0.022, 0.05 + 0.08 * Math.abs(Math.cos(r))], 12, { mat: mat.timber, colour: vary(colour, 0.1), part: set(0.65), half: true, seed: roll() });
      kit.box([x + dx - 0.035 * Math.sin(r), floorY + 0.034, z + dz], [0.025, 0.018, 0.088], { mat: mat.paint, colour: vary(colour, -0.35), part: set(0.65), turn: [0, a - 90, 0], seed: 0.4 });
    }
  // Veranda: low tables and cushions.
  for (const z of [-2.9, -0.9, 0.9]) {
    kit.turned([-4.3, floorY, z], [[0.07, 0], [0.05, 0.28], [0.42, 0.3], [0.43, 0.335], [0.001, 0.336]], 20, { mat: mat.timber, colour: c.timber, part: set(0.6), seed: roll() });
    for (let i = 0; i < 4; i += 1) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      kit.box([-4.3 + Math.cos(a) * 0.72, floorY + 0.06, z + Math.sin(a) * 0.72], [0.46, 0.11, 0.46], { mat: mat.weave, colour: [c.wall, 0xc9d0f2, 0x7b2d7e, c.cream][(i + Math.round(z)) & 3], part: set(0.61), turn: [0, 45, 0], seed: roll() });
    }
  }
  // Pots either side of the stairs.
  for (const s of [-1, 1]) potted(stair.x + s * 1.5, stair.top + 2.4, 0, 1.35, 26, 0.75, s < 0 ? c.wall : c.plate, { at: 0.74, grow: true, takes: 0.1 }, 0.7);
}

/* -------------------------------------------------------------- the garden */

function plant(kit: Kit, light: boolean) {
  const roll = dice(977);
  const rise = (at: number): Arrival => ({ at, grow: true, takes: 0.16 });

  // The ground: fine near the house, where its light is stored, then out to the haze.
  kit.panel([[-13, 0, 13], [13, 0, 13], [13, 0, -9], [-13, 0, -9]], [26, 22], { mat: mat.ground, colour: 0x86ad68, part: { at: -0.5, takes: 0.01 }, lit: ['ground'], seed: 0.5 });
  const far = 140;
  for (const [x0, x1, z0, z1] of [[-far, far, 13, far], [-far, far, -far, -9], [-far, -13, -9, 13], [13, far, -9, 13]]) kit.panel([[x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]], [x1 - x0, z1 - z0], { mat: mat.ground, colour: 0x86ad68, part: { at: -0.5, takes: 0.01 }, lit: 1, seed: 0.5 });
  // Stepping stones from the gate.
  for (let i = 0; i < 8; i += 1) {
    const z = stair.top + 0.1 + stair.steps * stair.run + 0.45 + i * 0.72;
    kit.box([stair.x + roll(-0.07, 0.07), 0.015, z], [1.25 + roll(-0.1, 0.1), 0.05, 0.56], { mat: mat.stone, colour: vary(0xc8c3b6, roll(-0.07, 0.07)), part: fly2(0.5 + i * 0.012), lit: ['ground'], turn: [0, roll(-4, 4), 0], skip: 'y', seed: roll(), ink: 0.7 });
  }
  function fly2(at: number): Arrival {
    return { at, from: [0, 1.4, 1.5], takes: 0.07 };
  }
  // The low white fence and its gate posts.
  const fenceZ = 12.2;
  const gate = [stair.x - 1.05, stair.x + 1.05];
  for (const [a, b] of [[-13, gate[0]], [gate[1], 12.5]]) {
    for (const y of [0.3, 0.72]) kit.box([(a + b) / 2, y, fenceZ], [b - a, 0.06, 0.04], { mat: mat.paint, colour: c.trim, part: fly2(0.62), lit: 0.85, seed: roll() });
    for (const y of [0.3, 0.72]) kit.line([Math.max(a, -8.2), y, fenceZ + 0.03], [b, y, fenceZ + 0.03], 0.7);
    const n = Math.round((b - a) / (light ? 0.3 : 0.2));
    for (let i = 0; i <= n; i += 1) {
      const x = a + ((b - a) * i) / n;
      kit.box([x, 0.46, fenceZ + 0.035], [0.075, 0.86, 0.022], { mat: mat.paint, colour: vary(c.trim, roll(-0.05, 0.02)), part: fly2(0.6 + roll(0, 0.08)), lit: 0.85, skip: 'y', seed: roll() });
      if (i % 2 && x > -8.2) kit.line([x, 0.04, fenceZ + 0.06], [x, 0.9, fenceZ + 0.06], 0.5);
    }
  }
  for (const x of gate) {
    kit.box([x, 0.62, fenceZ], [0.24, 1.24, 0.24], { mat: mat.stone, colour: 0xe9e5da, part: fly2(0.6), lit: 0.85, skip: 'y', seed: roll(), ink: 0.9 });
    kit.box([x, 1.28, fenceZ], [0.34, 0.09, 0.34], { mat: mat.paint, colour: c.wall, part: fly2(0.62), lit: 0.9, seed: roll(), ink: 0.7 });
  }

  // The butterfly pea trellis over the garden tables.
  const [tx0, tx1, tz0, tz1, ty] = [-10.3, -7.3, -3.4, 4.4, 2.5];
  for (const x of [tx0, tx1]) {
    for (let i = 0; i < 4; i += 1) kit.box([x, ty / 2, tz0 + (i * (tz1 - tz0)) / 3], [0.1, ty, 0.1], { mat: mat.timber, colour: c.timber, part: fly2(0.64), cuts: 3, skip: 'y', seed: roll(), ink: 0.5 });
    kit.box([x, ty + 0.05, (tz0 + tz1) / 2], [0.09, 0.12, tz1 - tz0 + 0.5], { mat: mat.timber, colour: c.timber, part: fly2(0.66), cuts: 5, seed: roll(), ink: 0.5 });
  }
  for (let i = 0; i < 12; i += 1) {
    const z = tz0 - 0.1 + (i * (tz1 - tz0 + 0.2)) / 11;
    kit.box([(tx0 + tx1) / 2, ty + 0.14, z], [tx1 - tx0 + 0.7, 0.07, 0.05], { mat: mat.timber, colour: c.timberPale, part: fly2(0.67), cuts: 2, seed: roll(), ink: i % 3 ? 0 : 0.4 });
  }
  const leaves = light ? 620 : 1500;
  for (let i = 0; i < leaves; i += 1) {
    const edge = roll() < 0.38;
    const x = edge ? (roll() < 0.6 ? tx1 + roll(0, 0.3) : tx0 - roll(0, 0.3)) : roll(tx0 - 0.2, tx1 + 0.2);
    const z = edge && roll() < 0.3 ? tz1 + roll(0, 0.3) : roll(tz0 - 0.2, tz1 + 0.3);
    const y = edge ? ty + 0.25 - roll(0, 1) ** 2 * 1.25 : ty + 0.16 + roll(0, 0.28);
    const a = roll(0, 6.28);
    const blue = roll() < 0.16;
    const size = (blue ? 0.1 : 0.15) * (light ? 1.5 : 1);
    kit.leaf([x, y, z], [Math.cos(a), roll(-0.5, 0.3), Math.sin(a)], size * roll(0.8, 1.3), size * 0.75, 0.6, 2, { mat: mat.leaf, colour: blue ? vary(c.telang, roll(-0.1, 0.25)) : vary(roll() < 0.4 ? c.leafPale : c.leaf, roll(-0.18, 0.15)), part: { at: 0.76 + roll(0, 0.1), takes: 0.1, grow: true }, lit: edge ? roll(0.6, 0.95) : 0.95, seed: blue ? 1 : roll(0, 0.9), fold: 0.1 });
  }
  for (const z of [-1.8, 0.7, 3.2]) {
    kit.turned([-8.75, 0, z], [[0.22, 0], [0.05, 0.05], [0.04, 0.7], [0.52, 0.72], [0.52, 0.75], [0.001, 0.751]], 24, { mat: mat.timber, colour: c.timber, part: fly2(0.72), seed: roll(), ink: 0.8 });
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2 + 0.4;
      kit.turned([-8.75 + Math.cos(a) * 0.8, 0, z + Math.sin(a) * 0.8], [[0.15, 0], [0.12, 0.22], [0.16, 0.43], [0.001, 0.44]], 14, { mat: mat.glaze, colour: i % 2 ? c.wall : c.plate, part: fly2(0.73), seed: roll() });
    }
  }

  // Banana plants.
  const banana = (x: number, z: number, high: number, at: number) => {
    kit.turned([x, 0, z], [[0.13, 0], [0.1, high * 0.5], [0.07, high]], 10, { mat: mat.leaf, colour: 0x9db06a, part: rise(at), lit: 0.85, seed: roll() });
    for (let i = 0; i < 9; i += 1) {
      const a = i * 2.4 + x;
      const steep = 2.3 - i * 0.18;
      const long = high * roll(0.75, 1);
      kit.leaf([x, high * (0.9 + i * 0.012), z], [Math.cos(a), steep, Math.sin(a)], long, 0.42, 2.1, light ? 6 : 9, { mat: mat.leaf, colour: vary(i % 2 ? c.leaf : c.leafPale, roll(-0.12, 0.1)), part: rise(at + 0.02 + i * 0.004), base: [x, 0, z], lit: 0.92, seed: roll(0, 0.9), fold: 0.3 });
    }
    for (let i = 0; i < 5; i += 1) {
      const a = i * 1.3 + x;
      const q: V3[] = [];
      for (let j = 0; j <= 5; j += 1) {
        const t = j / 5;
        q.push([x + Math.cos(a) * t * high * 0.62, high * (0.95 + 0.62 * t - 0.72 * t * t), z + Math.sin(a) * t * high * 0.62]);
      }
      kit.path([[x, 0, z], [x, high * 0.95, z], ...q], 0.7);
    }
  };
  banana(-7.2, 7.1, 1.7, 0.74);
  banana(-6.6, 8.3, 1.25, 0.76);
  banana(7.4, 6.5, 1.9, 0.75);
  banana(8.7, 5.2, 1.5, 0.77);
  banana(0.9, 6.5, 1.0, 0.78);
  banana(4.4, 6.6, 1.15, 0.79);

  // Coconut palms.
  const palm = (x: number, z: number, high: number, lean: number, at: number, drawn = true) => {
    const top: V3 = [x + lean, high, z];
    const rings = Array.from({ length: 23 }, (_, i) => i / 22);
    kit.stem(rings.map((t) => [x + lean * t * t, high * t, z] as V3), rings.map((t, i) => (0.17 - t * 0.075) * (i % 2 ? 1.07 : 0.95) + 0.09 * Math.max(0, 1 - t * 9)), 9, { mat: mat.timber, colour: 0x94826b, part: rise(at), lit: 0.8, seed: roll() });
    if (drawn) for (const e of [-0.1, 0.1]) kit.path([0, 0.25, 0.5, 0.75, 1].map((t) => [x + lean * t * t + e, high * t, z] as V3), 0.8);
    const fronds = light ? 13 : 18;
    for (let i = 0; i < fronds; i += 1) {
      const a = i * 2.39996;
      const level = i / fronds;
      const long = roll(2.6, 3.2);
      // The midrib as a curve, then leaflets hanging from it.
      let p: V3 = top;
      let dir: V3 = [Math.cos(a), 1.35 - level * 1.7, Math.sin(a)];
      const steps = light ? 9 : 14;
      const rib: V3[] = [p];
      const part = rise(at + 0.03 + level * 0.03);
      for (let s = 0; s < steps; s += 1) {
        const m = Math.hypot(...dir);
        dir = [dir[0] / m, dir[1] / m - 0.145 * (14 / steps), dir[2] / m];
        const q: V3 = [p[0] + (dir[0] * long) / steps, p[1] + (dir[1] * long) / steps, p[2] + (dir[2] * long) / steps];
        const t = s / steps;
        const leafLong = 0.72 * Math.sin(Math.PI * (0.16 + 0.8 * t)) ** 0.8;
        for (const e of [-1, 1]) {
          const side: V3 = [-dir[2] * e, 0, dir[0] * e];
          kit.leaf(p, [side[0] + dir[0] * 0.85, side[1] - 0.18, side[2] + dir[2] * 0.85], leafLong, light ? 0.17 : 0.115, 0.9, 2, { mat: mat.leaf, colour: vary(level > 0.7 ? c.leafPale : c.leaf, roll(-0.14, 0.14)), part, base: [x, 0, z], lit: 0.78 + 0.2 * t, seed: roll(0, 0.9), fold: 0.1 });
        }
        p = q;
        rib.push(p);
      }
      if (drawn && i < 11) {
        kit.path(rib.filter((_, j) => j % 2 === 0), 0.8);
        for (let s = 2; s < rib.length; s += 2) for (const e of [-1, 1]) {
          const [q, r] = [rib[s - 1], rib[s]];
          const d: V3 = [r[0] - q[0], r[1] - q[1], r[2] - q[2]];
          const m = Math.hypot(d[0], d[2]) || 1;
          kit.line(r, [r[0] - (d[2] / m) * e * 0.45 + (d[0] / m) * 0.35, r[1] - 0.3, r[2] + (d[0] / m) * e * 0.45 + (d[2] / m) * 0.35], 0.45);
        }
      }
    }
    for (let i = 0; i < 6; i += 1) kit.ball([top[0] + Math.cos(i * 1.05) * 0.22, high - 0.22, z + Math.sin(i * 1.05) * 0.22], [0.13, 0.16, 0.13], 9, { mat: mat.food, colour: 0x8fa04c, part: rise(at + 0.04), lit: 0.45, seed: roll() });
  };
  palm(9.3, -1.5, 9.4, -0.9, 0.7);
  palm(10.9, 2.6, 7.2, 1.1, 0.72);
  palm(-11.6, -5.2, 8.6, 1.2, 0.71, false);

  // Shrubs at the foot of the house and along the fence: clumps of leaves on a dark heart.
  const shrub = (x: number, z: number, r: number, at: number, colour: number, lit: number) => {
    kit.ball([x, 0, z], [r * 0.8, r * 0.95, r * 0.8], 9, { mat: mat.leaf, colour: vary(colour, -0.45), part: rise(at), rough: 0.12, half: true, lit: lit * 0.5, seed: 0.2 });
    const n = Math.round((light ? 42 : 90) * r);
    for (let i = 0; i < n; i += 1) {
      const a = roll(0, 6.283);
      const b = Math.acos(roll(0, 1));
      const d: V3 = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)];
      kit.leaf([x + d[0] * r * 0.72, d[1] * r * 0.86, z + d[2] * r * 0.72], [d[0], d[1] + 0.5, d[2]], r * roll(0.3, 0.46), r * (light ? 0.2 : 0.14), 0.9, 2, { mat: mat.leaf, colour: vary(colour, roll(-0.2, 0.18)), part: rise(at), base: [x, 0, z], lit: lit * (0.55 + 0.45 * d[1]), seed: roll(0, 0.9), fold: 0.1 });
    }
  };
  for (let i = 0; i < 9; i += 1) shrub(-1.6 + i * 0.94 + roll(-0.15, 0.15), 5.75 + roll(-0.1, 0.25), roll(0.4, 0.62), 0.78 + roll(0, 0.05), i % 3 ? c.leaf : 0x5f9050, 0.9);
  for (let i = 0; i < 13; i += 1) {
    const x = -12.4 + i * 2.02;
    if (Math.abs(x - stair.x) > 1.5) shrub(x + roll(-0.3, 0.3), fenceZ - 0.75 + roll(-0.15, 0.1), roll(0.42, 0.7), 0.76 + roll(0, 0.05), i % 2 ? c.leafPale : c.leaf, 0.95);
  }

  // Grass blades near the path, where the camera passes.
  const blades = light ? 700 : 2600;
  for (let i = 0; i < blades; i += 1) {
    const z = roll(5.6, 13.5);
    const x = roll() < 0.6 ? stair.x + (roll() < 0.5 ? -1 : 1) * (0.72 + roll(0, 1) ** 1.6 * 4.5) : roll(-12, 12);
    if (Math.abs(x - stair.x) < 1.2 && z < 8) continue;
    const a = roll(0, 6.28);
    kit.leaf([x, 0, z], [Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5], roll(0.1, 0.24), light ? 0.035 : 0.022, 1.4, 2, { mat: mat.leaf, colour: vary(roll() < 0.5 ? 0x7fa85f : 0x94b56c, roll(-0.15, 0.12)), part: rise(0.68 + roll(0, 0.12)), lit: roll(0.75, 1), seed: roll(0, 0.9), fold: 0 });
  }

  // Trees and a skyline in the distance, softened by the haze.
  const tree = (x: number, z: number, r: number, at: number, near: boolean) => {
    const colour = vary(0x4d7f52, roll(-0.14, 0.14));
    const part = rise(at);
    const crowns: [V3, number][] = [[[x, r * 1.15, z], r * 0.8]];
    for (let i = 0; i < (near ? 5 : 3); i += 1) {
      const a = i * (near ? 1.26 : 2.1) + x;
      crowns.push([[x + Math.cos(a) * r * 0.68, r * roll(0.62, 1.1), z + Math.sin(a) * r * 0.5], r * roll(0.5, 0.66)]);
    }
    for (const [c0, s] of crowns) {
      kit.ball(c0, [s, s * 0.86, s], near ? 14 : 10, { mat: mat.leaf, colour: vary(colour, roll(-0.1, 0.1)), part, rough: 0.1, lit: 0.82, seed: roll(0, 0.9) });
      const n = light ? 0 : near ? 110 : 26;
      for (let i = 0; i < n; i += 1) {
        const a = roll(0, 6.283);
        const b = Math.acos(roll(-0.35, 1));
        const d: V3 = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)];
        kit.leaf([c0[0] + d[0] * s * 0.94, c0[1] + d[1] * s * 0.8, c0[2] + d[2] * s * 0.94], [d[0] + roll(-0.4, 0.4), d[1] * 0.6 + 0.25, d[2] + roll(-0.4, 0.4)], s * roll(0.16, 0.3), s * 0.12, 1, 1, { mat: mat.leaf, colour: vary(colour, roll(-0.18, 0.24)), part, base: [x, 0, z], lit: 0.62 + 0.3 * d[1], seed: roll(0, 0.9), fold: 0 });
      }
    }
  };
  for (let i = 0; i < 22; i += 1) tree(-62 + i * 6 + roll(-1.5, 1.5), -26 - roll(0, 12), roll(2.8, 4.8), 0.6 + roll(0, 0.08), false);
  for (const [x, z, r] of [[-31, -2, 4.2], [-22, -12, 3.6], [-37, 6, 4], [19, -3, 3], [24, 4, 3.4], [17, -12, 3.8]]) tree(x, z, r, 0.62, true);
  for (let i = 0; i < 30; i += 1) {
    const x = -130 + i * 9 + roll(-3, 3);
    const h = roll(9, 27);
    kit.box([x, h / 2, -95 + roll(-12, 12)], [roll(4, 7), h, 5], { mat: mat.far, colour: 0xa6bbcb, part: { at: 0.5 + roll(0, 0.1), takes: 0.2, from: [0, -12, 0] }, lit: 1, skip: 'yzxX', seed: roll() });
  }
}
