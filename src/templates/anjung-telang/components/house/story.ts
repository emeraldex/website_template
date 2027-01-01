/**
 * The story the scroll tells, as plain functions of how far it has gone (0 to 1).
 *
 *   0.00  an ink drawing of the house
 *   0.07  it is built, board by board, through the morning
 *   0.46  the day passes outside
 *   0.62  up the stairs and through the door
 *   0.90  the long table, as the lamps come on
 */
import { floorY } from './house';
import type { V3 } from './mesh';

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** How built the house is at each point of the story. */
export const buildAt = (p: number) => clamp((p - 0.045) / 0.4) * 1.06;

/** The time of day in minutes. The story ends at twenty past seven, when the lamps are on. */
const hours: readonly (readonly [number, number])[] = [[0, 480], [0.07, 480], [0.44, 620], [0.6, 1000], [0.78, 1045], [0.86, 1066], [0.92, 1096], [1, 1160]];
export const storyEnd = hours[hours.length - 1][1];
export function timeAt(p: number) {
  for (let i = 1; i < hours.length; i += 1) {
    const [[a, from], [b, to]] = [hours[i - 1], hours[i]];
    if (p <= b) return mix(from, to, clamp((p - a) / (b - a)));
  }
  return storyEnd;
}

/** Which words are showing: 0 the headline, 1 the build, 2 the hours, 3 the porch, 4 the table, -1 none. */
export const stops = [0, 0.27, 0.54, 0.74, 0.97] as const;
export function chapterAt(p: number) {
  if (p < 0.085) return 0;
  if (p > 0.15 && p < 0.4) return 1;
  if (p > 0.45 && p < 0.635) return 2;
  if (p > 0.67 && p < 0.79) return 3;
  if (p > 0.9) return 4;
  return -1;
}

/**
 * Where the sun stands. It rises on the garden side, and by late afternoon it
 * is low in front of the house, so it reaches through the shutters to the table.
 */
export function sunAt(minutes: number): { way: V3; strength: number; warmth: number } {
  const t = clamp((minutes - 390) / (1165 - 390));
  const high = (Math.sin(Math.PI * t) * 57 + 3) * (Math.PI / 180);
  const round = mix(-62, 24, t) * (Math.PI / 180);
  const way: V3 = [Math.sin(round) * Math.cos(high), Math.sin(high), Math.cos(round) * Math.cos(high)];
  return { way, strength: ease(0, 0.05, t) * (1 - ease(0.93, 1, t)), warmth: 1 - ease(0.06, 0.5, Math.sin(Math.PI * t)) };
}
/** Lamps come on through the last light. */
export const lampsAt = (minutes: number) => ease(1080, 1150, minutes);

export type Shot = { eye: V3; look: V3; fov: number; shift: readonly [number, number] };
type Key = Shot & { at: number };

const e = floorY + 1.42;
/** Computers: the words sit on the left, so the house stands to the right. */
const wide: readonly Key[] = [
  { at: 0, eye: [-8, 3.2, 43], look: [0, 3.9, 0], fov: 21, shift: [0.42, -0.14] },
  { at: 0.06, eye: [-8, 3.2, 43], look: [0, 3.9, 0], fov: 21, shift: [0.42, -0.14] },
  { at: 0.2, eye: [-16, 7, 33], look: [0, 3.5, 0], fov: 23, shift: [0.34, -0.06] },
  { at: 0.34, eye: [-19, 12, 28], look: [0, 3.6, 0.5], fov: 24, shift: [0.3, -0.02] },
  { at: 0.46, eye: [-16, 4.6, 24], look: [-0.6, 3.7, 1], fov: 28, shift: [0.26, -0.05] },
  { at: 0.58, eye: [-9.8, 2.1, 21], look: [-1, 3.4, 1.5], fov: 31, shift: [0.2, -0.08] },
  { at: 0.66, eye: [-5.1, 1.75, 14.2], look: [-3.9, 3.1, 4], fov: 36, shift: [0.06, 0] },
  { at: 0.73, eye: [-4.3, 2.35, 7.9], look: [-4.1, 2.9, 2], fov: 46, shift: [0, 0] },
  { at: 0.79, eye: [-4.2, e + 0.08, 5.3], look: [-3.5, 2.75, 1.6], fov: 52, shift: [0, 0] },
  { at: 0.845, eye: [-4.15, e + 0.1, 3.75], look: [-1, 2.65, 3], fov: 54, shift: [0, 0] },
  { at: 0.91, eye: [-2.95, e + 0.08, 3.2], look: [0.5, 2.5, 3.0], fov: 52, shift: [0.1, 0] },
  { at: 1, eye: [-2.3, e + 0.02, 3.28], look: [0.75, 2.52, 2.95], fov: 53, shift: [0.18, 0] },
];
/** Phones: the headline sits on top of the drawing, and later words sit in a card below the house. */
const tall: readonly Key[] = [
  { at: 0, eye: [-9.5, 3.6, 52], look: [-0.1, 3.9, 0], fov: 31, shift: [0.02, -0.26] },
  { at: 0.06, eye: [-9.5, 3.6, 52], look: [-0.1, 3.9, 0], fov: 31, shift: [0.02, -0.26] },
  { at: 0.2, eye: [-25, 10.5, 42], look: [-0.2, 3.4, 0], fov: 33, shift: [0, 0.24] },
  { at: 0.34, eye: [-27, 16, 36], look: [-0.2, 3.4, 0], fov: 34, shift: [0, 0.3] },
  { at: 0.46, eye: [-20, 6, 35], look: [-0.6, 3.6, 1], fov: 35, shift: [0, 0.28] },
  { at: 0.58, eye: [-11.5, 2.6, 31], look: [-1.2, 3.6, 1.5], fov: 36, shift: [0, 0.26] },
  { at: 0.66, eye: [-5.2, 1.8, 15], look: [-4.1, 3.4, 4], fov: 46, shift: [0, 0.14] },
  { at: 0.73, eye: [-4.3, 2.4, 8.3], look: [-4.15, 3, 2], fov: 58, shift: [0, 0.1] },
  { at: 0.79, eye: [-4.2, e + 0.1, 5.5], look: [-3.6, 2.75, 1.6], fov: 66, shift: [0, 0.06] },
  { at: 0.845, eye: [-4.2, e + 0.16, 3.8], look: [-1, 2.5, 3], fov: 70, shift: [0, 0.1] },
  { at: 0.91, eye: [-2.95, e + 0.3, 3.2], look: [0.5, 2.1, 3.03], fov: 70, shift: [0, 0.22] },
  { at: 1, eye: [-2.3, e + 0.34, 3.1], look: [0.6, 1.85, 3.0], fov: 70, shift: [0, 0.26] },
];

/** A smooth curve through the keys that never overshoots them (Fritsch and Carlson's method). */
function through(keys: readonly Key[], pick: (k: Key) => number, p: number) {
  const n = keys.length;
  let i = 0;
  while (i < n - 2 && p > keys[i + 1].at) i += 1;
  const slope = (k: number) => (pick(keys[k + 1]) - pick(keys[k])) / (keys[k + 1].at - keys[k].at);
  const tangent = (k: number) => {
    if (k === 0 || k === n - 1) return 0;
    const [a, b] = [slope(k - 1), slope(k)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const h = keys[i + 1].at - keys[i].at;
  const t = clamp((p - keys[i].at) / h);
  const [t2, t3] = [t * t, t * t * t];
  return (2 * t3 - 3 * t2 + 1) * pick(keys[i]) + (t3 - 2 * t2 + t) * h * tangent(i) + (-2 * t3 + 3 * t2) * pick(keys[i + 1]) + (t3 - t2) * h * tangent(i + 1);
}

function shotFrom(keys: readonly Key[], p: number): Shot {
  const v = (f: (k: Key) => number) => through(keys, f, p);
  return {
    eye: [v((k) => k.eye[0]), v((k) => k.eye[1]), v((k) => k.eye[2])],
    look: [v((k) => k.look[0]), v((k) => k.look[1]), v((k) => k.look[2])],
    fov: v((k) => k.fov),
    shift: [v((k) => k.shift[0]), v((k) => k.shift[1])],
  };
}

/** At and below this shape the phone's path is used whole; from `wideFrom` up, the computer's. */
export const tallTo = 0.9;
export const wideFrom = 1.35;

/** The camera for a point in the story on a screen of this shape (width over height). */
export function shotAt(p: number, aspect: number): Shot {
  const t = clamp((aspect - tallTo) / (wideFrom - tallTo));
  if (t <= 0) {
    // On a shorter phone the card takes more of the picture, so everything after the drawing moves up a little.
    const shot = shotFrom(tall, p);
    const short = clamp((aspect - 0.5) / 0.16);
    // A tablet's card is small beside the picture, so there the house can stand lower.
    const broad = clamp((aspect - 0.67) / 0.06);
    return { ...shot, shift: [shot.shift[0], shot.shift[1] + (0.14 * short - 0.4 * broad) * ease(0.06, 0.2, p)] };
  }
  if (t >= 1) return shotFrom(wide, p);
  const [a, b] = [shotFrom(tall, p), shotFrom(wide, p)];
  const m = (x: V3, y: V3): V3 => [mix(x[0], y[0], t), mix(x[1], y[1], t), mix(x[2], y[2], t)];
  return { eye: m(a.eye, b.eye), look: m(a.look, b.look), fov: mix(a.fov, b.fov, t), shift: [mix(a.shift[0], b.shift[0], t), mix(a.shift[1], b.shift[1], t)] };
}
