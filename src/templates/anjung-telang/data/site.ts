import type { Bi, Lang } from '@/templates/anjung-telang/lib/i18n';

/**
 * Single source of truth for the business behind the Anjung Telang template.
 *
 * TEMPLATE: every value here is demo content for a fictional cafe. The name was
 * invented for this template, and the address, phone number, email and social
 * links do not belong to anyone. Replace them first for a real client.
 */

/** Where this template lives in the gallery app. Set to '' on its own domain. */
export const basePath = '/anjung-telang';

/** An internal path in the given language, e.g. route('/menu', 'ms') → '/anjung-telang/ms/menu'. */
export function route(path = '/', lang: Lang = 'en') {
  const prefix = lang === 'ms' ? `${basePath}/ms` : basePath;
  if (path === '/' || path === '') return prefix || '/';
  return `${prefix}${path}`;
}

/** The same page in the other language, from the current pathname. */
export function switchLang(pathname: string, to: Lang) {
  const rest = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname;
  const bare = rest === '/ms' ? '/' : rest.startsWith('/ms/') ? rest.slice(3) : rest || '/';
  return route(bare, to);
}

export const site = {
  name: 'Anjung Telang',
  tagline: {
    en: 'A blue timber house that cooks by the hour',
    ms: 'Rumah kayu biru yang memasak ikut waktu',
  } satisfies Bi,
  description: {
    en: 'A cafe in a blue timber house in Kampung Baru, Kuala Lumpur. Breakfast, lunch, kuih and supper each have their own hours, and you choose your table from the plan of the house.',
    ms: 'Kafe di rumah kayu biru di Kampung Baru, Kuala Lumpur. Sarapan, makan tengah hari, kuih dan makan malam ada waktunya sendiri, dan anda pilih meja terus dari pelan rumah.',
  } satisfies Bi,
  url: 'https://website-template-eta-rouge.vercel.app', // TEMPLATE: set to the live domain
  currency: 'MYR',
  timeZone: 'Asia/Kuala_Lumpur',
  /** Malaysia has no daylight saving, so calendar files can use a fixed offset. */
  utcOffsetMinutes: 480,
  /**
   * TEMPLATE: keep this only if it is true for the kitchen. The site says
   * "Muslim-friendly" until a real certificate number is filled in below, and
   * only then does it say "Halal certified". Never fill it in without one.
   */
  halal: {
    en: 'No pork, no alcohol, and nothing cooked or flavoured with either.',
    ms: 'Tiada babi, tiada alkohol, dan tiada masakan atau perisa yang menggunakannya.',
  } satisfies Bi,
  halalCertificate: '',
  contact: {
    street: '12, Jalan Contoh', // placeholder
    suburb: 'Kampung Baru',
    city: 'Kuala Lumpur',
    region: 'Wilayah Persekutuan Kuala Lumpur',
    postcode: '50300',
    country: 'MY',
    phone: { display: '03-0000 0004', href: 'tel:+60300000004' }, // placeholder
    email: 'salam@example.com', // placeholder
    /**
     * The WhatsApp number that receives requests, digits only with the country
     * code, e.g. '60123456789'. While it is empty, nothing is sent and the site
     * says so.
     */
    whatsapp: '',
  },
  /** Who answers questions about personal data (named in the privacy notice). */
  privacyContact: { en: 'the house manager', ms: 'pengurus rumah' } satisfies Bi,
  social: [
    { name: 'Instagram', href: 'https://instagram.com/example' },
    { name: 'Facebook', href: 'https://facebook.com/example' },
    { name: 'TikTok', href: 'https://tiktok.com/@example' },
  ],
  /** TEMPLATE: the client's Google Business Profile link. Empty falls back to a map search. */
  googleProfile: '',
  priceRange: 'RM5–RM26',
} as const;

export function halalLabel(lang: Lang, certificate: string = site.halalCertificate) {
  if (certificate.trim()) return lang === 'ms' ? 'Disahkan halal' : 'Halal certified';
  return lang === 'ms' ? 'Mesra Muslim' : 'Muslim-friendly';
}

export const fullAddress = `${site.contact.street}, ${site.contact.suburb}, ${site.contact.postcode} ${site.contact.city}`;

export const directionsUrl =
  site.googleProfile ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${fullAddress}`)}`;

export const navLinks: readonly { path: string; label: Bi }[] = [
  { path: '/menu', label: { en: 'Menu', ms: 'Menu' } },
  { path: '/gatherings', label: { en: 'Gatherings', ms: 'Majlis' } },
  { path: '/gallery', label: { en: 'Gallery', ms: 'Galeri' } },
  { path: '/journal', label: { en: 'Journal', ms: 'Jurnal' } },
  { path: '/story', label: { en: 'Story', ms: 'Kisah' } },
  { path: '/visit', label: { en: 'Visit', ms: 'Lawati' } },
];

export const bookLink = { path: '/book', label: { en: 'Book a table', ms: 'Tempah meja' } satisfies Bi };

/** Every static page, for the sitemap and the tests. */
export const pages = ['/', '/menu', '/book', '/gatherings', '/gallery', '/journal', '/story', '/visit', '/privacy', '/behind'] as const;
