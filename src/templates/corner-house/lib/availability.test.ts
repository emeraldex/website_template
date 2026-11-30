import { describe, expect, it } from 'vitest';
import {
  addHours,
  bookingReference,
  formatSlotRange,
  eventSlots,
  fitsOpeningHours,
  hoursForDate,
  isClosed,
  MAX_EVENT_HOURS,
  sharedSlots,
  toggleSlot,
} from '@/templates/corner-house/lib/availability';
import { cafes, getCafe } from '@/templates/corner-house/data/cafes';

const MONDAY = '2026-11-23';
const FRIDAY = '2026-11-27';

const bakery = getCafe('bakery')!.hours; // Tue–Sun 8am – 7pm
const kitchen = getCafe('kitchen')!.hours; // Tue–Sun 11am – 7pm

describe('hoursForDate', () => {
  it('knows both cafes are closed on Mondays', () => {
    expect(hoursForDate(MONDAY, bakery)).toBeNull();
    expect(isClosed(MONDAY, kitchen)).toBe(true);
  });

  it("returns each cafe's own hours on an open day", () => {
    expect(hoursForDate(FRIDAY, bakery)).toMatchObject({ open: '08:00', close: '19:00' });
    expect(hoursForDate(FRIDAY, kitchen)).toMatchObject({ open: '11:00', close: '19:00' });
  });
});

describe('eventSlots', () => {
  it('offers no slots on a closed day', () => {
    expect(eventSlots(MONDAY, bakery)).toEqual([]);
  });

  it('runs in one-hour slots from opening to closing', () => {
    const slots = eventSlots(FRIDAY, bakery);
    expect(slots[0]).toEqual({ start: '08:00', end: '09:00' });
    expect(slots.at(-1)).toEqual({ start: '18:00', end: '19:00' });
    expect(slots).toHaveLength(11);
  });

  it("follows each cafe's own hours", () => {
    expect(eventSlots(FRIDAY, kitchen)[0]).toEqual({ start: '11:00', end: '12:00' });
    expect(eventSlots(FRIDAY, kitchen)).toHaveLength(8);
  });
});

describe('sharedSlots', () => {
  it('spans both cafes and says which is open each hour', () => {
    const slots = sharedSlots(FRIDAY, cafes);
    expect(slots[0]).toEqual({ start: '08:00', end: '09:00', openAt: ['bakery'] });
    expect(slots.find((s) => s.start === '11:00')?.openAt).toEqual(['bakery', 'kitchen']);
    expect(slots.at(-1)?.end).toBe('19:00');
  });

  it('is empty when every cafe is closed', () => {
    expect(sharedSlots(MONDAY, cafes)).toEqual([]);
  });
});

describe('fitsOpeningHours and addHours', () => {
  it('accepts a booking that ends at closing time and rejects one that runs past it', () => {
    expect(fitsOpeningHours(FRIDAY, '15:00', 4, bakery)).toBe(true); // 3pm – 7pm
    expect(fitsOpeningHours(FRIDAY, '16:00', 4, bakery)).toBe(false); // would end 8pm
    expect(fitsOpeningHours(MONDAY, '12:00', 1, bakery)).toBe(false);
  });

  it('rejects slots before a cafe opens', () => {
    expect(fitsOpeningHours(FRIDAY, '09:00', 2, bakery)).toBe(true);
    expect(fitsOpeningHours(FRIDAY, '09:00', 2, kitchen)).toBe(false); // Kitchen opens 11am
  });

  it('describes a booking as a range with its length', () => {
    expect(formatSlotRange('15:00', 3)).toBe('3pm – 6pm (3 hours)');
    expect(formatSlotRange('10:00', 1)).toBe('10am – 11am (1 hour)');
  });

  it('adds whole hours to a time', () => {
    expect(addHours('15:00', 3)).toBe('18:00');
    expect(addHours('09:30', 1)).toBe('10:30');
  });
});

describe('toggleSlot', () => {
  it('starts a one-hour selection, and clears it when tapped again', () => {
    const one = toggleSlot(null, 3);
    expect(one).toEqual({ from: 3, hours: 1 });
    expect(toggleSlot(one, 3)).toBeNull();
  });

  it('extends forwards or backwards with neighbouring slots', () => {
    expect(toggleSlot({ from: 3, hours: 1 }, 4)).toEqual({ from: 3, hours: 2 });
    expect(toggleSlot({ from: 3, hours: 2 }, 2)).toEqual({ from: 2, hours: 3 });
  });

  it('never goes beyond the four-hour maximum', () => {
    expect(MAX_EVENT_HOURS).toBe(4);
    expect(toggleSlot({ from: 2, hours: 4 }, 6)).toEqual({ from: 6, hours: 1 });
    expect(toggleSlot({ from: 2, hours: 4 }, 1)).toEqual({ from: 1, hours: 1 });
  });

  it('shortens when a slot inside the selection is tapped', () => {
    expect(toggleSlot({ from: 2, hours: 4 }, 3)).toEqual({ from: 2, hours: 2 });
    expect(toggleSlot({ from: 2, hours: 3 }, 2)).toEqual({ from: 3, hours: 2 });
  });

  it('starts afresh when a slot away from the selection is tapped', () => {
    expect(toggleSlot({ from: 2, hours: 2 }, 8)).toEqual({ from: 8, hours: 1 });
  });
});

describe('bookingReference', () => {
  it('is stable and avoids the easily-confused letters I and O', () => {
    const ref = bookingReference('2026-12-01|12:00|guest@example.com');
    expect(ref).toBe(bookingReference('2026-12-01|12:00|guest@example.com'));
    expect(ref).toMatch(/^TT-[A-HJ-NP-Z]{2}\d{4}$/);
  });
});
