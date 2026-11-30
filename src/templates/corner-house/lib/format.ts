import { site } from '@/templates/corner-house/data/site';

const currencyFormatter = new Intl.NumberFormat(site.locale, {
  style: 'currency',
  currency: site.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatPrice(amount: number) {
  return currencyFormatter.format(amount);
}

/** "Sat, 8 Aug 2026" — parsed as a local date, never shifted by timezone. */
export function formatDate(isoDate: string, opts?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(site.locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...opts,
  }).format(parseLocalDate(isoDate));
}

export function formatLongDate(isoDate: string) {
  return formatDate(isoDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

/** "2:00pm" from "14:00". */
export function formatTime(time24: string) {
  const [h, m] = time24.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour}${suffix}` : `${hour}.${String(m).padStart(2, '0')}${suffix}`;
}

/** Builds a Date at local midnight — avoids the UTC drift of `new Date('2026-08-08')`. */
export function parseLocalDate(isoDate: string) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toISODate(date: Date) {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

/**
 * Today's date in the cafe's own timezone, as YYYY-MM-DD. Use this — not
 * `toISODate(new Date())` — anywhere the server decides what is upcoming:
 * the server runs in UTC, eight hours behind Kuala Lumpur.
 */
export function cafeToday(now: Date = new Date()) {
  // en-CA formats as ISO (YYYY-MM-DD); the timeZone does the shifting.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: site.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
