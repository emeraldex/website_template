import { site } from '@/templates/anjung-telang/data/site';
import type { Day } from '@/templates/anjung-telang/data/hours';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

/**
 * The cafe's clock. Everything time-based (the sky on the home page, "open
 * now", the booking slots) uses the cafe's own time zone, whatever zone the
 * visitor or the server is in. All functions here are pure.
 */

/** A moment as the cafe sees it. `weekday` is 0 = Monday … 6 = Sunday. */
export type CafeNow = { date: string; weekday: number; minutes: number };

const EN_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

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
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    weekday: EN_DAYS.indexOf(get('weekday')),
    minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')),
  };
}

export const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const fromMinutes = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** Malay names the part of the day instead of am and pm. */
function malayPart(minutes: number) {
  if (minutes < 12 * 60) return 'pagi';
  if (minutes < 14 * 60) return 'tengah hari';
  if (minutes < 19 * 60) return 'petang';
  return 'malam';
}

/** "4.30pm" or "4.30 petang". */
export function clock(minutes: number, lang: Lang) {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const digits = m === 0 ? `${h}` : `${h}.${String(m).padStart(2, '0')}`;
  return lang === 'ms' ? `${digits} ${malayPart(minutes)}` : `${digits}${h24 >= 12 ? 'pm' : 'am'}`;
}

export function range(from: number, to: number, lang: Lang) {
  return `${clock(from, lang)} – ${clock(to, lang)}`;
}

export function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday. */
export function weekdayOf(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

const MONTHS: Record<Lang, readonly string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ms: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
};

/** "Saturday, 9 January" or "Sabtu, 9 Januari". */
export function longDate(iso: string, lang: Lang, week: readonly Day[]) {
  const [, m, d] = iso.split('-').map(Number);
  return `${week[weekdayOf(iso)].day[lang]}, ${d} ${MONTHS[lang][m - 1]}`;
}

/** "9 January 2027", for journal dates. */
export function plainDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[lang][m - 1]} ${y}`;
}

export const shortMonth = (iso: string, lang: Lang) => MONTHS[lang][Number(iso.split('-')[1]) - 1].slice(0, 3);

export type Status =
  | { open: true; until: number }
  | { open: false; opensAt: number; daysUntil: number; weekday: number }
  | { open: false; opensAt: null };

export function statusAt(now: CafeNow, week: readonly Day[]): Status {
  for (const [from, to] of week[now.weekday].blocks) {
    if (now.minutes >= toMinutes(from) && now.minutes < toMinutes(to)) return { open: true, until: toMinutes(to) };
  }
  for (let offset = 0; offset <= 7; offset += 1) {
    const weekday = (now.weekday + offset) % 7;
    const next = week[weekday].blocks.find(([from]) => offset > 0 || toMinutes(from) > now.minutes);
    if (next) return { open: false, opensAt: toMinutes(next[0]), daysUntil: offset, weekday };
  }
  return { open: false, opensAt: null };
}

export function describeStatus(status: Status, lang: Lang, week: readonly Day[]) {
  if (status.open) return lang === 'ms' ? `Buka sekarang, hingga ${clock(status.until, lang)}` : `Open now, until ${clock(status.until, lang)}`;
  if (status.opensAt === null) return lang === 'ms' ? 'Tutup' : 'Closed';
  const at = clock(status.opensAt, lang);
  if (status.daysUntil === 0) return lang === 'ms' ? `Tutup, buka semula ${at}` : `Closed, opens at ${at}`;
  if (status.daysUntil === 1) return lang === 'ms' ? `Tutup, buka esok ${at}` : `Closed, opens tomorrow at ${at}`;
  const day = week[status.weekday].day[lang];
  return lang === 'ms' ? `Tutup, buka ${day} ${at}` : `Closed, opens ${day} at ${at}`;
}

/** The week as table rows, with neighbouring days that share hours joined up. */
export function weekRows(week: readonly Day[], lang: Lang) {
  const rows: { from: number; to: number; hours: string }[] = [];
  week.forEach((day, index) => {
    const hours = day.blocks.length
      ? day.blocks.map(([a, b]) => range(toMinutes(a), toMinutes(b), lang)).join(lang === 'ms' ? ' dan ' : ' and ')
      : lang === 'ms'
        ? 'Tutup'
        : 'Closed';
    const last = rows[rows.length - 1];
    if (last && last.hours === hours) last.to = index;
    else rows.push({ from: index, to: index, hours });
  });
  return rows.map((row) => ({
    ...row,
    /** One line per stretch of opening time. */
    lines: week[row.from].blocks.length ? week[row.from].blocks.map(([a, b]) => range(toMinutes(a), toMinutes(b), lang)) : [row.hours],
    days: row.from === row.to ? week[row.from].day[lang] : `${week[row.from].day[lang]} – ${week[row.to].day[lang]}`,
  }));
}
