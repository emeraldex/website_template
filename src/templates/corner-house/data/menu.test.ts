import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  featuredItems,
  isPriceOnRequest,
  menuCategories,
  menuItems,
  servedAt,
  tagLabels,
} from '@/templates/corner-house/data/menu';
import { cafes } from '@/templates/corner-house/data/cafes';

const publicDir = join(__dirname, '..', '..', '..', '..', 'public');
const categoryIds = new Set(menuCategories.map((c) => c.id));

describe('menu data integrity', () => {
  it('has items and categories', () => {
    expect(menuItems.length).toBeGreaterThan(0);
    expect(menuCategories.length).toBeGreaterThan(0);
  });

  it('gives every item a unique id', () => {
    const ids = menuItems.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('files every item under a category that exists', () => {
    for (const item of menuItems) expect(categoryIds, item.id).toContain(item.category);
  });

  it('has no empty sections', () => {
    for (const cat of menuCategories) {
      expect(menuItems.some((i) => i.category === cat.id), cat.id).toBe(true);
    }
  });

  it('only uses tags that have a label', () => {
    for (const item of menuItems) {
      for (const tag of item.tags) expect(Object.keys(tagLabels), item.id).toContain(tag);
    }
  });

  it('points every item and category at an image that is actually in /public', () => {
    const images = [...menuItems.map((i) => i.image), ...menuCategories.map((c) => c.image)];
    for (const src of new Set(images)) {
      expect(existsSync(join(publicDir, src)), `missing ${src}`).toBe(true);
    }
  });

  it("never shows one dish's photograph on another food card", () => {
    // A photo of a specific dish is fine as a generic for drinks (one cup for
    // every coffee), but on food it reads as "this is the dish". Each real photo in
    // a food section must belong to exactly one dish; the rest use illustrations.
    const food = new Set(['breakfast', 'sandwiches', 'bowls', 'mains', 'sides', 'bakes', 'desserts']);
    const owners = new Map<string, string[]>();
    for (const item of menuItems) {
      if (!food.has(item.category) || !/\.(jpe?g|png|webp)$/i.test(item.image)) continue;
      owners.set(item.image, [...(owners.get(item.image) ?? []), item.name]);
    }
    for (const [image, names] of owners) {
      expect(names, `${image} is shown on: ${names.join(', ')}`).toHaveLength(1);
    }
  });

  it('never has a negative price', () => {
    for (const item of menuItems) expect(item.price, item.id).toBeGreaterThanOrEqual(0);
  });

  it('only prices on request within the cakes & desserts section', () => {
    // A zero price anywhere else is most likely a typo, not a policy. If your
    // menu prices other sections on the day, widen this list.
    for (const item of menuItems.filter(isPriceOnRequest)) expect(item.category, item.id).toBe('desserts');
  });

  it('only features dishes that show a price', () => {
    expect(featuredItems.length).toBeGreaterThan(0);
    for (const item of featuredItems) expect(isPriceOnRequest(item), item.id).toBe(false);
  });

  it('serves every item at one or both cafes, named correctly', () => {
    const cafeIds = new Set<string>(cafes.map((cafe) => cafe.id));
    for (const item of menuItems) {
      const ids = servedAt(item);
      expect(ids.length, item.id).toBeGreaterThan(0);
      expect(new Set(ids).size, item.id).toBe(ids.length);
      for (const id of ids) expect(cafeIds, item.id).toContain(id);
    }
  });

  it('leaves availableAt out when both cafes serve an item', () => {
    for (const item of menuItems) {
      if (item.availableAt) expect(item.availableAt.length, item.id).toBeLessThan(cafes.length);
    }
  });
});
