import { b, type Bi, type Lang } from '@/templates/tiga-tangkai/lib/i18n';

/**
 * Single source of truth for the business behind the Tiga Tangkai template.
 *
 * TEMPLATE: every value here is demo content for a fictional company. The name
 * was invented for this template, and the address, phone number and email do
 * not belong to anyone. Replace them first for a real client.
 */

/** Where this template lives in the gallery app. Set to '' on its own domain. */
export const basePath = '/tiga-tangkai';

/** An internal path in the given language, e.g. route('/news', 'ms') → '/tiga-tangkai/ms/news'. */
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
  name: 'Tiga Tangkai',
  tagline: b('Rice, corn and pepper, milled where they grow', 'Beras, jagung dan lada, dikilang di tempat ia tumbuh'),
  description: b(
    'A Malaysian grower and miller of rice, corn and pepper. See what is in season, choose a grade, trace a lot and ask for a price.',
    'Penanam dan pengilang beras, jagung dan lada di Malaysia. Lihat musim tuaian, pilih gred, jejak lot dan minta harga.',
  ),
  url: 'https://website-template-eta-rouge.vercel.app', // TEMPLATE: set to the live domain
  contact: {
    street: 'Aras 3, 7, Jalan Contoh', // placeholder
    city: 'Shah Alam',
    region: 'Selangor',
    postcode: '40000',
    country: 'MY',
    phone: { display: '03-0000 0005', href: 'tel:+60300000005' }, // placeholder
    email: 'jualan@example.com', // placeholder
  },
  /** Where enquiries go. While it is empty, nothing is sent and the site says so. */
  enquiriesTo: '',
  hours: b('Monday to Friday, 9 am to 5 pm. Closed 12.30 to 2.30 pm on Fridays.', 'Isnin hingga Jumaat, 9 pagi hingga 5 petang. Rehat Jumaat 12.30 hingga 2.30 petang.'),
  /** Who answers questions about personal data (named in the privacy notice). */
  privacyContact: b('the sales office manager', 'pengurus pejabat jualan'),
} as const;

export const fullAddress = `${site.contact.street}, ${site.contact.postcode} ${site.contact.city}, ${site.contact.region}`;

export const navLinks: readonly { path: string; label: Bi }[] = [
  { path: '/crops', label: b('Crops', 'Tanaman') },
  { path: '/estates', label: b('Estates', 'Ladang') },
  { path: '/quality', label: b('Quality', 'Kualiti') },
  { path: '/company', label: b('Company', 'Syarikat') },
  { path: '/news', label: b('News', 'Berita') },
  { path: '/careers', label: b('Careers', 'Kerjaya') },
];
export const traceLink = { path: '/trace', label: b('Trace a lot', 'Jejak lot') };
export const askLink = { path: '/enquire', label: b('Ask for a price', 'Minta harga') };

/** Every static page, for the sitemap and the tests. */
export const pages = ['/', '/crops', '/crops/padi', '/crops/jagung', '/crops/lada', '/estates', '/quality', '/trace', '/company', '/news', '/careers', '/enquire', '/privacy', '/behind'] as const;
