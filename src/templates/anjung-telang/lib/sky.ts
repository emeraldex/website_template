/**
 * The sky over the house on the home page, at any minute of the day.
 *
 * `skyAt` blends the two nearest keyframes. The moving scene
 * (components/house/mood.ts) paints its sky and tints its daylight with them.
 */
type Palette = { top: string; low: string; far: string };
type Keyframe = { at: number; stars: number; palette: Palette };

/** The slider covers the hours the kitchen is open. */
export const DAY_START = 8 * 60;
export const DAY_END = 22 * 60;

const frames: readonly Keyframe[] = [
  { at: 6.5 * 60, stars: 0.1, palette: { top: '#8E9BD6', low: '#F3C9A8', far: '#8C8FBC' } },
  { at: 8 * 60, stars: 0, palette: { top: '#CFE3EE', low: '#F9E9CC', far: '#A6BBCB' } },
  { at: 13 * 60, stars: 0, palette: { top: '#A9D5EA', low: '#E9F3EA', far: '#9DBBC9' } },
  { at: 17 * 60, stars: 0, palette: { top: '#B9D3EC', low: '#FBE0AE', far: '#A9AEBF' } },
  // The sun goes just before seven, so the sky turns quickly too.
  { at: 18 * 60 + 55, stars: 0.05, palette: { top: '#9189C8', low: '#F4AE84', far: '#695B8B' } },
  { at: 19 * 60, stars: 0.1, palette: { top: '#4B4491', low: '#B4566C', far: '#665789' } },
  { at: 19.25 * 60, stars: 0.15, palette: { top: '#433C88', low: '#A84F6C', far: '#5E4C82' } },
  { at: 20.5 * 60, stars: 1, palette: { top: '#10153A', low: '#3B3478', far: '#232652' } },
  { at: 24 * 60, stars: 1, palette: { top: '#0C1030', low: '#2C2A66', far: '#1D2048' } },
];

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export function mix(a: string, b: string, t: number) {
  const [x, y] = [channels(a), channels(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

export type Sky = Palette & { stars: number };

export function skyAt(minutes: number): Sky {
  const last = frames.length - 1;
  const clamped = Math.min(Math.max(minutes, frames[0].at), frames[last].at);
  const next = Math.max(1, frames.findIndex((f) => f.at >= clamped));
  const [a, b] = [frames[next - 1], frames[next]];
  const t = (clamped - a.at) / (b.at - a.at);
  const palette = Object.fromEntries(
    (Object.keys(a.palette) as (keyof Palette)[]).map((key) => [key, mix(a.palette[key], b.palette[key], t)]),
  ) as Palette;
  return { ...palette, stars: a.stars + (b.stars - a.stars) * t };
}
