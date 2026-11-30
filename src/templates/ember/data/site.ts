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
  currency: 'AUD',
  locale: 'en-AU',
  /**
   * The roastery's own timezone. "Open now" and pickup times are worked out
   * here, not in the visitor's browser timezone or the server's (UTC).
   */
  timeZone: 'Australia/Melbourne',
  address: {
    street: '48 Kiln Street',
    suburb: 'Collingwood',
    region: 'VIC',
    postcode: '3066',
    country: 'Australia',
  },
  contact: {
    phone: '+61 3 9000 0148',
    phoneDisplay: '(03) 9000 0148',
    email: 'hello@embercoffee.example',
    wholesaleEmail: 'wholesale@embercoffee.example',
  },
  social: {
    instagram: 'https://instagram.com/example',
    instagramHandle: '@embercoffee',
  },
  priceRange: '$4–$48',
  keywords: [
    'specialty coffee',
    'coffee roastery',
    'late night coffee',
    'espresso bar',
    'single origin coffee beans',
    'order ahead coffee',
  ],
} as const;

/** One line, for the footer and the map link. */
export const fullAddress = `${site.address.street}, ${site.address.suburb} ${site.address.region} ${site.address.postcode}`;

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
