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
    'A bright, family-friendly brunch and dessert cafe: fluffy pancake stacks you build yourself, eggs every way, smoothie bowls, cakes and iced drinks, served 8am till late afternoon.',
  url: 'https://website-template-eta-rouge.vercel.app', // TEMPLATE: set to the live domain
  established: 2021,
  currency: 'AUD',
  locale: 'en-AU',
  /** "Open now" and today's booking slots follow the cafe's clock, not the visitor's or the server's. */
  timeZone: 'Australia/Melbourne',
  contact: {
    // TEMPLATE: invented address. The "555 0" phone range is reserved for fiction in Australia.
    street: '12 Sample Lane',
    suburb: 'Fitzroy',
    city: 'Melbourne',
    region: 'VIC',
    postcode: '3065',
    country: 'AU',
    phone: { display: '(03) 5550 1234', href: 'tel:+61355501234' },
    email: 'hi@mycafe.com',
    /**
     * WhatsApp number that receives table requests, digits only with the
     * country code, e.g. '61400000000'. While empty (the shipped default),
     * the booking flow says plainly that nothing was sent and asks guests to call.
     */
    whatsapp: '',
  },
  social: {
    instagram: 'https://instagram.com/example',
    instagramHandle: '@example',
    tiktok: 'https://tiktok.com/@example',
  },
  priceRange: 'A$6–A$26',
} as const;

/** "12 Sample Lane, Fitzroy VIC 3065" */
export const fullAddress = `${site.contact.street}, ${site.contact.suburb} ${site.contact.region} ${site.contact.postcode}`;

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
