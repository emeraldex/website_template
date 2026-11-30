import { site } from '@/templates/sunny-side/data/site';
import type { DayHours } from '@/templates/sunny-side/data/hours';
import { formatTime, toMinutes } from '@/templates/sunny-side/lib/format';

/**
 * The cafe's clock. Every "open now" message and every booking slot is worked
 * out in `site.timeZone`, whatever time zone the visitor's browser (or the
 * server) is in. All functions are pure: pass in a Date and the week of hours.
 */

/** A moment as the cafe sees it. `weekday` is 0 = Monday … 6 = Sunday, matching `weekHours`. */
export type CafeNow = { date: string; weekday: number; minutes: number };

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function cafeNow(now: Date = new Date(), timeZone: string = site.timeZone): CafeNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';
  const hour = Number(get('hour')) % 24;
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    weekday: WEEKDAYS.indexOf(get('weekday')),
    minutes: hour * 60 + Number(get('minute')),
  };
}

/** ISO date `days` after `iso` (calendar arithmetic, no time zone involved). */
export function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + days));
  return next.toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday for an ISO date. */
export function weekdayOf(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = Sunday
  return (dow + 6) % 7;
}

/** That day's hours, or null when closed. */
export function hoursOn(weekday: number, week: readonly DayHours[]) {
  const entry = week[weekday];
  return entry && entry.open && entry.close ? { open: entry.open, close: entry.close } : null;
}

export type OpenStatus =
  | { open: true; closesAt: string; minutesLeft: number }
  | { open: false; opensAt: string; daysUntil: number; dayName: string }
  | { open: false; opensAt: null; daysUntil: null; dayName: null };

export function openStatus(now: CafeNow, week: readonly DayHours[]): OpenStatus {
  const today = hoursOn(now.weekday, week);
  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (now.minutes >= open && now.minutes < close) {
      return { open: true, closesAt: today.close, minutesLeft: close - now.minutes };
    }
    if (now.minutes < open) {
      return { open: false, opensAt: today.open, daysUntil: 0, dayName: week[now.weekday].day };
    }
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const weekday = (now.weekday + offset) % 7;
    const hours = hoursOn(weekday, week);
    if (hours) return { open: false, opensAt: hours.open, daysUntil: offset, dayName: week[weekday].day };
  }
  return { open: false, opensAt: null, daysUntil: null, dayName: null };
}

/** Under this many minutes to closing, the status counts down instead of naming the time. */
export const CLOSING_SOON_MINUTES = 60;

/** Headline and detail for the status, e.g. "Open now" / "Closes in 45 min". */
export function describeStatus(status: OpenStatus): { headline: string; detail: string; closingSoon: boolean } {
  if (status.open) {
    const closingSoon = status.minutesLeft <= CLOSING_SOON_MINUTES;
    return {
      headline: closingSoon ? 'Closing soon' : 'Open now',
      detail: closingSoon
        ? `Closes in ${status.minutesLeft} min`
        : `Until ${formatTime(status.closesAt)} today`,
      closingSoon,
    };
  }
  if (status.opensAt === null) return { headline: 'Closed', detail: 'Check back soon', closingSoon: false };
  const when =
    status.daysUntil === 0
      ? `Opens at ${formatTime(status.opensAt)}`
      : status.daysUntil === 1
        ? `Opens tomorrow at ${formatTime(status.opensAt)}`
        : `Opens ${status.dayName} at ${formatTime(status.opensAt)}`;
  return { headline: 'Closed right now', detail: when, closingSoon: false };
}

export type HoursRow = { days: string; hours: string; weekdays: number[] };

/** The week collapsed into runs of identical hours: "Wed–Fri 8am – 4pm". */
export function summariseWeek(week: readonly DayHours[]): HoursRow[] {
  const rows: { from: number; to: number; hours: string }[] = [];
  week.forEach((entry, index) => {
    const label = entry.open && entry.close ? `${formatTime(entry.open)} – ${formatTime(entry.close)}` : 'Closed';
    const last = rows[rows.length - 1];
    if (last && last.hours === label) last.to = index;
    else rows.push({ from: index, to: index, hours: label });
  });
  return rows.map((row) => ({
    days: row.from === row.to ? WEEKDAYS[row.from] : `${WEEKDAYS[row.from]}–${WEEKDAYS[row.to]}`,
    hours: row.hours,
    weekdays: Array.from({ length: row.to - row.from + 1 }, (_, i) => row.from + i),
  }));
}

/** The day of the week the cafe is closed, by name (for copy like "closed Tuesdays"). */
export function closedDays(week: readonly DayHours[]) {
  return week.filter((entry) => !entry.open || !entry.close).map((entry) => entry.day);
}
