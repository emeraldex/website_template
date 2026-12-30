/**
 * The colours of the home page scene at any minute of the day.
 *
 * Each keyframe is a full palette. `skyAt` blends the two nearest ones, and the
 * scene (components/home/scene-art.ts) reads the result as CSS variables.
 */
type Palette = {
  sky1: string;
  sky2: string;
  far: string;
  near: string;
  vein: string;
  ground: string;
  wall: string;
  shade: string;
  roof: string;
  ridge: string;
  trim: string;
  post: string;
  stone: string;
  under: string;
  stair: string;
  stairb: string;
  sun: string;
};
type Keyframe = { at: number; glow: number; stars: number; palette: Palette };

/** The slider covers the hours the kitchen is open. */
export const DAY_START = 8 * 60;
export const DAY_END = 22 * 60;

const frames: readonly Keyframe[] = [
  {
    at: 6.5 * 60, glow: 0.7, stars: 0.1,
    palette: { sky1: '#8E9BD6', sky2: '#F3C9A8', far: '#8C8FBC', near: '#2A5B45', vein: '#7FA98A', ground: '#6E9172', wall: '#343E96', shade: '#1F2560', roof: '#6E4636', ridge: '#4E2F25', trim: '#EFE8DC', post: '#3F2519', stone: '#ACA8A6', under: '#363C56', stair: '#D9D2C8', stairb: '#B4BBE4', sun: '#FFE1B0' },
  },
  {
    at: 8 * 60, glow: 0, stars: 0,
    palette: { sky1: '#CFE3EE', sky2: '#F9E9CC', far: '#A6BBCB', near: '#2F6B4A', vein: '#A9CF9A', ground: '#92B77C', wall: '#3A45A8', shade: '#232A6B', roof: '#94603F', ridge: '#6B3F27', trim: '#FBF8F0', post: '#4C2C1B', stone: '#C9C6BC', under: '#4A5560', stair: '#EFEADF', stairb: '#C9D0F2', sun: '#FFF3CF' },
  },
  {
    at: 13 * 60, glow: 0, stars: 0,
    palette: { sky1: '#A9D5EA', sky2: '#E9F3EA', far: '#9DBBC9', near: '#2E7049', vein: '#B4DBA0', ground: '#8DBA74', wall: '#3F4BB4', shade: '#252C70', roof: '#97613F', ridge: '#6E4128', trim: '#FFFFFF', post: '#4C2C1B', stone: '#D3D0C6', under: '#46525C', stair: '#F6F3EA', stairb: '#D3D9F6', sun: '#FFFFFF' },
  },
  {
    at: 17 * 60, glow: 0, stars: 0,
    palette: { sky1: '#B9D3EC', sky2: '#FBE0AE', far: '#A9AEBF', near: '#32683F', vein: '#C2CF85', ground: '#9CB066', wall: '#3C44A2', shade: '#262A6A', roof: '#9A5D38', ridge: '#6F3E24', trim: '#FFF3DB', post: '#50301C', stone: '#CFC6B2', under: '#4C4C58', stair: '#F3E6CB', stairb: '#CFCDEB', sun: '#FFE3A0' },
  },
  // Just before seven the words turn from dark to light, so the sky turns quickly too.
  {
    at: 18 * 60 + 55, glow: 0.6, stars: 0.05,
    palette: { sky1: '#9189C8', sky2: '#F4AE84', far: '#695B8B', near: '#224E39', vein: '#608B62', ground: '#49674C', wall: '#323A91', shade: '#1B2056', roof: '#673D31', ridge: '#452721', trim: '#F2DFC9', post: '#331E17', stone: '#988A8B', under: '#252645', stair: '#DCC8B7', stairb: '#AFA7D2', sun: '#FFB980' },
  },
  {
    at: 19 * 60, glow: 0.66, stars: 0.1,
    palette: { sky1: '#4B4491', sky2: '#B4566C', far: '#665789', near: '#214D39', vein: '#5C8861', ground: '#46644B', wall: '#313990', shade: '#1A1F55', roof: '#653C31', ridge: '#432620', trim: '#F2DFC8', post: '#321D17', stone: '#958889', under: '#232444', stair: '#DBC7B7', stairb: '#ADA5D1', sun: '#FFB77E' },
  },
  {
    at: 19.25 * 60, glow: 0.75, stars: 0.15,
    palette: { sky1: '#433C88', sky2: '#A84F6C', far: '#5E4C82', near: '#1F4A38', vein: '#4F7F5C', ground: '#3B5A48', wall: '#30388E', shade: '#191E52', roof: '#5E3830', ridge: '#3E2320', trim: '#F0DCC6', post: '#2E1B16', stone: '#8E8084', under: '#1E1F42', stair: '#D8C3B4', stairb: '#A9A0CE', sun: '#FFB27A' },
  },
  {
    at: 20.5 * 60, glow: 0.95, stars: 1,
    palette: { sky1: '#10153A', sky2: '#3B3478', far: '#232652', near: '#12352A', vein: '#2F6B4A', ground: '#16302B', wall: '#28307C', shade: '#10153A', roof: '#3A2324', ridge: '#241518', trim: '#D9D3C6', post: '#1E1318', stone: '#6C6A72', under: '#0C1030', stair: '#B9B4AC', stairb: '#8C93C4', sun: '#F6F1DD' },
  },
  {
    at: 24 * 60, glow: 0.95, stars: 1,
    palette: { sky1: '#0C1030', sky2: '#2C2A66', far: '#1D2048', near: '#103026', vein: '#2A6044', ground: '#132A26', wall: '#252C72', shade: '#0E1232', roof: '#342021', ridge: '#201316', trim: '#CFC9BD', post: '#1B1116', stone: '#605E68', under: '#0A0D28', stair: '#ABA69F', stairb: '#8188B8', sun: '#F6F1DD' },
  },
];

export const LIGHT_INK = '#FFFFFF';
export const DARK_INK = '#10153A';

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export function mix(a: string, b: string, t: number) {
  const [x, y] = [channels(a), channels(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export type Sky = Palette & { glow: number; stars: number; ink: string; sunX: number; sunY: number };

export function skyAt(minutes: number): Sky {
  const last = frames.length - 1;
  const clamped = Math.min(Math.max(minutes, frames[0].at), frames[last].at);
  const next = Math.max(1, frames.findIndex((f) => f.at >= clamped));
  const [a, b] = [frames[next - 1], frames[next]];
  const t = (clamped - a.at) / (b.at - a.at);
  const palette = Object.fromEntries(
    (Object.keys(a.palette) as (keyof Palette)[]).map((key) => [key, mix(a.palette[key], b.palette[key], t)]),
  ) as Palette;
  // Headline text sits on the upper sky, so pick whichever ink reads better there.
  const behind = mix(palette.sky1, palette.sky2, 0.3);
  const ink = contrast(DARK_INK, behind) >= contrast(LIGHT_INK, behind) ? DARK_INK : LIGHT_INK;
  // The sun crosses from the garden side to the kitchen side; after dusk the moon takes its place.
  const night = clamped >= 19.6 * 60;
  const p = night ? (clamped - 19.6 * 60) / (4.4 * 60) : (clamped - 6.5 * 60) / (13.1 * 60);
  return {
    ...palette,
    glow: a.glow + (b.glow - a.glow) * t,
    stars: a.stars + (b.stars - a.stars) * t,
    ink,
    sunX: night ? 1180 + p * 160 : 700 + p * 820,
    sunY: night ? 330 - p * 210 : 640 - Math.sin(p * Math.PI) * 540,
  };
}

/** The scene's CSS variables for a minute of the day. */
export function skyVars(minutes: number): Record<string, string> {
  const { glow, stars, ink, sunX, sunY, ...palette } = skyAt(minutes);
  return {
    ...Object.fromEntries(Object.entries(palette).map(([key, value]) => [`--s-${key}`, value])),
    '--s-glow': glow.toFixed(3),
    '--s-stars': stars.toFixed(3),
    '--s-ink': ink,
    '--s-sun-x': `${sunX.toFixed(1)}px`,
    '--s-sun-y': `${sunY.toFixed(1)}px`,
  };
}
