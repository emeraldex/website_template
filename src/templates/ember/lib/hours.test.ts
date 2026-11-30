import { describe, expect, it } from 'vitest';
import type { DayHours } from '@/templates/ember/data/hours';
import { hours } from '@/templates/ember/data/hours';
import {
  MINUTES_PER_DAY,
  formatClock,
  openStatus,
  pickupSlots,
  zonedNow,
  type ZonedNow,
} from '@/templates/ember/lib/hours';

/** A point in the week: day 0 = Monday. */
const at = (day: number, time: string): ZonedNow => {
  const [h, m] = time.split(':').map(Number);
  const minutes = h * 60 + m;
  return { day, minutes, weekMinute: day * MINUTES_PER_DAY + minutes };
};

const MON = 0, THU = 3, FRI = 4, SAT = 5, SUN = 6;

describe('formatClock', () => {
  it('formats 12-hour times with midnight and noon spelled out', () => {
    expect(formatClock(0)).toBe('midnight');
    expect(formatClock(720)).toBe('noon');
    expect(formatClock(7 * 60)).toBe('7am');
    expect(formatClock(21 * 60 + 45)).toBe('9.45pm');
    expect(formatClock(MINUTES_PER_DAY + 60)).toBe('1am');
  });
});

describe('zonedNow', () => {
  it('reads the weekday and time in the roastery timezone, not UTC', () => {
    // 2026-11-30 is a Monday. 17:30 UTC is 01:30 Tuesday in Kuala Lumpur (UTC+8).
    const z = zonedNow(new Date('2026-11-30T17:30:00Z'), 'Asia/Kuala_Lumpur');
    expect(z.day).toBe(1);
    expect(z.minutes).toBe(90);
  });

  it('uses the same UTC+8 offset all year (Malaysia has no daylight saving)', () => {
    // 2026-06-15 is also a Monday: 17:30 UTC is still 01:30 Tuesday.
    const z = zonedNow(new Date('2026-06-15T17:30:00Z'), 'Asia/Kuala_Lumpur');
    expect(z).toEqual({ day: 1, minutes: 90, weekMinute: MINUTES_PER_DAY + 90 });
  });

  it('handles midnight without reporting hour 24', () => {
    const z = zonedNow(new Date('2026-11-29T16:00:00Z'), 'Asia/Kuala_Lumpur'); // 00:00 Mon
    expect(z).toEqual({ day: 0, minutes: 0, weekMinute: 0 });
  });
});

describe('openStatus with the demo hours', () => {
  it('is open during the day', () => {
    const s = openStatus(hours, at(MON, '12:00'));
    expect(s.open).toBe(true);
    expect(s.label).toBe('Open now · until 10pm');
  });

  it('stays open past midnight on a late night (Friday into Saturday)', () => {
    const s = openStatus(hours, at(SAT, '00:30'));
    expect(s.open).toBe(true);
    if (s.open) {
      expect(s.minutesLeft).toBe(30);
      expect(s.closingSoon).toBe(true);
      expect(s.label).toBe('Closing soon · 1am');
    }
  });

  it('closes at midnight on Thursday', () => {
    expect(openStatus(hours, at(THU, '23:59')).open).toBe(true);
    const s = openStatus(hours, at(FRI, '00:00'));
    expect(s.open).toBe(false);
    expect(s.label).toBe('Closed · opens 7am');
  });

  it('says when it opens next, naming tomorrow or the weekday', () => {
    expect(openStatus(hours, at(MON, '22:30')).label).toBe('Closed · opens tomorrow 7am');
    expect(openStatus(hours, at(SUN, '01:30')).label).toBe('Closed · opens 8am');
  });

  it('wraps from Sunday night to Monday morning', () => {
    const s = openStatus(hours, at(SUN, '23:00'));
    expect(s.open).toBe(false);
    expect(s.label).toBe('Closed · opens tomorrow 7am');
  });

  it('handles a Sunday that runs past midnight into Monday', () => {
    const late: DayHours[] = hours.map((h) => (h.day === 'Sunday' ? { ...h, close: '02:00' } : h));
    const s = openStatus(late, at(MON, '01:00'));
    expect(s.open).toBe(true);
    if (s.open) expect(s.minutesLeft).toBe(60);
    expect(openStatus(late, at(MON, '02:00')).open).toBe(false);
  });

  it('copes with a closed day and a week with no hours', () => {
    const closedMonday: DayHours[] = hours.map((h) => (h.day === 'Monday' ? { ...h, open: null, close: null } : h));
    expect(openStatus(closedMonday, at(MON, '12:00')).label).toBe('Closed · opens tomorrow 7am');
    const never: DayHours[] = hours.map((h) => ({ ...h, open: null, close: null }));
    expect(openStatus(never, at(MON, '12:00'))).toEqual({ open: false, opensAt: null, label: 'Closed' });
  });
});

describe('pickupSlots', () => {
  const opts = { lead: 10, step: 10, lastOrder: 15 };

  it('starts after the lead time and stops before closing', () => {
    const slots = pickupSlots(hours, at(MON, '21:03'), opts);
    expect(slots[0].label).toBe('Today · 9.20pm');
    expect(slots[slots.length - 1].label).toBe('Today · 9.40pm');
  });

  it('labels slots after midnight as tomorrow on a late night', () => {
    const slots = pickupSlots(hours, at(FRI, '23:50'), opts);
    expect(slots[0].label).toBe('Today · midnight');
    expect(slots.map((s) => s.label)).toContain('Tomorrow · 12.30am');
    expect(slots[slots.length - 1].label).toBe('Tomorrow · 12.40am');
  });

  it('offers the next opening when closed or about to close', () => {
    expect(pickupSlots(hours, at(MON, '21:55'), opts)[0].label).toBe('Tomorrow · 7.10am');
    expect(pickupSlots(hours, at(SUN, '23:00'), opts)[0].label).toBe('Tomorrow · 7.10am');
    expect(pickupSlots(hours, at(MON, '03:00'), opts)[0].label).toBe('Today · 7.10am');
  });

  it('gives unique values in time order', () => {
    const slots = pickupSlots(hours, at(SAT, '09:00'), opts);
    const values = slots.map((s) => Number(s.value));
    expect(new Set(values).size).toBe(values.length);
    expect([...values].sort((a, b) => a - b)).toEqual(values);
  });
});
