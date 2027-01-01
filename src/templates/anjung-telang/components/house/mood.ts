import { mix as blend, skyAt } from '@/templates/anjung-telang/lib/sky';
import type { Look, Rgb } from './renderer';
import { buildAt, ease, lampsAt, mix, shotAt, sunAt, timeAt } from './story';

/** Turns a point in the story and a time of day into everything the renderer needs. */

const srgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as unknown as Rgb;
const linear = (c: Rgb) => c.map((v) => v ** 2.2) as unknown as Rgb;
const times = (c: Rgb, k: number) => c.map((v) => v * k) as unknown as Rgb;

/** `minutes` overrides the story's own clock, which is how the time slider changes the light. */
export function moodAt(p: number, aspect: number, o: { minutes?: number; glance?: readonly [number, number]; time?: number } = {}): Look {
  const minutes = o.minutes ?? timeAt(p);
  const sky = skyAt(minutes);
  const sun = sunAt(minutes);
  const build = buildAt(p);
  const inside = ease(0.76, 0.9, p);
  const lamps = lampsAt(minutes);
  const warm: Rgb = [1, mix(0.94, 0.66, sun.warmth), mix(0.84, 0.34, sun.warmth)];
  const top = linear(srgb(sky.top));
  const low = linear(srgb(sky.low));
  const day = 1 - lamps;
  // Through the shutters the eye opens up; outdoors it closes down.
  // While the sun is high none of it reaches the table, so the eye opens further.
  const indoors = mix(mix(2.3, 1.5, ease(985, 1045, minutes)), 1.28, lamps);
  const expose = mix(0.88, indoors, inside) * mix(1, 1.25, lamps * (1 - inside));
  return {
    shot: shotAt(p, aspect),
    glance: o.glance ?? [0, 0],
    build,
    wash: ease(0.1, 0.34, p),
    skyWash: ease(0.13, 0.36, p),
    ink: 1 - ease(0.26, 0.42, p),
    baked: ease(0.5, 0.8, build),
    sunWay: sun.way,
    sun: times(warm, sun.strength * mix(2.35, 4.6, inside)),
    skyTop: times(linear(srgb(blend(sky.top, '#FFFFFF', 0.35 * day))), mix(1.05, 0.95, lamps)),
    skyLow: times(linear(srgb(blend(sky.low, '#DDE6D0', 0.3 * day))), mix(0.8, 0.5, lamps)),
    skyPaintTop: srgb(sky.top),
    skyPaintLow: srgb(sky.low),
    far: srgb(sky.far),
    haze: srgb(blend(sky.low, sky.far, 0.3)),
    lamps: lamps * 1.15,
    night: sky.stars,
    expose,
    time: o.time ?? 0,
  };
}
