/**
 * Single source of truth for everything about the business itself.
 *
 * TEMPLATE: every value here is demo content for the fictional "Willow Lane".
 * Work through this file first when you set the site up for a real cafe — see
 * "Rebranding checklist" in the README.
 */
export const site = {
  name: 'Willow Lane',
  tagline: 'A little corner of cozy, steeped with care.',
  description:
    'A vintage English-style tea room — mismatched teapots, all-day brunch, warm scones and afternoon tea sets served under soft afternoon light.',
  url: 'https://website-template-eta-rouge.vercel.app', // set to the live domain
  established: 2014,
  currency: 'MYR',
  locale: 'en-MY',
  /** "Today" for events and bookings is the cafe's day, not the server's (Vercel runs in UTC). */
  timeZone: 'Asia/Kuala_Lumpur',
  /**
   * Words used across the pages, so the copy follows the brand without editing
   * components. `kind` reads naturally after "a" or "the" ("an English tea room
   * in …", "Back to the tea room").
   */
  brand: {
    kind: 'tea room',
    /** Hero eyebrow: "<heroKicker> in <city>". */
    heroKicker: 'An English tea room',
    /** Name of the loyalty programme, shown wherever it is mentioned. */
    loyaltyName: 'Leaf Club',
    /** Extra search keywords for the site's metadata. */
    keywords: ['afternoon tea', 'English tea room', 'scones', 'cream tea', 'cafe', 'brunch'],
  },
  contact: {
    // Neighbourhood and city shared by the cafes; each cafe's full address is in cafes.ts.
    area: 'Old Town',
    city: 'Kuala Lumpur',
    // Each cafe's phone and opening hours live in cafes.ts.
    email: 'hello@example.com',
    reservationsEmail: 'events@example.com',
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
  priceRange: 'RM9–RM65',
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
export const navLinks = allNavLinks.filter((link) => !link.feature || site.features[link.feature]);
