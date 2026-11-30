import { describe, expect, it } from 'vitest';
import { weekHours } from '@/templates/sunny-side/data/hours';
import {
  addDays,
  cafeNow,
  closedDays,
  describeStatus,
  openStatus,
  summariseWeek,
  weekdayOf,
  type CafeNow,
} from '@/templates/sunny-side/lib/time';

// 2026-12-07 is a Monday.
const at = (date: string, time: string): CafeNow => {
  const [h, m] = time.split(':').map(Number);
  return { date, weekday: weekdayOf(date), minutes: h * 60 + m };
};

describe('cafeNow', () => {
  it('reads the wall clock in the cafe time zone, not UTC', () => {
    // 22:30 UTC on Sunday 6 Dec is 06:30 Monday 7 Dec in Kuala Lumpur (MYT, UTC+8, no DST).
    const now = cafeNow(new Date('2026-12-06T22:30:00Z'), 'Asia/Kuala_Lumpur');
    expect(now).toEqual({ date: '2026-12-07', weekday: 0, minutes: 6 * 60 + 30 });
  });

  it('defaults to the cafe time zone (UTC+8 all year round)', () => {
    // 00:30 UTC on Monday 7 Dec is 08:30 the same morning in Kuala Lumpur.
    expect(cafeNow(new Date('2026-12-07T00:30:00Z'))).toEqual({ date: '2026-12-07', weekday: 0, minutes: 8 * 60 + 30 });
    // No daylight saving: mid-year is the same offset.
    expect(cafeNow(new Date('2027-06-07T00:30:00Z')).minutes).toBe(8 * 60 + 30);
  });

  it('handles midnight without reporting hour 24', () => {
    // 16:00 UTC on 6 Dec is midnight on 7 Dec in Kuala Lumpur.
    const now = cafeNow(new Date('2026-12-06T16:00:00Z'), 'Asia/Kuala_Lumpur');
    expect(now.minutes).toBe(0);
    expect(now.date).toBe('2026-12-07');
  });
});

describe('date helpers', () => {
  it('adds days across months and years', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(addDays('2027-02-28', 1)).toBe('2027-03-01');
  });

  it('numbers weekdays from Monday', () => {
    expect(weekdayOf('2026-12-07')).toBe(0);
    expect(weekdayOf('2026-12-13')).toBe(6);
  });
});

describe('openStatus', () => {
  it('is open mid-morning on a Monday and counts the minutes to close', () => {
    const status = openStatus(at('2026-12-07', '10:00'), weekHours);
    expect(status).toEqual({ open: true, closesAt: '16:00', minutesLeft: 360 });
    expect(describeStatus(status)).toMatchObject({ headline: 'Open now', detail: 'Until 4pm today' });
  });

  it('counts down in the last hour', () => {
    const status = openStatus(at('2026-12-07', '15:15'), weekHours);
    expect(describeStatus(status)).toMatchObject({ headline: 'Closing soon', detail: 'Closes in 45 min', closingSoon: true });
  });

  it('says "opens at" before opening time', () => {
    expect(describeStatus(openStatus(at('2026-12-07', '07:10'), weekHours)).detail).toBe('Opens at 8am');
  });

  it('is closed exactly at closing time', () => {
    expect(openStatus(at('2026-12-07', '16:00'), weekHours).open).toBe(false);
  });

  it('skips the closed Tuesday after Monday closes', () => {
    const status = openStatus(at('2026-12-07', '17:00'), weekHours);
    expect(status).toMatchObject({ open: false, daysUntil: 2, dayName: 'Wednesday', opensAt: '08:00' });
    expect(describeStatus(status).detail).toBe('Opens Wednesday at 8am');
  });

  it('says "tomorrow" on the closed Tuesday', () => {
    expect(describeStatus(openStatus(at('2026-12-08', '11:00'), weekHours)).detail).toBe('Opens tomorrow at 8am');
  });

  it('uses the longer weekend hours', () => {
    expect(openStatus(at('2026-12-12', '16:30'), weekHours)).toMatchObject({ open: true, minutesLeft: 30 });
  });

  it('copes with a week with no open days', () => {
    const closed = weekHours.map((d) => ({ ...d, open: null, close: null }));
    expect(describeStatus(openStatus(at('2026-12-07', '10:00'), closed)).headline).toBe('Closed');
  });
});

describe('summariseWeek', () => {
  it('collapses the demo week into runs', () => {
    expect(summariseWeek(weekHours).map((r) => `${r.days} ${r.hours}`)).toEqual([
      'Mon 8am – 4pm',
      'Tue Closed',
      'Wed–Fri 8am – 4pm',
      'Sat–Sun 8am – 5pm',
    ]);
  });

  it('names the closed day', () => {
    expect(closedDays(weekHours)).toEqual(['Tuesday']);
  });
});
