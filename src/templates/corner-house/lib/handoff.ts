import { site } from '@/templates/corner-house/data/site';
import type { ReservationRecord } from '@/templates/corner-house/lib/reservation';
import { getCafe } from '@/templates/corner-house/data/cafes';
import { formatSlotRange } from '@/templates/corner-house/lib/availability';
import { formatLongDate } from '@/templates/corner-house/lib/format';

/**
 * Booking requests are handed to the cafe as a pre-filled WhatsApp message
 * to its own number. No backend, no paid service: the request reaches the phone
 * the cafe already answers. Until a number is configured, nothing is sent and
 * the confirmation screens say so.
 */

export function whatsappDigits(number: string = site.contact.whatsapp) {
  return number.replace(/\D/g, '');
}

/** True once the cafe has a WhatsApp number configured. */
export function isHandoffLive(number: string = site.contact.whatsapp) {
  return whatsappDigits(number).length >= 8;
}

/** A wa.me link that opens WhatsApp with `text` ready to send, or null if not configured. */
export function whatsappLink(text: string, number: string = site.contact.whatsapp) {
  if (!isHandoffLive(number)) return null;
  return `https://wa.me/${whatsappDigits(number)}?text=${encodeURIComponent(text)}`;
}

export function reservationRequestText(r: ReservationRecord) {
  const cafe = getCafe(r.cafe)?.name ?? r.cafe;
  const lines = [
    `Hello ${site.name} — I'd like to book an event at ${cafe}.`,
    '',
    `Ref: ${r.reference}`,
    `Name: ${r.name}`,
    `Cafe: ${cafe}`,
    `Date: ${formatLongDate(r.date)}`,
    `Time: ${formatSlotRange(r.time, r.hours)}`,
    `Number of pax: ${r.pax}`,
    `Occasion: ${r.occasion}`,
    `Phone: ${r.phone}`,
  ];
  if (r.notes) lines.push(`Notes: ${r.notes}`);
  lines.push('', 'Please confirm when you can. Thank you!');
  return lines.join('\n');
}

