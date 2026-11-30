/**
 * Single source of truth for the business behind the Sunny Side template.
 *
 * TEMPLATE: every value here is demo content for the fictional "Sunny Side
 * Cafe". The address, phone number and social links are invented. Replace
 * them first when you set the template up for a real cafe.
 */

/**
 * Where this template lives in the template gallery app. Every internal link
 * goes through `route()`, so serving it at the root of its own domain is a
 * one-line change: set this to ''.
 */
export const basePath = '/sunny-side';

/** An internal path inside this template, e.g. route('/menu') → '/sunny-side/menu'. */
export function route(path = '/') {
  if (path === '/' || path === '') return basePath || '/';
  return `${basePath}${path}`;
}

export const site = {
  name: 'Sunny Side Cafe',
  shortName: 'Sunny Side',
  tagline: 'Brunch all day, dessert all the time.',
  description:
    'A bright, family-friendly brunch and dessert cafe in Taman Tun Dr Ismail (TTDI), Kuala Lumpur: fluffy pancake stacks you build yourself, eggs every way, smoothie bowls, cakes and iced drinks, served 8am till late afternoon.',
  url: 'https://website-template-eta-rouge.vercel.app', // TEMPLATE: set to the live domain
  established: 2021,
  currency: 'MYR',
  locale: 'en-MY',
  /** "Open now" and today's booking slots follow the cafe's clock, not the visitor's or the server's. */
  timeZone: 'Asia/Kuala_Lumpur',
  /**
   * The halal line shown in the footer and the FAQ, and the short badge on the home page.
   *
   * TEMPLATE: demo content. Keep these only if they are true for your kitchen,
   * and reword them to match exactly what you can stand behind. If you hold a
   * halal certificate (e.g. from JAKIM or your state religious authority), say
   * so here and show the real certificate in the cafe; never claim one you do
   * not have, and do not use the JAKIM logo without certification.
   */
  halal: 'All our food is made with halal-certified ingredients. No pork, no alcohol.',
  halalBadge: 'Muslim-friendly',
  contact: {
    // TEMPLATE: invented address and phone number. Replace before launch.
    street: '3, Jalan Contoh', // placeholder
    suburb: 'Taman Tun Dr Ismail',
    /** How locals say the suburb; used on short stickers. */
    suburbShort: 'TTDI',
    city: 'Kuala Lumpur',
    region: 'Wilayah Persekutuan Kuala Lumpur',
    postcode: '60000',
    country: 'MY',
    phone: { display: '03-0000 0003', href: 'tel:+60300000003' }, // placeholder
    email: 'hi@mycafe.com',
    /**
     * WhatsApp number that receives table requests, digits only with the
     * country code, e.g. '60123456789'. While empty (the shipped default),
     * the booking flow says plainly that nothing was sent and asks guests to call.
     */
    whatsapp: '',
  },
  social: {
    instagram: 'https://instagram.com/example',
    instagramHandle: '@example',
    tiktok: 'https://tiktok.com/@example',
  },
  priceRange: 'RM6–RM32',
} as const;

/** "3, Jalan Contoh, Taman Tun Dr Ismail, 60000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur" */
export const fullAddress = `${site.contact.street}, ${site.contact.suburb}, ${site.contact.postcode} ${site.contact.city}, ${site.contact.region}`;

/** A Google Maps search link: no API key, no embedded iframe, works offline-first. */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`,
)}`;

export const navLinks = [
  { href: route('/'), label: 'Home', colour: 'yellow' },
  { href: route('/menu'), label: 'Menu', colour: 'coral' },
  { href: route('/build'), label: 'Build a stack', colour: 'lilac' },
  { href: route('/visit'), label: 'Visit & book', colour: 'mint' },
] as const;
