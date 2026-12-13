/**
 * Single source of truth for everything about the business itself.
 *
 * TEMPLATE: every value here is demo content for the fictional "Corner House".
 * Work through this file first when you set the site up for a real cafe — see
 * "Rebranding checklist" in the README.
 */
/**
 * Where this template lives in the template gallery app. Every internal link
 * goes through `route()`, so moving the template (or serving it at the root of
 * its own domain) is a one-line change: set this to '' for the root.
 */
export const basePath = '/corner-house';

/** An internal path inside this template, e.g. route('/menu') → '/corner-house/menu'. */
export function route(path = '/') {
  if (path === '/' || path === '') return basePath || '/';
  return `${basePath}${path}`;
}

export const site = {
  name: 'Corner House',
  tagline: 'Good coffee, good food, good company.',
  description:
    'A neighbourhood cafe and bakery: specialty coffee, pastries baked every morning, all-day breakfast and relaxed lunches, with room to stay a while.',
  url: 'https://website-template-eta-rouge.vercel.app', // set to the live domain
  established: 2014,
  currency: 'MYR',
  locale: 'en-MY',
  /** "Today" for events and bookings is the cafe's day, not the server's (Vercel runs in UTC). */
  timeZone: 'Asia/Kuala_Lumpur',
  /**
   * Words used across the pages, so the copy follows the brand without editing
   * components. `kind` reads naturally after "a" or "the" ("a neighbourhood
   * cafe in …", "Back to the cafe").
   */
  brand: {
    kind: 'cafe',
    /** Hero eyebrow: "<heroKicker> in <city>". */
    heroKicker: 'A neighbourhood cafe',
    /** Name of the loyalty programme, shown wherever it is mentioned. */
    loyaltyName: 'Regulars Club',
    /** Extra search keywords for the site's metadata. */
    keywords: ['cafe', 'coffee', 'bakery', 'brunch', 'all-day breakfast', 'pastries'],
  },
  contact: {
    // Neighbourhood and city shared by the cafes; each cafe's full address is in cafes.ts.
    area: 'Old Town',
    city: 'Kuala Lumpur',
    // Each cafe's phone and opening hours live in cafes.ts.
    email: 'hi@mycafe.com',
    reservationsEmail: 'hi@mycafe.com',
    /**
     * WhatsApp number that receives booking requests, digits only with the
     * country code — e.g. '60123456789'. While empty, the booking flow says
     * plainly that nothing has been sent and asks guests to call.
     */
    whatsapp: '',
  },
  social: {
    instagram: 'https://instagram.com/example',
    instagramHandle: '@example',
    tiktok: 'https://tiktok.com/@example',
    facebook: 'https://facebook.com/example',
  },
  priceRange: 'RM8–RM45',
  /**
   * TEMPLATE: the halal statement shown in the footer and on the menu. Keep it
   * only if it is true for the cafe. Put a real certificate in
   * `halalCertificate` below; never imply one the cafe does not hold.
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
  /**
   * Sections that make promises to customers. Set one to `false` and its pages,
   * menu link, footer link, home-page section and sitemap entry all disappear.
   */
  features: {
    events: true,
    loyalty: true,
  },
} as const;

type NavLink = { href: string; label: string; feature?: keyof typeof site.features };

const allNavLinks: NavLink[] = [
  { href: '/about', label: 'Our Story' },
  { href: '/cafes', label: 'Our Cafes' },
  { href: '/menu', label: 'Menu' },
  { href: '/events', label: 'Events', feature: 'events' },
  { href: '/contact', label: 'Visit Us' },
  { href: '/loyalty', label: 'Loyalty', feature: 'loyalty' },
];

/** Navigation, minus any section switched off in `site.features`. */
export const navLinks = allNavLinks
  .filter((link) => !link.feature || site.features[link.feature])
  .map((link) => ({ ...link, href: route(link.href) }));

/**
 * The short label beside the halal statement. Only a certified cafe is called
 * "Halal"; any other cafe is "Muslim-friendly", so the site never claims a
 * certificate it does not hold.
 */
export function halalLabel(halalCertificate: string = site.halalCertificate): string {
  return halalCertificate.trim() ? 'Halal' : 'Muslim-friendly';
}
