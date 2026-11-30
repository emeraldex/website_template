import { describe, expect, it } from 'vitest';
import { describeHours, summariseHours } from '@/templates/corner-house/lib/hours';
import { getCafe } from '@/templates/corner-house/data/cafes';

describe('summariseHours', () => {
  it("collapses each cafe's week into runs of identical hours", () => {
    expect(summariseHours(getCafe('bakery')!.hours)).toEqual([
      { days: 'Mon', hours: 'Closed' },
      { days: 'Tue–Sun', hours: '8am – 7pm' },
    ]);
    expect(summariseHours(getCafe('kitchen')!.hours)).toEqual([
      { days: 'Mon', hours: 'Closed' },
      { days: 'Tue–Sun', hours: '11am – 7pm' },
    ]);
  });

  it('describes a week on one line', () => {
    expect(describeHours(getCafe('bakery')!.hours)).toBe('Tue–Sun 8am – 7pm · Mon closed');
  });

  it('merges a whole week of identical hours into one line', () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const week = days.map((day) => ({ day, open: '08:00', close: '18:00' }));
    expect(summariseHours(week)).toEqual([{ days: 'Mon–Sun', hours: '8am – 6pm' }]);
  });

  it('never merges non-adjacent days that happen to match', () => {
    const week = [
      { day: 'Monday', open: '09:00', close: '17:00' },
      { day: 'Tuesday', open: null, close: null },
      { day: 'Wednesday', open: '09:00', close: '17:00' },
    ];
    expect(summariseHours(week).map((g) => g.days)).toEqual(['Mon', 'Tue', 'Wed']);
  });
});
