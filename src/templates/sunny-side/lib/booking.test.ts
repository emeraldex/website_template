import { describe, expect, it } from 'vitest';
import { booking, weekHours } from '@/templates/sunny-side/data/hours';
import {
  bookingDays,
  bookingReference,
  bookingRequestText,
  bookingSchema,
  formatBookingDate,
  isHandoffLive,
  slotsFor,
  whatsappLink,
  type BookingInput,
} from '@/templates/sunny-side/lib/booking';
import { weekdayOf, type CafeNow } from '@/templates/sunny-side/lib/time';

const at = (date: string, time: string): CafeNow => {
  const [h, m] = time.split(':').map(Number);
  return { date, weekday: weekdayOf(date), minutes: h * 60 + m };
};

describe('slotsFor', () => {
  it('runs every half hour from opening to an hour before close', () => {
    const slots = slotsFor('2026-12-07', weekHours); // Monday 8–4
    expect(slots[0]).toBe('08:00');
    expect(slots[slots.length - 1]).toBe('15:00');
    expect(slots).toHaveLength(15);
  });

  it('has later slots at the weekend', () => {
    expect(slotsFor('2026-12-12', weekHours).at(-1)).toBe('16:00');
  });

  it('has no slots on the closed day', () => {
    expect(slotsFor('2026-12-08', weekHours)).toEqual([]);
  });

  it('drops slots in the past (plus the lead time) for today only', () => {
    const now = at('2026-12-07', '10:05');
    expect(slotsFor('2026-12-07', weekHours, now)[0]).toBe('11:00');
    expect(slotsFor('2026-12-09', weekHours, now)[0]).toBe('08:00');
  });
});

describe('bookingDays', () => {
  it('covers the next 14 days and skips Tuesdays', () => {
    const days = bookingDays(at('2026-12-07', '09:00'), weekHours);
    expect(days[0].date).toBe('2026-12-07');
    expect(days.every((d) => d.weekday !== 1)).toBe(true);
    expect(days).toHaveLength(booking.daysAhead - 2); // two Tuesdays in a fortnight
    expect(days.at(-1)?.date).toBe('2026-12-20');
  });

  it('leaves out today once the last slot has gone', () => {
    const days = bookingDays(at('2026-12-07', '14:45'), weekHours);
    expect(days[0].date).toBe('2026-12-09');
  });
});

describe('formatting and references', () => {
  it('formats a booking date', () => {
    expect(formatBookingDate('2026-12-12')).toBe('Saturday 12 Dec');
  });

  it('makes stable, readable references', () => {
    expect(bookingReference('a')).toBe(bookingReference('a'));
    expect(bookingReference('a')).toMatch(/^SUN-[A-Z]{2}\d{3}$/);
  });
});

const valid: BookingInput = {
  date: '2026-12-12',
  time: '09:30',
  party: 4,
  seating: 'patio',
  highChair: true,
  name: 'Sam Example',
  phone: '012-345 6789',
  notes: 'Birthday!',
};

describe('bookingSchema', () => {
  it('accepts a complete request', () => {
    expect(bookingSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects missing time, short names, bad phones and big parties', () => {
    expect(bookingSchema.safeParse({ ...valid, time: '' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, name: 'A' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, phone: 'call me' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, phone: '123' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, party: 13 }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, party: 0 }).success).toBe(false);
  });
});

describe('WhatsApp hand-off', () => {
  it('is off while no number is set, and sends nothing', () => {
    expect(isHandoffLive('')).toBe(false);
    expect(whatsappLink('hello', '')).toBeNull();
  });

  it('builds a wa.me link with the message encoded', () => {
    const link = whatsappLink('Hi there & thanks', '+60 12-345 6789');
    expect(link).toBe('https://wa.me/60123456789?text=Hi%20there%20%26%20thanks');
  });

  it('writes a message with every detail the cafe needs', () => {
    const text = bookingRequestText(valid, 'SUN-AB123');
    expect(text).toContain('Ref: SUN-AB123');
    expect(text).toContain('When: Saturday 12 Dec, 9.30am');
    expect(text).toContain('Party: 4 guests');
    expect(text).toContain('Seating: Patio');
    expect(text).toContain('High chair needed: yes');
    expect(text).toContain('Phone: 012-345 6789');
    expect(text).toContain('Notes: Birthday!');
  });

  it('leaves out the high chair line when not needed', () => {
    expect(bookingRequestText({ ...valid, highChair: false, party: 1 }, 'X')).not.toContain('High chair');
    expect(bookingRequestText({ ...valid, party: 1 }, 'X')).toContain('Party: 1 guest');
  });
});
