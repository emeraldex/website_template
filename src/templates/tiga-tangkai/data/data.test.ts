import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { crops as cropIds, makePile, makeSack, makeStalk } from '@/templates/tiga-tangkai/components/grain/shapes';
import { storyAt } from '@/templates/tiga-tangkai/components/grain/story';
import * as behind from '@/templates/tiga-tangkai/data/behind';
import { buyLine, monthsToHarvest, phaseNames, year } from '@/templates/tiga-tangkai/data/calendar';
import * as copy from '@/templates/tiga-tangkai/data/copy';
import { crops } from '@/templates/tiga-tangkai/data/crops';
import { estates } from '@/templates/tiga-tangkai/data/estates';
import { findLot, lots } from '@/templates/tiga-tangkai/data/lots';
import { posts } from '@/templates/tiga-tangkai/data/news';
import * as privacy from '@/templates/tiga-tangkai/data/privacy';
import { pages, route, site, switchLang } from '@/templates/tiga-tangkai/data/site';
import { blank, check, mailLink, message, reference, type Enquiry } from '@/templates/tiga-tangkai/lib/enquiry';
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
const allCopy = pairs([copy, behind, privacy, posts, crops, estates, lots, phaseNames, site]);

describe('pages and languages', () => {
  it('has both languages, filled in, for every line of copy', () => {
    expect(allCopy.length).toBeGreaterThan(250);
    for (const line of allCopy) {
      expect(line.en.trim()).not.toBe('');
      expect(line.ms.trim()).not.toBe('');
    }
  });

  it('has a page for every route in both languages, and lists them in the registry', () => {
    const app = join(process.cwd(), 'src/app/tiga-tangkai');
    for (const page of pages) {
      const file = page.replace(/^\/crops\/.+/, '/crops/[crop]');
      for (const folder of ['(en)', 'ms']) expect(existsSync(join(app, folder, file, 'page.tsx'))).toBe(true);
    }
    expect(getTemplate('tiga-tangkai')?.pages).toEqual(pages.map((page) => (page === '/' ? '' : page)));
  });

  it('keeps a visitor on the same page when they switch language', () => {
    expect(switchLang('/tiga-tangkai/crops/lada', 'ms')).toBe('/tiga-tangkai/ms/crops/lada');
    expect(switchLang('/tiga-tangkai/ms', 'en')).toBe('/tiga-tangkai');
    expect(route('/news', 'ms')).toBe('/tiga-tangkai/ms/news');
  });
});

describe('what the demo may say', () => {
  it('claims no certificate and mentions nothing haram', () => {
    const banned = /\b(mygap|mspo|haccp|iso ?\d+|jakim|halal certified|disahkan halal|shariah|syariah|pork|pig|babi|khinzir|beer|wine|arak|alcohol|alkohol|tobacco|tembakau|insurance|insurans|masjid|surau)\b/i;
    for (const line of allCopy) {
      expect(line.en).not.toMatch(banned);
      expect(line.ms).not.toMatch(banned);
    }
  });

  it('uses placeholder contacts and sends nothing', () => {
    expect(site.contact.email).toMatch(/@example\.com$/);
    expect(site.contact.phone.display).toContain('0000');
    expect(site.enquiriesTo).toBe('');
    expect(mailLink('x', 'TT-1')).toBe(null);
  });
});

describe('crops, lots and the calendar', () => {
  it('has a picture for every crop, grade, estate and article', () => {
    const files = readdirSync(join(process.cwd(), 'public/images/tiga-tangkai'));
    for (const id of cropIds) for (const name of [`stalk-${id}`, `sack-${id}`, `estate-${id}`, ...[0, 1, 2].flatMap((g) => [`pile-${id}-${g}`, `grain-${id}-${g}`])]) expect(files).toContain(`${name}.webp`);
    for (const post of posts) expect(files).toContain(`${post.image}.webp`);
  });

  it('finds a lot however it is typed, and nothing else', () => {
    for (const lot of lots) expect(findLot(lot.id.toLowerCase().replace(/-/g, ' '))).toBe(lot);
    expect(findLot('p0142')?.id).toBe('TT-P-0142');
    expect(findLot('LOT TT-L-0036')?.crop).toBe('lada');
    expect(findLot('')).toBeUndefined();
    expect(findLot('0142')).toBeUndefined();
  });

  it('dates every lot in order, inside its own harvest', () => {
    for (const lot of lots) {
      expect(lot.harvested < lot.milled && lot.milled <= lot.packed).toBe(true);
      expect(year[lot.crop][Number(lot.harvested.slice(5, 7)) - 1]).toBe('h');
    }
  });

  it('has a full year for every crop', () => {
    for (const id of cropIds) expect(year[id]).toMatch(/^[pghr]{12}$/);
    expect(monthsToHarvest('padi', 11)).toBe(1);
    expect(buyLine('padi', 11, 'en')).toContain('January');
    expect(buyLine('jagung', 9, 'ms')).toContain('bulan ini');
  });
});

describe('the enquiry form', () => {
  const good: Enquiry = { ...blank, crop: 'lada', grade: '1', tonnes: 2, place: 'Klang', company: 'Contoh', name: 'Aina', email: 'aina@example.com', consent: true };

  it('accepts a good enquiry and names every problem in a bad one', () => {
    expect(check(good)).toEqual({});
    expect(Object.keys(check(blank)).sort()).toEqual(['company', 'consent', 'crop', 'email', 'grade', 'name', 'place']);
    expect(check({ ...good, tonnes: Number.NaN }).tonnes).toBeDefined();
    expect(check({ ...good, phone: '12' }).phone).toBeDefined();
  });

  it('writes the message in the visitor’s language', () => {
    expect(message(good, 'TT-12345', 'en')).toContain('Black pepper, cracked');
    expect(message(good, 'TT-12345', 'ms')).toContain('Lada hitam, pecah');
    expect(reference('a')).toBe(reference('a'));
    expect(mailLink('hello', 'TT-1', 'sales@example.com')).toContain('mailto:sales@example.com');
  });
});

describe('the moving grain', () => {
  it('fills every point of every shape with a real number', () => {
    const size = 4000;
    for (const id of cropIds)
      for (const shape of [makeStalk(id, size), makePile(id, 0, size), makePile(id, 2, size), makeSack(size, () => null)]) {
        expect(shape.place).toHaveLength(size * 4);
        expect(shape.place.every(Number.isFinite) && shape.facing.every(Number.isFinite)).toBe(true);
        for (let i = 3; i < shape.place.length; i += 4) expect(shape.place[i]).toBeGreaterThan(0);
      }
  });

  it('rests on the stalk, the heap and the sack as the page scrolls', () => {
    expect(storyAt(0)).toBe(0);
    expect(storyAt(0.46)).toBe(1);
    expect(storyAt(1)).toBe(2);
    for (let p = 0.01; p <= 1; p += 0.01) expect(storyAt(p)).toBeGreaterThanOrEqual(storyAt(p - 0.01));
  });
});
