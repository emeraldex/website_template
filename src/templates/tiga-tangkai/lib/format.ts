import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');

export const picture = (name: string) => `/images/tiga-tangkai/${name}.webp`;

const months: Record<Lang, readonly string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ms: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
};

/** 2026-12-21 → "21 December 2026" or "21 Disember 2026". */
export function longDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[lang][m - 1]} ${y}`;
}
