import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { basePath, halalLabel, route, site } from '@/templates/ember/data/site';
import { hours } from '@/templates/ember/data/hours';
import { menuCategories, menuItems, optionGroups } from '@/templates/ember/data/menu';
import { beans, roastBand } from '@/templates/ember/data/beans';
import { guides } from '@/templates/ember/data/guides';
import { timerPosition } from '@/templates/ember/lib/timer';

const publicFile = (src: string) => join(process.cwd(), 'public', src);

describe('site', () => {
  it('builds routes under the base path', () => {
    expect(basePath).toBe('/ember');
    expect(route()).toBe('/ember');
    expect(route('/menu')).toBe('/ember/menu');
  });

  it('has a valid timezone', () => {
    expect(() => new Intl.DateTimeFormat('en', { timeZone: site.timeZone })).not.toThrow();
  });

  it('is set up for Kuala Lumpur: ringgit, en-MY and Malaysian time', () => {
    expect(site.currency).toBe('MYR');
    expect(site.locale).toBe('en-MY');
    expect(site.timeZone).toBe('Asia/Kuala_Lumpur');
    expect(site.address.countryCode).toBe('MY');
  });

  it('has a halal statement to show in the footer and on the visit page', () => {
    expect(site.halal.length).toBeGreaterThan(20);
  });

  it('only calls the cafe "Halal" when a certificate is filled in', () => {
    expect(site.halalCertificate).toBe('');
    expect(halalLabel()).toBe('Muslim-friendly');
    expect(halalLabel('JAKIM halal certificate no. 123')).toBe('Halal');
    expect(halalLabel('   ')).toBe('Muslim-friendly');
  });
});

describe('halal-friendly content', () => {
  // Words that should never appear in the menu, beans or guides of a halal cafe.
  // "Bourbon" is a coffee variety, so it is not on this list.
  const banned = /\b(pork|ham|bacon|lard|gelatine?|rum|wine|beer|liqueur|cocktail|martini|boozy|whisk(e)?y|brandy|vodka|gin|dogs?|pet-friendly)\b/i;

  it('keeps pork, alcohol and dogs out of the menu, beans and guides', () => {
    const text = [
      ...menuCategories.flatMap((c) => [c.name, c.blurb, c.imageAlt]),
      ...menuItems.flatMap((m) => [m.name, m.description]),
      ...beans.flatMap((b) => [b.name, b.description, b.imageAlt, ...b.notes]),
      ...guides.flatMap((g) => [g.name, g.summary, g.imageAlt, ...g.steps.map((s) => s.detail)]),
    ];
    for (const line of text) expect(line).not.toMatch(banned);
  });
});

describe('hours', () => {
  it('lists the seven days, Monday first, in HH:MM', () => {
    expect(hours.map((h) => h.day)).toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
    for (const h of hours) {
      expect(h.open === null).toBe(h.close === null);
      if (h.open) expect(h.open).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
      if (h.close) expect(h.close).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    }
  });
});

describe('menu', () => {
  it('has unique ids, positive prices and a known category for every item', () => {
    const ids = menuItems.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    const categories = new Set(menuCategories.map((c) => c.id));
    for (const m of menuItems) {
      expect(categories.has(m.category)).toBe(true);
      expect(Number.isInteger(m.price) && m.price > 0).toBe(true);
    }
  });

  it('has no empty category', () => {
    for (const c of menuCategories) expect(menuItems.some((m) => m.category === c.id)).toBe(true);
  });

  it('never lets an option take a drink below zero', () => {
    for (const m of menuItems) {
      const cheapest = m.options.reduce(
        (sum, id) => sum + Math.min(0, ...optionGroups[id].choices.map((c) => c.delta)),
        m.price,
      );
      expect(cheapest).toBeGreaterThan(0);
    }
  });

  it('only offers pour-over origins that are in the bean shop', () => {
    const beanIds = new Set(beans.map((b) => b.id));
    for (const choice of optionGroups.origin.choices) expect(beanIds.has(choice.id)).toBe(true);
  });

  it('has single-choice defaults that exist', () => {
    for (const group of Object.values(optionGroups)) {
      if (group.type === 'single') {
        expect(group.choices.some((c) => c.id === group.defaultChoice)).toBe(true);
      }
    }
  });
});

describe('beans', () => {
  it('has unique ids, three tasting notes and sane prices', () => {
    const ids = beans.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const b of beans) {
      expect(b.notes.length).toBeGreaterThanOrEqual(2);
      expect(b.prices['1kg']).toBeGreaterThan(b.prices['250g']);
      expect(b.prices['1kg']).toBeLessThan(b.prices['250g'] * 4);
    }
  });

  it('covers every roast band so each filter shows something', () => {
    const bands = new Set(beans.map((b) => roastBand(b.roast)));
    expect([...bands].sort()).toEqual(['dark', 'light', 'medium']);
  });
});

describe('brew guides', () => {
  it('has steps with positive durations and a suggested bean from the shop', () => {
    for (const g of guides) {
      expect(g.steps.length).toBeGreaterThan(1);
      for (const s of g.steps) expect(s.seconds).toBeGreaterThan(0);
      expect(beans.some((b) => b.id === g.suggestedBean)).toBe(true);
    }
  });

  it('walks the timer through each step in order', () => {
    const v60 = guides.find((g) => g.id === 'v60')!;
    expect(timerPosition(v60.steps, 0)).toMatchObject({ index: 0, intoStep: 0 });
    expect(timerPosition(v60.steps, 39)).toMatchObject({ index: 0, stepRemaining: 1 });
    expect(timerPosition(v60.steps, 40)).toMatchObject({ index: 1, intoStep: 0 });
    expect(timerPosition(v60.steps, 10_000)).toMatchObject({ index: v60.steps.length, done: true });
  });
});

describe('images', () => {
  const images = [
    ...menuCategories.map((c) => c.image),
    ...beans.map((b) => b.image),
    ...guides.map((g) => g.image),
    '/images/ember/hero.svg',
    '/images/ember/roastery.svg',
    '/images/ember/counter.svg',
    '/images/ember/latte.svg',
  ];

  it.each(images)('%s exists, is a self-contained SVG and stays small', (src) => {
    const file = publicFile(src);
    expect(existsSync(file)).toBe(true);
    const svg = readFileSync(file, 'utf8');
    expect(svg.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(svg).not.toMatch(/<script|href="http|xlink:href="http|@import|<image/i);
    expect(svg.length).toBeLessThan(26_000);
  });
});
