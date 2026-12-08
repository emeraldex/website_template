import { z } from 'zod';
import { booking as rules, type DayHours } from '@/templates/sunny-side/data/hours';
import { site } from '@/templates/sunny-side/data/site';
import { formatTime, fromMinutes, toMinutes } from '@/templates/sunny-side/lib/format';
import { addDays, hoursOn, weekdayOf, type CafeNow } from '@/templates/sunny-side/lib/time';
import { Shuffle, Sofa, Sun } from 'lucide-react';

/**
 * Table booking: the days and time slots a guest can pick, the form schema,
 * and the WhatsApp hand-off. Slots come from opening hours only; the cafe
 * confirms every request itself, so the site never claims a table is free.
 */

type Rules = typeof rules;

/** Slot start times ("HH:MM") on a given date. For today, only slots far enough ahead. */
export function slotsFor(iso: string, week: readonly DayHours[], now?: CafeNow, r: Rules = rules): string[] {
  const hours = hoursOn(weekdayOf(iso), week);
  if (!hours) return [];
  const first = toMinutes(hours.open);
  const last = toMinutes(hours.close) - r.lastSeatingBeforeClose;
  const earliest = now && now.date === iso ? now.minutes + r.leadMinutes : -Infinity;
  const slots: string[] = [];
  for (let m = first; m <= last; m += r.slotMinutes) {
    if (m >= earliest) slots.push(fromMinutes(m));
  }
  return slots;
}

export type BookingDay = { date: string; weekday: number; slots: string[] };

/**
 * The next `daysAhead` calendar days starting today (cafe time), minus closed
 * days, and minus today once its last slot has gone.
 */
export function bookingDays(now: CafeNow, week: readonly DayHours[], r: Rules = rules): BookingDay[] {
  const days: BookingDay[] = [];
  for (let offset = 0; offset < r.daysAhead; offset += 1) {
    const date = addDays(now.date, offset);
    const slots = slotsFor(date, week, now, r);
    if (slots.length > 0) days.push({ date, weekday: weekdayOf(date), slots });
  }
  return days;
}

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Saturday 5 Dec" */
export function formatBookingDate(iso: string) {
  const [, m, d] = iso.split('-').map(Number);
  return `${DAY_NAMES[weekdayOf(iso)]} ${d} ${MONTHS[m - 1]}`;
}

/** Parts for a date chip: "Sat", "5", "Dec". */
export function dateChipParts(iso: string) {
  const [, m, d] = iso.split('-').map(Number);
  return { weekday: DAY_NAMES[weekdayOf(iso)].slice(0, 3), day: String(d), month: MONTHS[m - 1] };
}

export const seatingOptions = [
  { id: 'indoor', label: 'Indoors', icon: Sofa, hint: 'Cosy booths by the window' },
  { id: 'patio', label: 'Patio', icon: Sun, hint: 'Bright and breezy, with ceiling fans' },
  { id: 'any', label: 'No preference', icon: Shuffle, hint: 'Wherever is free' },
] as const;

export type SeatingId = (typeof seatingOptions)[number]['id'];

/** Malaysian-style phone numbers, loosely: 8–15 digits once spaces, dashes and brackets are dropped. */
const phonePattern = /^\+?[\d\s()-]+$/;

export const bookingSchema = z.object({
  date: z.string().min(1, 'Pick a day for your visit.'),
  time: z.string().min(1, 'Pick a time.'),
  party: z
    .number()
    .int()
    .min(rules.minParty, `At least ${rules.minParty} guest.`)
    .max(rules.maxParty, `For more than ${rules.maxParty}, please call us.`),
  seating: z.enum(['indoor', 'patio', 'any']),
  highChair: z.boolean(),
  name: z.string().trim().min(2, 'Tell us your name so we know who to look for.').max(60, 'That name is a bit long.'),
  phone: z
    .string()
    .trim()
    .min(1, 'We need a phone number in case something changes.')
    .regex(phonePattern, 'Use digits only (spaces, brackets and + are fine).')
    .refine((v) => {
      const digits = v.replace(/\D/g, '').length;
      return digits >= 8 && digits <= 15;
    }, 'That number looks too short or too long.'),
  notes: z.string().trim().max(200, 'Keep notes under 200 characters.').optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

/** A reference a human can read down the phone, stable for the same request. */
export function bookingReference(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h = Math.abs(h);
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  return `SUN-${letters[h % 24]}${letters[(h >> 5) % 24]}${(h % 900) + 100}`;
}

export function seatingLabel(id: SeatingId) {
  return seatingOptions.find((o) => o.id === id)?.label ?? id;
}

/* ---------------------------------------------------------------------- */
/* WhatsApp hand-off                                                       */
/* ---------------------------------------------------------------------- */

export function whatsappDigits(number: string = site.contact.whatsapp) {
  return number.replace(/\D/g, '');
}

/** True once the cafe has a WhatsApp number configured. */
export function isHandoffLive(number: string = site.contact.whatsapp) {
  return whatsappDigits(number).length >= 8;
}

/** A wa.me link with `text` ready to send, or null while no number is configured. */
export function whatsappLink(text: string, number: string = site.contact.whatsapp) {
  if (!isHandoffLive(number)) return null;
  return `https://wa.me/${whatsappDigits(number)}?text=${encodeURIComponent(text)}`;
}

export function bookingRequestText(b: BookingInput, reference: string) {
  const guests = `${b.party} ${b.party === 1 ? 'guest' : 'guests'}`;
  const lines = [
    `Hi ${site.name}! I'd like to request a table.`,
    '',
    `Ref: ${reference}`,
    `Name: ${b.name}`,
    `When: ${formatBookingDate(b.date)}, ${formatTime(b.time)}`,
    `Party: ${guests}`,
    `Seating: ${seatingLabel(b.seating)}`,
  ];
  if (b.highChair) lines.push('High chair needed: yes');
  lines.push(`Phone: ${b.phone}`);
  if (b.notes) lines.push(`Notes: ${b.notes}`);
  lines.push('', 'Please let me know if that works. Thank you!');
  return lines.join('\n');
}
