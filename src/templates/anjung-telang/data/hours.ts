import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/** One stretch of opening time, "HH:MM" to "HH:MM" on the cafe's clock. */
export type Block = readonly [open: string, close: string];

export type Day = { day: Bi; short: Bi; blocks: readonly Block[] };

const allDay: readonly Block[] = [['08:00', '22:00']];

/**
 * TEMPLATE: demo hours, Monday first. A day can have more than one block: the
 * house shuts over Friday prayers and opens again after. The status line, the
 * hours table, the booking slots and the search-engine data all read this list.
 */
export const week: readonly Day[] = [
  { day: { en: 'Monday', ms: 'Isnin' }, short: { en: 'Mon', ms: 'Isn' }, blocks: [] },
  { day: { en: 'Tuesday', ms: 'Selasa' }, short: { en: 'Tue', ms: 'Sel' }, blocks: allDay },
  { day: { en: 'Wednesday', ms: 'Rabu' }, short: { en: 'Wed', ms: 'Rab' }, blocks: allDay },
  { day: { en: 'Thursday', ms: 'Khamis' }, short: { en: 'Thu', ms: 'Kha' }, blocks: allDay },
  { day: { en: 'Friday', ms: 'Jumaat' }, short: { en: 'Fri', ms: 'Jum' }, blocks: [['08:00', '12:45'], ['14:30', '22:00']] },
  { day: { en: 'Saturday', ms: 'Sabtu' }, short: { en: 'Sat', ms: 'Sab' }, blocks: allDay },
  { day: { en: 'Sunday', ms: 'Ahad' }, short: { en: 'Sun', ms: 'Ahd' }, blocks: allDay },
];

export const hoursNote: Bi = {
  en: 'On Fridays we close from 12.45pm to 2.30pm for Friday prayers.',
  ms: 'Hari Jumaat kami tutup dari 12.45 tengah hari hingga 2.30 petang untuk solat Jumaat.',
};

/** Booking rules. TEMPLATE: tune to how the floor actually runs. */
export const bookingRules = { minParty: 1, maxParty: 14, daysAhead: 21, slotMinutes: 30, lastSeating: 60, leadMinutes: 60 } as const;
