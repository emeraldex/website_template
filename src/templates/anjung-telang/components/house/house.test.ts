import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildHouse, door, floorY, plateY, X, Z } from './house';
import { atlasSize } from './mesh';
import { moodAt } from './mood';
import { buildAt, chapterAt, lampsAt, shotAt, stops, storyEnd, sunAt, timeAt } from './story';
import { DAY_END, DAY_START } from '@/templates/anjung-telang/lib/sky';

const folder = join(process.cwd(), 'public/scenes/anjung-telang');
const full = buildHouse(false);
const light = buildHouse(true);

/** Width and height from a WebP file's header. */
function sizeOf(name: string) {
  const file = readFileSync(join(folder, name));
  const kind = file.toString('ascii', 12, 16);
  if (kind === 'VP8X') return [1 + file.readUIntLE(24, 3), 1 + file.readUIntLE(27, 3)];
  if (kind === 'VP8L') {
    const bits = file.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  return [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff];
}

describe('the house', () => {
  it('builds the same house for phones, with fewer tiles and leaves', () => {
    expect(light.mesh.count).toBeLessThan(full.mesh.count * 0.65);
    // Both versions read the same stored light, by number, so these must match.
    expect(light.mesh.corners).toBe(full.mesh.corners);
    expect([...light.kit.charts.values()]).toEqual([...full.kit.charts.values()]);
  });

  it('points every triangle at a real corner', () => {
    for (const { mesh } of [full, light]) {
      expect(mesh.index.length % 3).toBe(0);
      expect(mesh.index.reduce((most, i) => Math.max(most, i), 0)).toBeLessThan(mesh.count);
      expect(mesh.place.every(Number.isFinite)).toBe(true);
      expect(mesh.ground).toBeLessThan(mesh.leaves);
      expect(mesh.leaves).toBeLessThan(mesh.index.length);
    }
  });

  it('keeps the light patches apart and inside their picture', () => {
    const all = [...full.kit.charts.values()];
    for (const a of all) {
      expect(a.x + a.w).toBeLessThanOrEqual(atlasSize);
      expect(a.y + a.h).toBeLessThanOrEqual(atlasSize);
      for (const b of all) if (a !== b) expect(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y).toBe(true);
    }
  });

  it('has stored light that fits it (run scripts/anjung-telang/bake.sh after changing the house)', () => {
    expect(sizeOf('light.webp')).toEqual([atlasSize, atlasSize * 3]);
    expect(sizeOf('corners.webp')).toEqual([256, Math.ceil(full.mesh.corners / 256) * 3]);
  });

  it('stays light to download', () => {
    const kb = (name: string) => statSync(join(folder, name)).size / 1024;
    expect(kb('light.webp') + kb('corners.webp')).toBeLessThan(420);
    for (const name of ['drawing', 'built', 'table']) for (const cut of ['wide', 'tall']) expect(kb(`${name}-${cut}.webp`)).toBeLessThan(name === 'drawing' ? 110 : 260);
  });
});

describe('the story', () => {
  const points = Array.from({ length: 401 }, (_, i) => i / 400);

  it('only ever moves the day forward, inside opening hours', () => {
    for (let i = 1; i < points.length; i += 1) expect(timeAt(points[i])).toBeGreaterThanOrEqual(timeAt(points[i - 1]));
    expect(timeAt(0)).toBe(DAY_START);
    expect(storyEnd).toBeLessThan(DAY_END);
  });

  it('finishes the house before the walk begins', () => {
    expect(buildAt(0)).toBe(0);
    expect(buildAt(0.46)).toBeGreaterThan(1);
  });

  it('shows one set of words at a time, and each of them where the keyboard is sent for it', () => {
    stops.forEach((p, i) => expect(chapterAt(p)).toBe(i));
  });

  it.each([0.46, 0.75, 1, 1.2, 1.78, 2.4])('walks through the doorway, not the wall, on a screen of shape %s', (aspect) => {
    for (let i = 1; i < points.length; i += 1) {
      const [a, b] = [shotAt(points[i - 1], aspect).eye, shotAt(points[i], aspect).eye];
      expect(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])).toBeLessThan(1.3);
      if (a[0] < X[1] && b[0] >= X[1]) {
        expect(b[2]).toBeGreaterThan(door.from + 0.2);
        expect(b[2]).toBeLessThan(door.to - 0.2);
      }
      const indoors = b[0] > X[0] && b[0] < X[3] && b[2] > Z[0] && b[2] < Z[2];
      if (indoors) {
        expect(b[1]).toBeGreaterThan(floorY + 1);
        expect(b[1]).toBeLessThan(plateY - 0.5);
      }
    }
  });

  it('has the sun up by day and the lamps on by night, never both at full', () => {
    expect(sunAt(13 * 60).strength).toBe(1);
    expect(lampsAt(13 * 60)).toBe(0);
    expect(sunAt(21 * 60).strength).toBe(0);
    expect(lampsAt(21 * 60)).toBe(1);
    for (let m = DAY_START; m <= DAY_END; m += 5) expect(Math.hypot(...sunAt(m).way)).toBeCloseTo(1, 5);
  });

  it('gives the renderer a finite number for everything, at any time and shape', () => {
    for (const p of [0, 0.3, 0.6, 0.85, 1]) for (const minutes of [480, 800, 1120, 1320]) for (const value of Object.values(moodAt(p, 0.5, { minutes })).flat(2)) if (typeof value === 'number') expect(Number.isFinite(value)).toBe(true);
  });
});
