import { describe, expect, it } from 'vitest';
import { cafeToday, formatTime, parseLocalDate, toISODate } from '@/templates/corner-house/lib/format';

describe('cafeToday', () => {
  it('rolls over at midnight in Kuala Lumpur, not at UTC midnight', () => {
    // 16:30 UTC on the 24th is 00:30 on the 25th in KL (UTC+8).
    expect(cafeToday(new Date('2026-11-24T16:30:00Z'))).toBe('2026-11-25');
  });

  it('stays on the same day until KL midnight', () => {
    // 15:59 UTC is 23:59 in KL.
    expect(cafeToday(new Date('2026-11-24T15:59:00Z'))).toBe('2026-11-24');
  });

  it('returns ISO YYYY-MM-DD', () => {
    expect(cafeToday(new Date('2026-01-05T04:00:00Z'))).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('formatTime', () => {
  it.each([
    ['14:00', '2pm'],
    ['09:30', '9.30am'],
    ['00:00', '12am'],
    ['12:00', '12pm'],
    ['21:45', '9.45pm'],
  ])('%s -> %s', (input, expected) => {
    expect(formatTime(input)).toBe(expected);
  });
});

describe('parseLocalDate / toISODate', () => {
  it('round-trips without drifting a day', () => {
    for (const iso of ['2026-01-01', '2026-02-28', '2026-12-31', '2028-02-29']) {
      expect(toISODate(parseLocalDate(iso))).toBe(iso);
    }
  });
});
