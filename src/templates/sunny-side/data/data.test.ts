import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { art } from '@/templates/sunny-side/data/art';
import { bases, defaultStack, sauces, sides, stackPricing, toppings, MAX_TOPPINGS, MAX_SAUCES } from '@/templates/sunny-side/data/builder';
import { faqs, marqueeWords, reviews } from '@/templates/sunny-side/data/content';
import { booking, weekHours } from '@/templates/sunny-side/data/hours';
import { dietFilters, featuredSpecial, filterMenu, menuCategories, menuItems } from '@/templates/sunny-side/data/menu';
import { basePath, fullAddress, route, site } from '@/templates/sunny-side/data/site';
import { formatMenuPrice, formatPrice } from '@/templates/sunny-side/lib/format';

const publicDir = join(process.cwd(), 'public');
const unique = (ids: string[]) => new Set(ids).size === ids.length;

describe('site', () => {
  it('routes everything under the template base path', () => {
    expect(basePath).toBe('/sunny-side');
    expect(route()).toBe('/sunny-side');
    expect(route('/menu')).toBe('/sunny-side/menu');
  });

  it('uses a real IANA time zone', () => {
    expect(() => new Intl.DateTimeFormat('en', { timeZone: site.timeZone })).not.toThrow();
  });

  it('keeps the WhatsApp number digits-only (or empty)', () => {
    expect(site.contact.whatsapp).toMatch(/^\d*$/);
  });

  it('is set in Malaysia: Kuala Lumpur time, ringgit and Malaysian English', () => {
    expect(site.timeZone).toBe('Asia/Kuala_Lumpur');
    expect(site.currency).toBe('MYR');
    expect(site.locale).toBe('en-MY');
    expect(site.contact.country).toBe('MY');
    expect(fullAddress).toBe('3, Jalan Contoh, Taman Tun Dr Ismail, 60000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur');
    expect(site.contact.phone.href).toMatch(/^tel:\+60\d{8,10}$/);
  });

  it('formats prices in ringgit', () => {
    expect(formatPrice(32.5)).toBe('RM\u00a032.50');
    expect(formatMenuPrice(26)).toBe('RM\u00a026');
    expect(formatMenuPrice(3.5)).toBe('RM\u00a03.50');
  });

  it('says no pork and no alcohol, without claiming a certificate', () => {
    expect(site.halal).toMatch(/no pork and no alcohol/i);
    expect(site.halal).not.toMatch(/certif/i);
    expect(site.halalBadge.length).toBeGreaterThan(0);
  });
});

describe('hours', () => {
  it('lists seven days, Monday first, with valid times', () => {
    expect(weekHours.map((d) => d.day)).toEqual([
      'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
    ]);
    for (const d of weekHours) {
      expect((d.open === null) === (d.close === null)).toBe(true);
      if (d.open && d.close) {
        expect(d.open).toMatch(/^\d{2}:\d{2}$/);
        expect(d.close > d.open).toBe(true);
      }
    }
  });

  it('opens at least five days a week, with room for a seating each open day', () => {
    const open = weekHours.filter((d) => d.open);
    expect(open.length).toBeGreaterThanOrEqual(5);
    expect(booking.maxParty).toBeGreaterThan(booking.minParty);
  });
});

describe('menu', () => {
  it('has unique ids and every category is filled', () => {
    expect(unique(menuItems.map((i) => i.id))).toBe(true);
    for (const c of menuCategories) expect(menuItems.some((i) => i.category === c.id)).toBe(true);
  });

  it('has positive prices and sensible tags', () => {
    for (const item of menuItems) {
      expect(item.price).toBeGreaterThan(0);
      expect(item.description.length).toBeGreaterThan(10);
      // Vegan already implies vegetarian; don't badge both.
      expect(item.tags.includes('vegan') && item.tags.includes('vegetarian')).toBe(false);
      expect(unique(item.tags)).toBe(true);
    }
  });

  it('points every item at an existing illustration', () => {
    for (const item of menuItems) expect(art[item.art]).toBeDefined();
  });

  it('filters with AND and treats vegan as vegetarian', () => {
    const vegetarian = filterMenu(menuItems, 'all', ['vegetarian']);
    expect(vegetarian.some((i) => i.tags.includes('vegan'))).toBe(true);
    const veganNoNuts = filterMenu(menuItems, 'all', ['vegan', 'nut-free']);
    expect(veganNoNuts.every((i) => i.tags.includes('vegan') && !i.tags.includes('nuts'))).toBe(true);
    expect(filterMenu(menuItems, 'drinks', ['spicy'])).toEqual([]);
  });

  it('gives every filter at least one match on its own', () => {
    for (const f of dietFilters) expect(filterMenu(menuItems, 'all', [f.id]).length).toBeGreaterThan(0);
  });

  it('features a real item', () => {
    expect(menuItems.some((i) => i.id === featuredSpecial.itemId)).toBe(true);
  });
});

describe('builder options', () => {
  it('has unique ids in each list', () => {
    for (const list of [bases, toppings, sauces, sides]) expect(unique(list.map((x) => x.id))).toBe(true);
  });

  it('starts from a valid default stack', () => {
    expect(bases.some((b) => b.id === defaultStack.base)).toBe(true);
    expect(defaultStack.height).toBeGreaterThanOrEqual(stackPricing.minHeight);
    expect(defaultStack.height).toBeLessThanOrEqual(stackPricing.maxHeight);
    expect(defaultStack.toppings.length).toBeLessThanOrEqual(MAX_TOPPINGS);
    expect(defaultStack.sauces.length).toBeLessThanOrEqual(MAX_SAUCES);
    for (const id of defaultStack.toppings) expect(toppings.some((t) => t.id === id)).toBe(true);
    for (const id of defaultStack.sauces) expect(sauces.some((s) => s.id === id)).toBe(true);
    expect(sides.some((s) => s.id === defaultStack.side)).toBe(true);
  });

  it('has a "no side" choice and no negative prices', () => {
    expect(sides.some((s) => s.kind === 'none' && s.price === 0)).toBe(true);
    for (const x of [...toppings, ...sides]) expect(x.price).toBeGreaterThanOrEqual(0);
    for (const b of bases) expect(b.surcharge).toBeGreaterThanOrEqual(0);
  });
});

describe('content', () => {
  it('covers the FAQ topics guests ask about', () => {
    const ids = faqs.map((f) => f.id);
    for (const topic of ['kids', 'halal', 'surau', 'pets', 'wifi', 'parking']) expect(ids).toContain(topic);
    expect(unique(ids)).toBe(true);
  });

  it('keeps every guest-facing word halal and Muslim-friendly', () => {
    const words = [
      ...menuItems.flatMap((i) => [i.name, i.description]),
      ...[...bases, ...toppings, ...sauces, ...sides].map((x) => x.name),
      ...faqs.flatMap((f) => [f.question, f.answer]),
      ...reviews.map((r) => r.quote),
      ...marqueeWords,
      ...Object.values(art).map((a) => a.alt),
    ]
      .join(' ')
      // Allowed only as part of the promise itself ("No pork, no alcohol").
      .replace(/\b(no|without) (pork|alcohol)\b/gi, '')
      // "Beef bacon" is the halal alternative; plain bacon is not.
      .replace(/\bbeef bacon\b/gi, '');
    expect(words).not.toMatch(
      /\b(pork|bacon|ham|lard|alcohol|wine|beer|rum|liqueur|cocktail|boozy|gelatine?|marshmallows?|dogs?|puppuccino)\b/i,
    );
  });

  it('marks reviews as demo placeholders', () => {
    expect(reviews.length).toBeGreaterThan(0);
    for (const r of reviews) expect(r.name).toMatch(/demo/i);
  });
});

describe('artwork', () => {
  it('has a file, an XML declaration and alt text for every illustration', () => {
    for (const [key, image] of Object.entries(art)) {
      const file = join(publicDir, image.src);
      expect(existsSync(file), `${key}: ${image.src}`).toBe(true);
      const svg = readFileSync(file, 'utf8');
      expect(svg.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
      expect(svg).toContain(`viewBox="0 0 ${image.width} ${image.height}"`);
      expect(svg).not.toMatch(/<script|href="http|xlink:href="http|@import|<image/);
      expect(image.alt.length).toBeGreaterThan(20);
    }
  });
});
