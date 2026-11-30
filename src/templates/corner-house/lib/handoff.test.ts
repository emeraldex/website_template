import { describe, expect, it } from 'vitest';
import {
  isHandoffLive,
  reservationRequestText,
  whatsappDigits,
  whatsappLink,
} from '@/templates/corner-house/lib/handoff';
import type { ReservationRecord } from '@/templates/corner-house/lib/reservation';

const booking: ReservationRecord = {
  name: 'Aisha Rahman',
  phone: '+60 12-345 6789',
  email: 'aisha@example.com',
  date: '2026-12-04',
  time: '15:30',
  hours: 3,
  pax: 12,
  occasion: 'Birthday',
  cafe: 'kitchen',
  notes: 'Window table if possible',
  reference: 'TT-CL6210',
  placedAt: '2026-11-24T09:00:00.000Z',
};


describe('whatsapp configuration', () => {
  it('is off while no number is set — the shipped default', () => {
    expect(isHandoffLive('')).toBe(false);
    expect(whatsappLink('hello', '')).toBeNull();
  });

  it('normalises a number typed with spaces, dashes and a plus', () => {
    expect(whatsappDigits('+60 12-345 6789')).toBe('60123456789');
    expect(isHandoffLive('+60 12-345 6789')).toBe(true);
  });

  it('builds a wa.me link with the message safely encoded', () => {
    const link = whatsappLink('Table for 2 & cake?', '+60 12-345 6789');
    expect(link).toBe('https://wa.me/60123456789?text=Table%20for%202%20%26%20cake%3F');
  });

  it('rejects something too short to be a phone number', () => {
    expect(isHandoffLive('123')).toBe(false);
  });
});

describe('reservationRequestText', () => {
  const text = reservationRequestText(booking);

  it('asks for an event at the chosen cafe', () => {
    expect(text).toContain("I'd like to book an event at Corner House Kitchen.");
    expect(text).toContain("Cafe: Corner House Kitchen");
  });

  it('carries everything the cafe needs to confirm', () => {
    for (const fact of ['TT-CL6210', 'Aisha Rahman', '4 December 2026', 'Time: 3.30pm – 6.30pm (3 hours)', 'Number of pax: 12', 'Occasion: Birthday', '+60 12-345 6789']) {
      expect(text).toContain(fact);
    }
  });

  it('includes notes when given and leaves them out when empty', () => {
    expect(text).toContain('Notes: Window table if possible');
    expect(reservationRequestText({ ...booking, notes: '' })).not.toContain('Notes:');
  });

  it('never includes the guest email — it goes to a shared phone', () => {
    expect(text).not.toContain('aisha@example.com');
  });
});

