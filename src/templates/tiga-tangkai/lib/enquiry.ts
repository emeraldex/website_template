import { errors as messages, askPage } from '@/templates/tiga-tangkai/data/copy';
import { cropById } from '@/templates/tiga-tangkai/data/crops';
import { monthNames } from '@/templates/tiga-tangkai/data/calendar';
import { site } from '@/templates/tiga-tangkai/data/site';
import type { Bi, Lang } from '@/templates/tiga-tangkai/lib/i18n';

export type Enquiry = { crop: string; grade: string; tonnes: number; often: number; place: string; month: string; company: string; name: string; email: string; phone: string; notes: string; consent: boolean };
export type Errors = Partial<Record<keyof Enquiry, Bi>>;

export const blank: Enquiry = { crop: '', grade: '', tonnes: 5, often: 0, place: '', month: '', company: '', name: '', email: '', phone: '', notes: '', consent: false };

export function check(e: Enquiry): Errors {
  const found: Errors = {};
  const crop = cropById(e.crop);
  if (!crop) found.crop = messages.crop;
  if (!/^[012]$/.test(e.grade)) found.grade = messages.grade;
  if (!Number.isFinite(e.tonnes) || e.tonnes < 1 || e.tonnes > 5000) found.tonnes = messages.tonnes;
  if (e.place.trim().length < 2) found.place = messages.place;
  if (e.company.trim().length < 2) found.company = messages.company;
  if (e.name.trim().length < 2) found.name = messages.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim())) found.email = messages.email;
  const phone = e.phone.trim();
  const digits = phone.replace(/\D/g, '').length;
  if (phone && (!/^\+?[\d\s()-]+$/.test(phone) || digits < 8 || digits > 15)) found.phone = messages.phone;
  if (e.notes.trim().length > 500) found.notes = messages.notes;
  if (!e.consent) found.consent = messages.consent;
  return found;
}

/** A short reference to read out on the phone. The same enquiry always gets the same one. */
export function reference(seed: string) {
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  return `TT-${((hash >>> 0) % 90000) + 10000}`;
}

export function message(e: Enquiry, ref: string, lang: Lang) {
  const crop = cropById(e.crop);
  const grade = crop?.grades[Number(e.grade)];
  const month = e.month === '' ? '' : monthNames[lang][Number(e.month)];
  const ms = lang === 'ms';
  const lines = [
    ms ? `Assalamualaikum ${site.name}, saya ingin minta harga.` : `Assalamualaikum ${site.name}, I would like a price.`,
    '',
    `${askPage.ref[lang]}: ${ref}`,
    `${ms ? 'Produk' : 'Product'}: ${crop?.product[lang] ?? e.crop}, ${grade?.name[lang].toLowerCase() ?? ''}`,
    `${ms ? 'Jumlah' : 'Amount'}: ${e.tonnes} ${ms ? 'tan' : e.tonnes === 1 ? 'tonne' : 'tonnes'}, ${askPage.oftens[e.often][lang].toLowerCase()}`,
    `${askPage.place[lang]}: ${e.place.trim()}`,
    ...(month ? [`${askPage.month[lang]}: ${month}`] : []),
    '',
    `${askPage.company[lang]}: ${e.company.trim()}`,
    `${ms ? 'Nama' : 'Name'}: ${e.name.trim()}`,
    `${askPage.email[lang]}: ${e.email.trim()}`,
    ...(e.phone.trim() ? [`${askPage.phone[lang]}: ${e.phone.trim()}`] : []),
    ...(e.notes.trim() ? [`${ms ? 'Nota' : 'Note'}: ${e.notes.trim()}`] : []),
  ];
  return lines.join('\n');
}

/** An email with the enquiry ready, or null while the company has no address set. */
export function mailLink(text: string, ref: string, to: string = site.enquiriesTo) {
  return to.includes('@') ? `mailto:${to}?subject=${encodeURIComponent(ref)}&body=${encodeURIComponent(text)}` : null;
}
