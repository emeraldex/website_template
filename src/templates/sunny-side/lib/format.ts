import { site } from '@/templates/sunny-side/data/site';

const currency = new Intl.NumberFormat(site.locale, {
  style: 'currency',
  currency: site.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const wholeCurrency = new Intl.NumberFormat(site.locale, {
  style: 'currency',
  currency: site.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** "RM 12.50" (en-MY puts a non-breaking space after "RM"). */
export function formatPrice(amount: number) {
  return currency.format(amount);
}

/** Menu prices: "RM 26", or "RM 5.50" when there are sen. */
export function formatMenuPrice(amount: number) {
  return Number.isInteger(amount) ? wholeCurrency.format(amount) : formatPrice(amount);
}

/** "8am", "4.30pm" from "08:00" / "16:30". */
export function formatTime(time24: string) {
  const [h, m] = time24.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour}${suffix}` : `${hour}.${String(m).padStart(2, '0')}${suffix}`;
}

export const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const fromMinutes = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
