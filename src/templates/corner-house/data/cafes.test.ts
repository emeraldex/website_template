import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { addressLines, cafes, fullAddress, mapEmbed, mapLink } from '@/templates/corner-house/data/cafes';

const publicDir = join(__dirname, '..', '..', '..', '..', 'public');

describe('cafes', () => {
  it('lists the demo cafes in order', () => {
    expect(cafes.map((cafe) => cafe.name)).toEqual(['Corner House Bakery', 'Corner House Kitchen']);
  });

  it('gives each cafe a unique id, a description and a photo that exists', () => {
    expect(new Set(cafes.map((cafe) => cafe.id)).size).toBe(cafes.length);
    for (const cafe of cafes) {
      expect(cafe.description.length, cafe.id).toBeGreaterThan(0);
      expect(cafe.imageAlt.length, cafe.id).toBeGreaterThan(0);
      expect(existsSync(join(publicDir, cafe.image)), cafe.image).toBe(true);
    }
  });

  it('gives each cafe page its words and a gallery of real, distinct photos', () => {
    for (const cafe of cafes) {
      expect(cafe.tagline.length, cafe.id).toBeGreaterThan(0);
      expect(cafe.story.length, cafe.id).toBeGreaterThan(0);
      expect(cafe.highlights, cafe.id).toHaveLength(3);
      expect(cafe.gallery.length, cafe.id).toBeGreaterThan(0);
      expect(new Set(cafe.gallery.map((p) => p.src)).size, cafe.id).toBe(cafe.gallery.length);
      for (const photo of cafe.gallery) {
        expect(photo.alt.length, photo.src).toBeGreaterThan(0);
        expect(existsSync(join(publicDir, photo.src)), photo.src).toBe(true);
      }
    }
  });

  it("never shows the same photo in both cafes' galleries", () => {
    const [a, b] = cafes.map((cafe) => new Set(cafe.gallery.map((p) => p.src)));
    for (const src of a) expect(b.has(src), src).toBe(false);
  });

  it('gives each cafe a dialable phone and a full week of hours', () => {
    for (const cafe of cafes) {
      expect(cafe.phone.href, cafe.id).toMatch(/^\+60\d{8,10}$/);
      expect(cafe.hours.map((d) => d.day), cafe.id).toEqual([
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
      ]);
      for (const day of cafe.hours) {
        if (day.open && day.close) expect(day.open < day.close, `${cafe.id} ${day.day}`).toBe(true);
      }
    }
  });

  it('has the demo numbers and hours', () => {
    const [bakery, kitchen] = cafes;
    expect(bakery.phone).toEqual({ display: '03-0000 0001', href: '+60300000001' });
    expect(kitchen.phone).toEqual({ display: '03-0000 0002', href: '+60300000002' });
    expect(bakery.hours[1]).toMatchObject({ open: '08:00', close: '19:00' });
    expect(kitchen.hours[1]).toMatchObject({ open: '11:00', close: '19:00' });
    expect(bakery.hours[0].open).toBeNull();
    expect(kitchen.hours[0].open).toBeNull();
  });

  it('formats each address as display lines and one line', () => {
    const [bakery, kitchen] = cafes;
    expect(fullAddress(bakery)).toBe(
      '1, Jalan Contoh, Old Town, 50000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur',
    );
    expect(addressLines(kitchen)).toEqual([
      '2, Jalan Contoh',
      'Old Town',
      '50000 Kuala Lumpur',
      'Wilayah Persekutuan Kuala Lumpur',
    ]);
  });

  it('builds map links with the address safely encoded', () => {
    const [bakery] = cafes;
    expect(mapLink(bakery)).toBe(
      'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Corner House Bakery, ' + fullAddress(bakery)),
    );
    expect(mapEmbed(bakery)).toContain('output=embed');
    expect(mapEmbed(bakery)).not.toContain(' ');
  });
});
