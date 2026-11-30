import type { DayHours } from '@/templates/ember/data/hours';

/**
 * Opening-hours maths, done in "minutes since Monday 00:00" in the roastery's
 * own timezone. Working on a week-long number line makes the late-night case
 * simple: Friday 07:00–01:00 is just one interval that ends after midnight,
 * and Sunday night wraps round to Monday morning.
 */

export const MINUTES_PER_DAY = 1440;
export const MINUTES_PER_WEEK = MINUTES_PER_DAY * 7;

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

/** "07:30" → 450. */
export function toMinutes(time: string) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/** 450 → "7.30am", 0 → "midnight", 720 → "noon". */
export function formatClock(minutes: number) {
  const m = ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  if (m === 0) return 'midnight';
  if (m === 720) return 'noon';
  const h = Math.floor(m / 60);
  const min = m % 60;
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return min === 0 ? `${hour}${suffix}` : `${hour}.${String(min).padStart(2, '0')}${suffix}`;
}

/** "07:00"–"01:00" → "7am – 1am". */
export function formatRange(entry: DayHours) {
  if (!entry.open || !entry.close) return 'Closed';
  return `${formatClock(toMinutes(entry.open))} – ${formatClock(toMinutes(entry.close))}`;
}

/** Where "now" sits in the roastery's week. `day` is 0 for Monday. */
export type ZonedNow = { day: number; minutes: number; weekMinute: number };

export function zonedNow(now: Date, timeZone: string): ZonedNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = WEEKDAYS.indexOf(get('weekday') as (typeof WEEKDAYS)[number]);
  // Some engines report midnight as "24" even with h23.
  const hour = Number(get('hour')) % 24;
  const minutes = hour * 60 + Number(get('minute'));
  return { day, minutes, weekMinute: day * MINUTES_PER_DAY + minutes };
}

export type Interval = { start: number; end: number; day: number };

/** Each open day as [start, end) minutes of the week; `end` may run past Sunday. */
export function weeklyIntervals(hours: readonly DayHours[]): Interval[] {
  const out: Interval[] = [];
  hours.forEach((entry, day) => {
    if (!entry.open || !entry.close) return;
    const open = toMinutes(entry.open);
    let close = toMinutes(entry.close);
    if (close <= open) close += MINUTES_PER_DAY; // runs past midnight
    out.push({ start: day * MINUTES_PER_DAY + open, end: day * MINUTES_PER_DAY + close, day });
  });
  return out;
}

/** The interval containing `weekMinute`, if any (checking last week's Sunday spill-over too). */
export function currentInterval(hours: readonly DayHours[], weekMinute: number): Interval | null {
  for (const iv of weeklyIntervals(hours)) {
    for (const t of [weekMinute, weekMinute + MINUTES_PER_WEEK]) {
      if (t >= iv.start && t < iv.end) {
        // Re-base onto this week's number line so `end - weekMinute` is the time left.
        const shift = t - weekMinute;
        return { start: iv.start - shift, end: iv.end - shift, day: iv.day };
      }
    }
  }
  return null;
}

/** The next opening strictly after `weekMinute`, re-based so `start > weekMinute`. */
export function nextInterval(hours: readonly DayHours[], weekMinute: number): Interval | null {
  let best: Interval | null = null;
  for (const iv of weeklyIntervals(hours)) {
    let shift = 0;
    while (iv.start + shift <= weekMinute) shift += MINUTES_PER_WEEK;
    const candidate = { start: iv.start + shift, end: iv.end + shift, day: iv.day };
    if (!best || candidate.start < best.start) best = candidate;
  }
  return best;
}

export type OpenStatus =
  | { open: true; closesAt: number; minutesLeft: number; closingSoon: boolean; label: string }
  | { open: false; opensAt: number | null; label: string };

/** Within this many minutes of closing, the status says "closing soon". */
export const CLOSING_SOON_MINUTES = 45;

/** Today / tomorrow / weekday name, for a week-minute relative to now. */
export function relativeDay(target: number, now: number) {
  const nowDay = Math.floor(now / MINUTES_PER_DAY);
  const targetDay = Math.floor(target / MINUTES_PER_DAY);
  const diff = targetDay - nowDay;
  if (diff === 0) return 'today';
  if (diff === 1) return 'tomorrow';
  return WEEKDAYS[((targetDay % 7) + 7) % 7];
}

export function openStatus(hours: readonly DayHours[], now: ZonedNow): OpenStatus {
  const iv = currentInterval(hours, now.weekMinute);
  if (iv) {
    const minutesLeft = iv.end - now.weekMinute;
    const closingSoon = minutesLeft <= CLOSING_SOON_MINUTES;
    return {
      open: true,
      closesAt: iv.end,
      minutesLeft,
      closingSoon,
      label: closingSoon
        ? `Closing soon · ${formatClock(iv.end)}`
        : `Open now · until ${formatClock(iv.end)}`,
    };
  }
  const next = nextInterval(hours, now.weekMinute);
  if (!next) return { open: false, opensAt: null, label: 'Closed' };
  const when = relativeDay(next.start, now.weekMinute);
  return {
    open: false,
    opensAt: next.start,
    label: `Closed · opens ${when === 'today' ? '' : `${when} `}${formatClock(next.start)}`,
  };
}

export type PickupSlot = { value: string; label: string };

/**
 * Pickup times for an order placed now: every `step` minutes from `lead`
 * minutes out until `lastOrder` minutes before closing. If the bar is closed,
 * or about to close, the slots are for the next opening instead.
 */
export function pickupSlots(
  hours: readonly DayHours[],
  now: ZonedNow,
  { lead, step, lastOrder }: { lead: number; step: number; lastOrder: number },
): PickupSlot[] {
  const build = (iv: Interval, earliest: number) => {
    const first = Math.ceil(Math.max(earliest, iv.start) / step) * step;
    const last = iv.end - lastOrder;
    const slots: PickupSlot[] = [];
    for (let t = first; t <= last; t += step) {
      // Midnight reads as the end of the evening ("Today · midnight"), not the next day.
      const day = relativeDay(t % MINUTES_PER_DAY === 0 ? t - 1 : t, now.weekMinute);
      const dayLabel = day.length === 3 ? day : day[0].toUpperCase() + day.slice(1);
      slots.push({ value: String(t), label: `${dayLabel} · ${formatClock(t)}` });
    }
    return slots;
  };

  const current = currentInterval(hours, now.weekMinute);
  if (current) {
    const slots = build(current, now.weekMinute + lead);
    if (slots.length > 0) return slots;
  }
  const after = current ? current.end : now.weekMinute;
  const next = nextInterval(hours, after);
  return next ? build(next, next.start + lead) : [];
}
