import { formatTime, parseLocalDate } from '@/templates/corner-house/lib/format';
import type { HoursEntry } from '@/templates/corner-house/lib/hours';

/**
 * Event booking helpers. Time slots come from each cafe's opening hours only:
 * the cafe confirms every event request itself, so the site never claims a date
 * is free. Every function takes the cafe's week of `HoursEntry`, Monday first.
 */

type Week = readonly HoursEntry[];

export const occasions = [
  'Birthday',
  'Bridal shower',
  'Baby shower',
  'Anniversary',
  'Engagement',
  'Corporate or team event',
  'Family gathering',
  'Something else',
] as const;

/** A booking covers 1 to 4 consecutive one-hour slots. */
export const MIN_EVENT_HOURS = 1;
export const MAX_EVENT_HOURS = 4;

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** That cafe's hours on a given ISO date, or null when it is closed. */
export function hoursForDate(isoDate: string, week: Week) {
  const dow = parseLocalDate(isoDate).getDay(); // 0 = Sunday
  const index = dow === 0 ? 6 : dow - 1; // weeks start on Monday
  const entry = week[index];
  return entry && entry.open && entry.close ? entry : null;
}

export function isClosed(isoDate: string, week: Week) {
  return hoursForDate(isoDate, week) === null;
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** "15:00" plus 3 hours is "18:00". */
export function addHours(time: string, hours: number) {
  return toTime(toMinutes(time) + hours * 60);
}

/** "3pm – 6pm (3 hours)" */
export function formatSlotRange(start: string, hours: number) {
  return `${formatTime(start)} – ${formatTime(addHours(start, hours))} (${hours} ${hours === 1 ? 'hour' : 'hours'})`;
}

export type TimeSlot = { start: string; end: string };

/** One-hour slots from opening to closing, e.g. 08:00–09:00 … 18:00–19:00. */
export function eventSlots(isoDate: string, week: Week): TimeSlot[] {
  const hours = hoursForDate(isoDate, week);
  if (!hours || !hours.open || !hours.close) return [];

  const slots: TimeSlot[] = [];
  for (let m = toMinutes(hours.open); m + 60 <= toMinutes(hours.close); m += 60) {
    slots.push({ start: toTime(m), end: toTime(m + 60) });
  }
  return slots;
}

/** True when `hours` from `start` fits inside that cafe's hours on that day. */
export function fitsOpeningHours(isoDate: string, start: string, hours: number, week: Week) {
  const slots = eventSlots(isoDate, week);
  const first = slots.findIndex((slot) => slot.start === start);
  return first !== -1 && first + hours <= slots.length;
}

export type SharedSlot<Id extends string> = TimeSlot & { openAt: Id[] };

/**
 * The day's slots across several cafes: one-hour steps from the earliest
 * opening to the latest closing, each listing which cafes are open for the
 * whole hour. Lets the booking form show times before a cafe is chosen.
 */
export function sharedSlots<Id extends string>(
  isoDate: string,
  venues: readonly { id: Id; hours: Week }[],
): SharedSlot<Id>[] {
  const open = venues
    .map((venue) => ({ id: venue.id, slots: eventSlots(isoDate, venue.hours) }))
    .filter((venue) => venue.slots.length > 0);
  if (open.length === 0) return [];

  const from = Math.min(...open.map((v) => toMinutes(v.slots[0].start)));
  const to = Math.max(...open.map((v) => toMinutes(v.slots[v.slots.length - 1].end)));
  const slots: SharedSlot<Id>[] = [];
  for (let m = from; m + 60 <= to; m += 60) {
    const start = toTime(m);
    slots.push({
      start,
      end: toTime(m + 60),
      openAt: open.filter((v) => v.slots.some((s) => s.start === start)).map((v) => v.id),
    });
  }
  return slots;
}

/** A run of consecutive slots: where it starts and how many hours it covers. */
export type SlotRange = { from: number; hours: number } | null;

/**
 * What tapping slot `index` does to the current selection:
 * - nothing selected, or a slot that is not next to the selection → start
 *   afresh with that one slot;
 * - the slot just before or after the selection → extend it, up to
 *   MAX_EVENT_HOURS (beyond that, start afresh);
 * - a slot inside the selection → shorten it to end there (tapping the first
 *   slot drops that slot instead);
 * - the only selected slot → clear.
 */
export function toggleSlot(range: SlotRange, index: number): SlotRange {
  if (!range) return { from: index, hours: 1 };
  const last = range.from + range.hours - 1;

  if (range.hours === 1 && index === range.from) return null;
  if (index === last + 1) {
    return range.hours < MAX_EVENT_HOURS ? { from: range.from, hours: range.hours + 1 } : { from: index, hours: 1 };
  }
  if (index === range.from - 1) {
    return range.hours < MAX_EVENT_HOURS ? { from: index, hours: range.hours + 1 } : { from: index, hours: 1 };
  }
  if (index >= range.from && index <= last) {
    if (index === range.from) return { from: range.from + 1, hours: range.hours - 1 };
    return { from: range.from, hours: index - range.from + 1 };
  }
  return { from: index, hours: 1 };
}

/** A booking reference a human can read down the phone. */
export function bookingReference(seed: string) {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const h = hash(seed);
  return `TT-${letters[h % 24]}${letters[(h >> 5) % 24]}${String(h % 9000 + 1000)}`;
}
