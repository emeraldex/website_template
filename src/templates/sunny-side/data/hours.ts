/**
 * Opening hours, Monday first, in the cafe's own time zone (`site.timeZone`).
 * `open`/`close` are 24-hour "HH:MM"; both null means closed all day.
 *
 * TEMPLATE: demo hours. The "open now" tile, the hours table and the booking
 * time slots all read from this one list, so they can never disagree.
 */
export type DayHours = { day: string; open: string | null; close: string | null };

export const weekHours: readonly DayHours[] = [
  { day: 'Monday', open: '08:00', close: '16:00' },
  { day: 'Tuesday', open: null, close: null },
  { day: 'Wednesday', open: '08:00', close: '16:00' },
  { day: 'Thursday', open: '08:00', close: '16:00' },
  { day: 'Friday', open: '08:00', close: '16:00' },
  { day: 'Saturday', open: '08:00', close: '17:00' },
  { day: 'Sunday', open: '08:00', close: '17:00' },
];

/** Booking rules. TEMPLATE: tune to how the floor actually runs. */
export const booking = {
  /** Party sizes the stepper allows. Bigger groups are asked to call. */
  minParty: 1,
  maxParty: 12,
  /** How many calendar days ahead guests can pick (closed days are skipped). */
  daysAhead: 14,
  /** Minutes between time slots. */
  slotMinutes: 30,
  /** No new tables in the last hour before closing. */
  lastSeatingBeforeClose: 60,
  /** For today, the earliest slot is at least this many minutes from now. */
  leadMinutes: 30,
} as const;
