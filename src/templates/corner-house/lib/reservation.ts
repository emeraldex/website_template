import { z } from 'zod';
import { cafes, getCafe, type CafeId } from '@/templates/corner-house/data/cafes';
import { fitsOpeningHours, MAX_EVENT_HOURS, MIN_EVENT_HOURS, occasions } from '@/templates/corner-house/lib/availability';
import { toISODate } from '@/templates/corner-house/lib/format';

export const RESERVATION_STORAGE_KEY = 'cafe-site-reservation';

/** Above this, an event is planned by phone rather than through the form. */
export const MAX_PAX = 60;

const today = () => toISODate(new Date());

const cafeIds = cafes.map((cafe) => cafe.id) as [CafeId, ...CafeId[]];

/** An event booking request. Nothing is confirmed until the cafe replies. */
export const reservationSchema = z
  .object({
    name: z.string().trim().min(2, 'We would love a name to write on the card.'),
    phone: z
      .string()
      .trim()
      .min(7, 'A number we can reach you on, just in case.')
      .regex(/^[+\d][\d\s()-]{6,}$/, 'That does not look like a phone number.'),
    email: z.string().trim().email('We send the confirmation here.'),
    date: z
      .string()
      .min(1, 'Which day were you thinking?')
      .refine((value) => value >= today(), 'That date has already been and gone.'),
    /** Start of the first selected slot, e.g. "15:00". */
    time: z.string().min(1, 'Pick your time slots above.'),
    /** How many one-hour slots, from the start time. */
    hours: z.coerce
      .number()
      .int()
      .min(MIN_EVENT_HOURS, 'Pick your time slots above.')
      .max(MAX_EVENT_HOURS, `Events can run for up to ${MAX_EVENT_HOURS} hours.`),
    pax: z.coerce
      .number({ invalid_type_error: 'How many guests are coming?' })
      .int('Whole guests only, please.')
      .min(1, 'How many guests are coming?')
      .max(MAX_PAX, `For more than ${MAX_PAX} pax, please call us and we will plan it together.`),
    occasion: z.enum(occasions),
    cafe: z.enum(cafeIds, {
      required_error: 'Which cafe would you like?',
      invalid_type_error: 'Which cafe would you like?',
    }),
    notes: z.string().trim().max(400, 'Keep it under 400 characters and tell us the rest in person.').optional(),
  })
  .refine(
    (v) => {
      const cafe = getCafe(v.cafe);
      return !v.date || !v.time || !cafe || fitsOpeningHours(v.date, v.time, v.hours, cafe.hours);
    },
    {
      message: 'Those time slots are outside the cafe’s opening hours. Pick slots within them.',
      path: ['time'],
    },
  );

export type ReservationInput = z.infer<typeof reservationSchema>;

export type ReservationRecord = ReservationInput & { reference: string; placedAt: string };

export function saveReservation(record: ReservationRecord) {
  window.sessionStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(record));
}

export function readReservation(): ReservationRecord | null {
  try {
    const raw = window.sessionStorage.getItem(RESERVATION_STORAGE_KEY);
    if (!raw) return null;
    const record = JSON.parse(raw) as Partial<ReservationRecord>;
    // A request saved by an older version of the form cannot be shown.
    return record.cafe && record.pax && record.hours ? (record as ReservationRecord) : null;
  } catch {
    return null;
  }
}
