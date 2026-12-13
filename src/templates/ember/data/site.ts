/**
 * Everything about the business itself, in one place.
 *
 * TEMPLATE: every value here is demo content for the fictional "Ember Coffee
 * Roasters". Replace it with the real roastery's details first; the menu,
 * beans, brew guides and opening hours live next to this file.
 */

/**
 * Where this template lives in the template gallery app. Every internal link
 * goes through `route()`, so serving the template at the root of its own domain
 * is a one-line change: set this to ''.
 */
export const basePath = '/ember';

/** An internal path inside this template, e.g. route('/menu') → '/ember/menu'. */
export function route(path = '/') {
  if (path === '/' || path === '') return basePath || '/';
  return `${basePath}${path}`;
}

export const site = {
  name: 'Ember Coffee Roasters',
  shortName: 'Ember',
  tagline: 'Roasted late. Poured later.',
  description:
    'A specialty coffee roastery and late-night espresso bar. Single-origin beans roasted on site, order ahead for pickup, and the espresso machine stays on until 1am at weekends.',
  // TEMPLATE: the live domain. Used for absolute URLs in structured data.
  url: 'https://website-template-eta-rouge.vercel.app',
  established: 2019,
  currency: 'MYR',
  locale: 'en-MY',
  /**
   * The roastery's own timezone. "Open now" and pickup times are worked out
   * here, not in the visitor's browser timezone or the server's (UTC).
   */
  timeZone: 'Asia/Kuala_Lumpur',
  address: {
    street: '48, Jalan Contoh', // placeholder
    area: 'Bangsar',
    postcode: '59100',
    city: 'Kuala Lumpur',
    state: 'Wilayah Persekutuan Kuala Lumpur',
    country: 'Malaysia',
    /** ISO 3166 code, for structured data. */
    countryCode: 'MY',
  },
  contact: {
    phone: '+60300000148', // placeholder
    phoneDisplay: '03-0000 0148', // placeholder
    email: 'hello@embercoffee.example',
    wholesaleEmail: 'wholesale@embercoffee.example',
  },
  /**
   * Shown in the footer and on the visit page.
   *
   * TEMPLATE: keep this line only if it is true for the real business. If the
   * cafe holds a halal certificate (for example from JAKIM or the state
   * religious authority), say so here and show the real certification as the
   * certificate allows. Don't add a logo or certificate number you don't hold.
   */
  halal: 'All our food and drinks are made with halal-certified ingredients. No pork, no alcohol.',
  /**
   * TEMPLATE: the cafe's halal certificate, for example
   * 'JAKIM halal certificate no. XXXX, valid to Dec 2027'. Leave it empty unless
   * the cafe holds a valid certificate. While it is empty the site never calls
   * the cafe "Halal"; it shows "Muslim-friendly" and the statement above instead.
   * Don't add the JAKIM logo anywhere without a certificate.
   */
  halalCertificate: '' as string,
  social: {
    instagram: 'https://instagram.com/example',
    instagramHandle: '@embercoffee',
  },
  priceRange: 'RM 8–RM 300',
  keywords: [
    'specialty coffee',
    'coffee roastery',
    'late night coffee',
    'halal cafe',
    'Muslim-friendly cafe',
    'espresso bar',
    'single origin coffee beans',
    'order ahead coffee',
  ],
} as const;

/** One line, for the footer and the map link. */
export const fullAddress = `${site.address.street}, ${site.address.area}, ${site.address.postcode} ${site.address.city}`;

/** The second address line, e.g. "Bangsar, 59100 Kuala Lumpur". */
export const addressLocality = `${site.address.area}, ${site.address.postcode} ${site.address.city}`;

/** A Google Maps search for the address: no API key, no embedded iframe. */
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}, ${site.address.country}`,
)}`;

export const navLinks = [
  { href: route('/menu'), label: 'Menu' },
  { href: route('/beans'), label: 'Beans' },
  { href: route('/beans#brew'), label: 'Brew guides' },
  { href: route('/visit'), label: 'Visit' },
];

/**
 * The short label beside the halal statement. Only a certified cafe is called
 * "Halal"; any other cafe is "Muslim-friendly", so the site never claims a
 * certificate it does not hold.
 */
export function halalLabel(halalCertificate: string = site.halalCertificate): string {
  return halalCertificate.trim() ? 'Halal' : 'Muslim-friendly';
}
