import { b, type Bi, type Lang } from '@/templates/tiga-tangkai/lib/i18n';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';

/** TEMPLATE: a sample year. Each letter is a month: p planting, g growing, h harvest, r resting. */
export type Phase = 'p' | 'g' | 'h' | 'r';
export const year: Record<CropId, string> = {
  padi: 'hhrppgghhpgg',
  jagung: 'rpgghhpgghhr',
  lada: 'gggghhhhrggg',
};

export const phaseNames: Record<Phase, Bi> = {
  p: b('Planting', 'Menanam'),
  g: b('Growing', 'Membesar'),
  h: b('Harvest', 'Menuai'),
  r: b('Resting', 'Rehat'),
};

export const phaseAt = (crop: CropId, month: number) => year[crop][((month % 12) + 12) % 12] as Phase;

/** The year as stretches of the same work, for drawing. */
export function runs(crop: CropId) {
  const found: { phase: Phase; from: number; months: number }[] = [];
  [...year[crop]].forEach((letter, i) => {
    const last = found[found.length - 1];
    if (last && last.phase === letter) last.months += 1;
    else found.push({ phase: letter as Phase, from: i, months: 1 });
  });
  return found;
}

/** Months until the next harvest starts: 0 while one is under way. */
export function monthsToHarvest(crop: CropId, month: number) {
  for (let k = 0; k < 12; k += 1) if (phaseAt(crop, month + k) === 'h') return k;
  return 12;
}

export const monthNames: Record<Lang, readonly string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ms: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
};

/** What a buyer can get in a month, in one sentence. */
export function buyLine(crop: CropId, month: number, lang: Lang) {
  const wait = monthsToHarvest(crop, month);
  if (wait === 0) return lang === 'ms' ? 'Lot baharu keluar dari kilang bulan ini.' : 'New lots leave the mill this month.';
  const when = monthNames[lang][(month + wait) % 12];
  return lang === 'ms' ? `Dijual dari stor. Lot baharu bermula ${when}.` : `Sold from store. New lots start in ${when}.`;
}

/** The month it is now in Malaysia, 0 to 11. */
export function monthNow(now = new Date()) {
  return Number(new Intl.DateTimeFormat('en', { month: 'numeric', timeZone: 'Asia/Kuala_Lumpur' }).format(now)) - 1;
}
