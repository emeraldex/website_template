import { describe, expect, it } from 'vitest';
import { nextTier, rewards, tierForPoints, tiers } from '@/data/loyalty';

describe('tierForPoints', () => {
  it.each([
    [0, 'sprout'],
    [1499, 'sprout'],
    [1500, 'bloom'],
    [3999, 'bloom'],
    [4000, 'bouquet'],
    [1_000_000, 'bouquet'],
  ])('%i points -> %s', (points, id) => {
    expect(tierForPoints(points).id).toBe(id);
  });
});

describe('nextTier', () => {
  it('points at the next rung, and runs out at the top', () => {
    expect(nextTier(0)?.id).toBe('bloom');
    expect(nextTier(1500)?.id).toBe('bouquet');
    expect(nextTier(4000)).toBeNull();
  });
});

describe('programme shape', () => {
  it('lists tiers in ascending order, starting from zero', () => {
    expect(tiers[0].threshold).toBe(0);
    const thresholds = tiers.map((t) => t.threshold);
    expect(thresholds).toEqual([...thresholds].sort((a, b) => a - b));
  });

  it('lists rewards from cheapest to dearest', () => {
    const costs = rewards.map((r) => r.points);
    expect(costs).toEqual([...costs].sort((a, b) => a - b));
  });
});
