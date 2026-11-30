import { formatTime } from '@/templates/corner-house/lib/format';

/** One day of opening hours. `open`/`close` are "HH:MM"; both null means closed. */
export type HoursEntry = { day: string; open: string | null; close: string | null; note?: string };

export type HoursGroup = { days: string; hours: string };

const short = (day: string) => day.slice(0, 3);

/**
 * Collapses the week into runs of days with identical hours, e.g.
 * "Tue–Sun  8am – 7pm". Always derived from a cafe's own `hours`, so the
 * summary can never drift from the footer, the contact page or the booking form.
 */
export function summariseHours(hours: readonly HoursEntry[]): HoursGroup[] {
  const groups: { from: string; to: string; hours: string }[] = [];

  for (const entry of hours) {
    const label =
      entry.open && entry.close ? `${formatTime(entry.open)} – ${formatTime(entry.close)}` : 'Closed';
    const last = groups[groups.length - 1];
    if (last && last.hours === label) {
      last.to = short(entry.day);
    } else {
      groups.push({ from: short(entry.day), to: short(entry.day), hours: label });
    }
  }

  return groups.map((g) => ({ days: g.from === g.to ? g.from : `${g.from}–${g.to}`, hours: g.hours }));
}

/** The week on one line, open days first: "Tue–Sun 8am – 7pm · Mon closed". */
export function describeHours(hours: readonly HoursEntry[]) {
  const groups = summariseHours(hours);
  const open = groups.filter((g) => g.hours !== 'Closed').map((g) => `${g.days} ${g.hours}`);
  const closed = groups.filter((g) => g.hours === 'Closed').map((g) => `${g.days} closed`);
  return [...open, ...closed].join(' · ');
}
