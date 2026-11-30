import { site } from '@/templates/ember/data/site';

const money = new Intl.NumberFormat(site.locale, {
  style: 'currency',
  currency: site.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 550 → "$5.50". All prices in this template are integer cents. */
export function formatPrice(cents: number) {
  return money.format(cents / 100);
}

/** 550 → "+$5.50", -50 → "−$0.50", 0 → "". For option deltas. */
export function formatDelta(cents: number) {
  if (cents === 0) return '';
  return `${cents > 0 ? '+' : '−'}${formatPrice(Math.abs(cents))}`;
}

/** 95 → "1:35". */
export function formatDuration(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
