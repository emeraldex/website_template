import { bookingRules, week as defaultWeek, type Day } from '@/templates/anjung-telang/data/hours';
import { roomById, tables } from '@/templates/anjung-telang/data/rooms';
import { fullAddress, site } from '@/templates/anjung-telang/data/site';
import type { Bi, Lang } from '@/templates/anjung-telang/lib/i18n';
import { addDays, clock, fromMinutes, longDate, toMinutes, weekdayOf, type CafeNow } from '@/templates/anjung-telang/lib/time';

/**
 * Requests: which days and times can be asked for, checking the forms, and the
 * hand-off to WhatsApp and the visitor's calendar. The cafe confirms every
 * request itself, so the site never says a table is free or booked.
 */

export function slotsFor(iso: string, now: CafeNow | null, week: readonly Day[] = defaultWeek, rules = bookingRules): string[] {
  const earliest = now && now.date === iso ? now.minutes + rules.leadMinutes : -1;
  return week[weekdayOf(iso)].blocks.flatMap(([open, close]) => {
    const slots: string[] = [];
    for (let m = toMinutes(open); m <= toMinutes(close) - rules.lastSeating; m += rules.slotMinutes) if (m >= earliest) slots.push(fromMinutes(m));
    return slots;
  });
}

/** The days a guest can pick, starting today, leaving out closed days. */
export function openDays(now: CafeNow, week: readonly Day[] = defaultWeek, rules = bookingRules): string[] {
  return Array.from({ length: rules.daysAhead }, (_, i) => addDays(now.date, i)).filter((iso) => slotsFor(iso, now, week, rules).length > 0);
}

export type Person = { name: string; phone: string; notes: string; consent: boolean };
export type TableRequest = Person & { date: string; time: string; party: number; table: string };
export type GatheringRequest = Person & { kind: string; date: string; guests: number };

export type Errors<T> = Partial<Record<keyof T, Bi>>;

const messages = {
  date: { en: 'Pick a day.', ms: 'Pilih hari.' },
  time: { en: 'Pick a time.', ms: 'Pilih masa.' },
  table: { en: 'Pick a table that fits your party.', ms: 'Pilih meja yang muat untuk semua.' },
  name: { en: 'Tell us your name.', ms: 'Beritahu kami nama anda.' },
  phone: { en: 'Enter a phone number with 8 to 15 digits.', ms: 'Masukkan nombor telefon, 8 hingga 15 digit.' },
  notes: { en: 'Keep the note under 300 characters.', ms: 'Ringkaskan nota kepada 300 aksara.' },
  consent: { en: 'Tick the box so we can use your details to reply.', ms: 'Tandakan kotak ini supaya kami boleh guna butiran anda untuk membalas.' },
  kind: { en: 'Pick the kind of gathering.', ms: 'Pilih jenis majlis.' },
  guests: { en: 'Enter a number of guests from 7 to 60.', ms: 'Masukkan bilangan tetamu, 7 hingga 60 orang.' },
} satisfies Record<string, Bi>;

function checkPerson(p: Person) {
  const errors: Errors<Person> = {};
  if (p.name.trim().length < 2) errors.name = messages.name;
  const digits = p.phone.replace(/\D/g, '').length;
  if (!/^\+?[\d\s()-]+$/.test(p.phone.trim()) || digits < 8 || digits > 15) errors.phone = messages.phone;
  if (p.notes.trim().length > 300) errors.notes = messages.notes;
  if (!p.consent) errors.consent = messages.consent;
  return errors;
}

export function checkTable(r: TableRequest): Errors<TableRequest> {
  const errors: Errors<TableRequest> = checkPerson(r);
  if (!r.date) errors.date = messages.date;
  if (!r.time) errors.time = messages.time;
  const table = tables.find((t) => t.id === r.table);
  if (!table || r.party > table.seats || r.party < table.min) errors.table = messages.table;
  return errors;
}

export function checkGathering(r: GatheringRequest): Errors<GatheringRequest> {
  const errors: Errors<GatheringRequest> = checkPerson(r);
  if (!r.kind) errors.kind = messages.kind;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) errors.date = messages.date;
  if (!Number.isInteger(r.guests) || r.guests < 7 || r.guests > 60) errors.guests = messages.guests;
  return errors;
}

/** A short reference to read out on the phone. The same request always gets the same one. */
export function reference(seed: string) {
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  hash = Math.abs(hash);
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  return `AT-${letters[hash % 24]}${letters[(hash >> 5) % 24]}${(hash % 900) + 100}`;
}

export function tableMessage(r: TableRequest, ref: string, lang: Lang) {
  const table = tables.find((t) => t.id === r.table);
  const place = table ? `${roomById(table.room).name}, ${table.id}` : r.table;
  const when = `${longDate(r.date, lang, defaultWeek)}, ${clock(toMinutes(r.time), lang)}`;
  const lines =
    lang === 'ms'
      ? [`Assalamualaikum ${site.name}, saya nak tempah meja.`, '', `Rujukan: ${ref}`, `Nama: ${r.name.trim()}`, `Bila: ${when}`, `Berapa orang: ${r.party}`, `Meja: ${place}`, `Telefon: ${r.phone.trim()}`]
      : [`Assalamualaikum ${site.name}, I’d like to book a table.`, '', `Ref: ${ref}`, `Name: ${r.name.trim()}`, `When: ${when}`, `Party of: ${r.party}`, `Table: ${place}`, `Phone: ${r.phone.trim()}`];
  if (r.notes.trim()) lines.push(`${lang === 'ms' ? 'Nota' : 'Note'}: ${r.notes.trim()}`);
  return lines.join('\n');
}

export function gatheringMessage(r: GatheringRequest, kindName: string, ref: string, lang: Lang) {
  const when = longDate(r.date, lang, defaultWeek);
  const lines =
    lang === 'ms'
      ? [`Assalamualaikum ${site.name}, saya nak tanya pasal majlis.`, '', `Rujukan: ${ref}`, `Nama: ${r.name.trim()}`, `Majlis: ${kindName}`, `Tarikh: ${when}`, `Tetamu: ${r.guests}`, `Telefon: ${r.phone.trim()}`]
      : [`Assalamualaikum ${site.name}, I’d like to ask about a gathering.`, '', `Ref: ${ref}`, `Name: ${r.name.trim()}`, `Gathering: ${kindName}`, `Date: ${when}`, `Guests: ${r.guests}`, `Phone: ${r.phone.trim()}`];
  if (r.notes.trim()) lines.push(`${lang === 'ms' ? 'Nota' : 'Note'}: ${r.notes.trim()}`);
  return lines.join('\n');
}

/** A wa.me link with the message ready, or null while the cafe has no number set. */
export function whatsappLink(text: string, number: string = site.contact.whatsapp) {
  const digits = number.replace(/\D/g, '');
  return digits.length >= 8 ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : null;
}

const stamp = (iso: string, minutes: number) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 0, minutes - site.utcOffsetMinutes)).toISOString().replace(/[-:]|\.\d{3}/g, '');
};

const icsText = (value: string) => value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

/** A calendar file for the request, marked tentative because the cafe has yet to confirm. */
export function calendarFile(r: TableRequest, ref: string, lang: Lang, hours = 1.5) {
  const start = toMinutes(r.time);
  const title = lang === 'ms' ? `${site.name}: meja untuk ${r.party} (belum disahkan)` : `${site.name}: table for ${r.party} (not confirmed yet)`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Anjung Telang//Table request//EN',
    'BEGIN:VEVENT',
    `UID:${ref}-${r.date}@anjung-telang`,
    `DTSTAMP:${stamp(r.date, start)}`,
    `DTSTART:${stamp(r.date, start)}`,
    `DTEND:${stamp(r.date, start + hours * 60)}`,
    `SUMMARY:${icsText(title)}`,
    `LOCATION:${icsText(fullAddress)}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
