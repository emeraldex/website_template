import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { eventPackages } from '@/templates/corner-house/data/event-packages';
import { cafes } from '@/templates/corner-house/data/cafes';

const publicDir = join(__dirname, '..', '..', '..', '..', 'public');

describe('private event packages', () => {
  it('has exactly one package per cafe', () => {
    expect(eventPackages.map((p) => p.cafeId).sort()).toEqual(cafes.map((c) => c.id).sort());
  });

  it('gives each package a price, a sensible group size, a duration and services', () => {
    for (const pkg of eventPackages) {
      expect(pkg.pricePerPax, pkg.cafeId).toBeGreaterThan(0);
      expect(pkg.minPax, pkg.cafeId).toBeGreaterThan(0);
      expect(pkg.maxPax, pkg.cafeId).toBeGreaterThanOrEqual(pkg.minPax);
      expect(pkg.duration.length, pkg.cafeId).toBeGreaterThan(0);
      expect(pkg.services.length, pkg.cafeId).toBeGreaterThan(0);
    }
  });

  it('shows real, distinct photos with descriptions', () => {
    for (const pkg of eventPackages) {
      expect(pkg.gallery.length, pkg.cafeId).toBeGreaterThan(0);
      expect(new Set(pkg.gallery.map((p) => p.src)).size, pkg.cafeId).toBe(pkg.gallery.length);
      for (const photo of pkg.gallery) {
        expect(photo.alt.length, photo.src).toBeGreaterThan(0);
        expect(existsSync(join(publicDir, photo.src)), photo.src).toBe(true);
      }
    }
  });
});
