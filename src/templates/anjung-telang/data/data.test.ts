import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as behindData from '@/templates/anjung-telang/data/behind';
import * as copy from '@/templates/anjung-telang/data/copy';
import { galleryOrder, pictures } from '@/templates/anjung-telang/data/gallery';
import { gatherings } from '@/templates/anjung-telang/data/gatherings';
import { week } from '@/templates/anjung-telang/data/hours';
import { posts } from '@/templates/anjung-telang/data/journal';
import { dishes, dishesFor, sessionAt, sessions } from '@/templates/anjung-telang/data/menu';
import * as privacy from '@/templates/anjung-telang/data/privacy';
import { fits, rooms, tables } from '@/templates/anjung-telang/data/rooms';
import { halalLabel, pages, route, site, switchLang } from '@/templates/anjung-telang/data/site';
import { sceneArt } from '@/templates/anjung-telang/components/home/scene-art';
import { getTemplate } from '@/templates/registry';

/** Every { en, ms } pair found anywhere inside a value. */
function pairs(value: unknown, found: { en: string; ms: string }[] = []) {
  if (value && typeof value === 'object') {
    const v = value as Record<string, unknown>;
    if (typeof v.en === 'string' && typeof v.ms === 'string') found.push(v as { en: string; ms: string });
    else Object.values(v).forEach((inner) => pairs(inner, found));
  }
  return found;
}
const allCopy = pairs([copy, behindData, privacy, posts, gatherings, dishes, sessions, rooms, week, pictures, site]);

describe('languages', () => {
  it('has both languages, filled in, for every line of copy', () => {
    expect(allCopy.length).toBeGreaterThan(250);
    for (const line of allCopy) {
      expect(line.en.trim()).not.toBe('');
      expect(line.ms.trim()).not.toBe('');
    }
  });

  it('keeps a visitor on the same page when they switch language', () => {
    expect(switchLang('/anjung-telang/menu', 'ms')).toBe('/anjung-telang/ms/menu');
    expect(switchLang('/anjung-telang/ms/menu', 'en')).toBe('/anjung-telang/menu');
    expect(switchLang('/anjung-telang', 'ms')).toBe('/anjung-telang/ms');
    expect(switchLang('/anjung-telang/ms', 'en')).toBe('/anjung-telang');
  });

  it('has a page file for every route in both languages, and lists them all in the registry', () => {
    const app = join(process.cwd(), 'src/app/anjung-telang');
    for (const page of pages) for (const folder of ['(en)', 'ms']) expect(existsSync(join(app, folder, page, 'page.tsx'))).toBe(true);
    expect(getTemplate('anjung-telang')?.pages).toEqual(pages.map((page) => (page === '/' ? '' : page)));
    expect(route('/book', 'ms')).toBe('/anjung-telang/ms/book');
  });
});

describe('halal-friendly content', () => {
  it('claims a certificate only when one is filled in', () => {
    expect(site.halalCertificate).toBe('');
    expect(halalLabel('en')).toBe('Muslim-friendly');
    expect(halalLabel('ms')).toBe('Mesra Muslim');
    expect(halalLabel('en', 'JAKIM 123')).toBe('Halal certified');
  });

  it('keeps pork, alcohol and gambling-style promotions off the menu, offers and articles', () => {
    const banned = /\b(ham|bacon|lard|gelatine?|rum|wine|beer|liqueur|cocktail|whisk(e)?y|vodka|gin|lucky draw|jackpot|cabutan bertuah|wain|arak)\b/i;
    for (const line of pairs([dishes, gatherings, posts, sessions])) {
      expect(line.en).not.toMatch(banned);
      expect(line.ms).not.toMatch(banned);
    }
  });
});

describe('menu', () => {
  it('has unique dishes with a price and a known picture', () => {
    expect(new Set(dishes.map((d) => d.id)).size).toBe(dishes.length);
    for (const dish of dishes) {
      expect(dish.price).toBeGreaterThan(0);
      if (dish.image) expect(Object.keys(pictures)).toContain(dish.image);
      if (dish.tags.includes('vegan')) expect(dish.tags).toContain('veg');
    }
  });

  it('covers opening time with sessions that never overlap or leave a gap', () => {
    expect(sessions[0].from).toBe(8 * 60);
    expect(sessions[sessions.length - 1].to).toBe(22 * 60);
    for (let i = 1; i < sessions.length; i += 1) expect(sessions[i].from).toBe(sessions[i - 1].to);
    for (const s of sessions) expect(dishesFor(s.id).length).toBeGreaterThanOrEqual(3);
    expect(sessionAt(16 * 60).id).toBe('petang');
    expect(sessionAt(23 * 60).id).toBe('malam');
    expect(sessionAt(5 * 60).id).toBe('pagi');
  });
});

describe('the plan of the house', () => {
  it('puts every table inside its own room', () => {
    for (const table of tables) {
      const room = rooms.find((r) => r.id === table.room);
      expect(room).toBeDefined();
      if (!room) continue;
      expect(table.x).toBeGreaterThan(room.x);
      expect(table.x).toBeLessThan(room.x + room.w);
      expect(table.y).toBeGreaterThan(room.y);
      expect(table.y).toBeLessThan(room.y + room.h);
    }
  });

  it('has a table for every party size the form allows', () => {
    for (let party = 1; party <= 14; party += 1) expect(tables.some((t) => fits(t, party))).toBe(true);
  });
});

describe('pictures', () => {
  const folder = join(process.cwd(), 'public/images/anjung-telang');

  it('has 25 or more pictures in the gallery, each listed once', () => {
    expect(galleryOrder.length).toBeGreaterThanOrEqual(25);
    expect(new Set(galleryOrder).size).toBe(galleryOrder.length);
  });

  it('has a file for every picture and a picture for every file', () => {
    expect(readdirSync(folder).sort()).toEqual(Object.keys(pictures).map((name) => `${name}.svg`).sort());
  });

  it.each(Object.keys(pictures))('%s is a self-contained drawing', (name) => {
    const svg = readFileSync(join(folder, `${name}.svg`), 'utf8');
    expect(svg.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(svg).not.toMatch(/<script|href="http|xlink:href|@import|<image/i);
    expect(svg.length).toBeLessThan(130_000);
  });

  it('keeps scripts and handlers out of the inlined scene', () => {
    expect(sceneArt).not.toMatch(/<script|\son\w+=|href=/i);
  });
});
