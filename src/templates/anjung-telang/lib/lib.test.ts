import { describe, expect, it } from 'vitest';
import { week } from '@/templates/anjung-telang/data/hours';
import { calendarFile, checkGathering, checkTable, openDays, reference, slotsFor, tableMessage, whatsappLink, type TableRequest } from '@/templates/anjung-telang/lib/booking';
import { contrast, DAY_END, DAY_START, mix, skyAt, skyVars } from '@/templates/anjung-telang/lib/sky';
import { cafeNow, clock, describeStatus, statusAt, weekdayOf, weekRows } from '@/templates/anjung-telang/lib/time';

// 2027-01-04 is a Monday; 2027-01-08 is a Friday.
const at = (date: string, minutes: number) => ({ date, weekday: weekdayOf(date), minutes });

describe('time', () => {
  it('reads the clock in Kuala Lumpur', () => {
    expect(cafeNow(new Date('2027-01-04T16:30:00Z'))).toEqual({ date: '2027-01-05', weekday: 1, minutes: 30 });
  });

  it('says times the way each language does', () => {
    expect(clock(8 * 60, 'en')).toBe('8am');
    expect(clock(12 * 60 + 45, 'en')).toBe('12.45pm');
    expect(clock(8 * 60, 'ms')).toBe('8 pagi');
    expect(clock(12 * 60 + 45, 'ms')).toBe('12.45 tengah hari');
    expect(clock(22 * 60, 'ms')).toBe('10 malam');
  });

  it('closes on Monday and over Friday prayers', () => {
    expect(statusAt(at('2027-01-04', 600), week)).toEqual({ open: false, opensAt: 480, daysUntil: 1, weekday: 1 });
    expect(statusAt(at('2027-01-08', 13 * 60), week)).toEqual({ open: false, opensAt: 870, daysUntil: 0, weekday: 4 });
    expect(describeStatus(statusAt(at('2027-01-08', 13 * 60), week), 'en', week)).toBe('Closed, opens at 2.30pm');
    expect(describeStatus(statusAt(at('2027-01-05', 600), week), 'ms', week)).toBe('Buka sekarang, hingga 10 malam');
  });

  it('joins days that share hours', () => {
    expect(weekRows(week, 'en').map((row) => row.days)).toEqual(['Monday', 'Tuesday – Thursday', 'Friday', 'Saturday – Sunday']);
  });
});

describe('sky', () => {
  it('blends colours', () => {
    expect(mix('#000000', '#FFFFFF', 0.5)).toBe('#808080');
  });

  it('keeps the words readable down the whole sky, at every five minutes of the day', () => {
    for (let m = DAY_START; m <= DAY_END; m += 5) {
      const sky = skyAt(m);
      for (const depth of [0.1, 0.3, 0.7]) expect(contrast(sky.ink, mix(sky.sky1, sky.sky2, depth))).toBeGreaterThan(4.5);
    }
  });

  it('lights the lamps at night and not at noon', () => {
    expect(skyAt(13 * 60).glow).toBe(0);
    expect(skyAt(21 * 60).glow).toBeGreaterThan(0.9);
    expect(skyVars(13 * 60)['--s-glow']).toBe('0.000');
  });
});

describe('booking', () => {
  const good: TableRequest = { name: 'Aisyah', phone: '012-000 0000', notes: '', consent: true, date: '2027-01-09', time: '16:30', party: 4, table: 'S2' };

  it('offers no slots on closed days or over Friday prayers', () => {
    expect(slotsFor('2027-01-04', null)).toEqual([]);
    const friday = slotsFor('2027-01-08', null);
    expect(friday).toContain('11:30');
    expect(friday).not.toContain('12:00');
    expect(friday).not.toContain('13:00');
    expect(friday).toContain('14:30');
    expect(friday[friday.length - 1]).toBe('21:00');
  });

  it('leaves out times that are too soon today, and days that are over', () => {
    expect(slotsFor('2027-01-05', at('2027-01-05', 15 * 60))[0]).toBe('16:00');
    expect(openDays(at('2027-01-05', 21 * 60 + 30))[0]).toBe('2027-01-06');
    expect(openDays(at('2027-01-05', 60))).not.toContain('2027-01-11');
  });

  it('accepts a complete request and names each problem in an incomplete one', () => {
    expect(checkTable(good)).toEqual({});
    expect(Object.keys(checkTable({ ...good, name: '', phone: '12', consent: false, table: 'S2', party: 6 })).sort()).toEqual(['consent', 'name', 'phone', 'table']);
    expect(checkGathering({ ...good, kind: 'laman', date: '2027-02-06', guests: 30 })).toEqual({});
    expect(Object.keys(checkGathering({ ...good, kind: '', date: '', guests: Number.NaN })).sort()).toEqual(['date', 'guests', 'kind']);
  });

  it('writes the request in the language the guest is reading', () => {
    const ref = reference('x');
    expect(ref).toMatch(/^AT-[A-Z]{2}\d{3}$/);
    expect(reference('x')).toBe(ref);
    expect(tableMessage(good, ref, 'en')).toContain('When: Saturday, 9 January, 4.30pm');
    expect(tableMessage(good, ref, 'ms')).toContain('Bila: Sabtu, 9 Januari, 4.30 petang');
    expect(tableMessage(good, ref, 'en')).toContain('Table: Selasar, S2');
  });

  it('sends nothing until a WhatsApp number is set', () => {
    expect(whatsappLink('hi')).toBeNull();
    expect(whatsappLink('hi there', '60 12-345 6789')).toBe('https://wa.me/60123456789?text=hi%20there');
  });

  it('makes a calendar file in the right time zone, marked as not confirmed', () => {
    const file = calendarFile(good, 'AT-AB123', 'en');
    expect(file).toContain('DTSTART:20270109T083000Z');
    expect(file).toContain('DTEND:20270109T100000Z');
    expect(file).toContain('STATUS:TENTATIVE');
  });
});
