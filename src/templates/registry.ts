/**
 * The templates this app hosts, in the order the landing page shows them.
 *
 * Each template lives in its own folders and is reached at `/<slug>`:
 *   src/app/<slug>/         its routes (with its own layout, fonts and theme)
 *   src/templates/<slug>/   its components, data and helpers
 *   public/images/<slug>/   its placeholder artwork
 *
 * To spin a template out into its own site, copy those folders, set its
 * `basePath` to '' in its data/site.ts, and move its routes to the app root.
 */
export type TemplateInfo = {
  slug: string;
  /** The demo brand the template ships with. */
  name: string;
  /** One line on the kind of business it suits. */
  kind: string;
  description: string;
  /** What makes this template different, shown as a short list. */
  features: string[];
  /** The kinds of business it suits, shown as labels and used by the filters. */
  categories: Category[];
  /** For a Corporate template: the business field, such as 'Aviation' or 'O&G'. */
  field?: string;
  /** The website package this template belongs to, shown as a label. */
  package: PackageLabel;
  /** A few hex colours from its palette, for the landing page swatches. */
  swatches: string[];
  /** Display and body typefaces, as shown on the landing page. */
  fonts: string;
  /** Screenshot of the template's home page, shown on the landing page. */
  preview: string;
  /** Every static page, relative to the template root, for the sitemap. */
  pages: string[];
};

/** Every category the landing page can filter by, in the order it shows them. */
export const categories = ['Cafe', 'Bakery', 'Corporate'] as const;
export type Category = (typeof categories)[number];

export const packages = ['Hasan', 'Ihsan', 'Ahsan'] as const;

/** The label is "Hasan package" in English and "Pakej Hasan" in Malay. */
export type PackageLabel = {
  name: (typeof packages)[number];
  /** What the demo shows that the package does or doesn't include. */
  note: { en: string; ms?: string };
};

/** What each package costs and includes, on Azlan's own site. */
export const packagesUrl = 'https://azlanngahmuda.vercel.app/pricing/';
export const contactUrl = 'https://azlanngahmuda.vercel.app/contact/';

export function packageLabel(name: PackageLabel['name'], lang: 'en' | 'ms' = 'en') {
  return lang === 'ms' ? `Pakej ${name}` : `${name} package`;
}

export const gallery = {
  name: 'Website Templates',
  description:
    'Five ready-to-brand website templates for Malaysian businesses, each with its own layout, theme and features. We make every effort to keep all demo menus and content halal and Muslim-friendly. Pick one to explore it.',
  /** The live deployment, used for absolute URLs (sitemap, share cards). */
  url: 'https://website-template-eta-rouge.vercel.app',
} as const;

export const templates: TemplateInfo[] = [
  {
    slug: 'corner-house',
    name: 'Corner House',
    kind: 'Neighbourhood cafe & bakery with more than one location',
    description:
      'A warm, editorial multi-page site for a cafe group: per-location pages, a filterable menu, events with private-event booking, and a points-based loyalty programme.',
    features: [
      'Separate pages for each location, with hours and maps',
      'Menu filters by location, dietary tag and search',
      'Events calendar and private-event booking via WhatsApp',
      'Loyalty programme with tiers and a member dashboard',
    ],
    categories: ['Cafe', 'Bakery'],
    package: {
      name: 'Ihsan',
      note: { en: 'Events are included. The loyalty points page is a sample and isn’t part of the package.' },
    },
    swatches: ['#F5F0E8', '#A3462A', '#8496A3', '#22262B'],
    fonts: 'Playfair Display & Lato',
    preview: '/previews/corner-house.jpg',
    pages: ['', '/about', '/cafes', '/menu', '/events', '/reservations', '/loyalty', '/contact'],
  },
  {
    slug: 'ember',
    name: 'Ember',
    kind: 'Specialty coffee roastery & late-night espresso bar',
    description:
      'A dark, bold, typographic site for a roastery: order ahead for pickup, a single-origin bean shop, and interactive brew guides.',
    features: [
      'Order ahead: build a drink, add to cart, get a pickup time',
      'Bean shop with roast levels and tasting notes',
      'Brew guides with a step-by-step timer',
      'Live “open now” status for late-night hours',
    ],
    categories: ['Cafe'],
    package: {
      name: 'Hasan',
      note: { en: 'Ordering isn’t included. Ihsan adds orders sent to your WhatsApp.' },
    },
    swatches: ['#14110F', '#F3EDE4', '#FF6A2B', '#B8A07A'],
    fonts: 'Anton, Space Grotesk & JetBrains Mono',
    preview: '/previews/ember.jpg',
    pages: ['', '/menu', '/beans', '/visit'],
  },
  {
    slug: 'sunny-side',
    name: 'Sunny Side',
    kind: 'Bright, playful brunch & dessert cafe',
    description:
      'A colourful, sticker-style single-location site built around a bento-grid home page, a build-your-own customiser and easy table booking.',
    features: [
      'Bento-grid home page with live “open now” tile',
      'Build-your-own pancake stack with a live price',
      'Menu with dietary filters and icon badges',
      'Table booking with party size and time slots',
    ],
    categories: ['Cafe'],
    package: {
      name: 'Hasan',
      note: { en: 'The build-your-own page is included only if you sell something similar.' },
    },
    swatches: ['#FFF8EC', '#FFD23F', '#FF6B57', '#2B2D42'],
    fonts: 'Fredoka & Nunito',
    preview: '/previews/sunny-side.jpg',
    pages: ['', '/menu', '/build', '/visit'],
  },
  {
    slug: 'anjung-telang',
    name: 'Anjung Telang',
    kind: 'A one-of-a-kind cafe with a site designed around it',
    description:
      'What a fully custom site looks like when it is finished. A blue timber house that cooks by the hour, in English and Malay. Scroll, and a drawing of the house is built around you until you reach the table. Guests book a seat from the plan of the house.',
    features: [
      'A house that builds itself as you scroll, with light that follows the time of day',
      'Table booking on a floor plan, with a calendar file',
      'Every page in English and Bahasa Melayu',
      'Journal, gallery, gatherings enquiry and a PDPA notice',
    ],
    categories: ['Cafe'],
    package: {
      name: 'Ahsan',
      note: {
        en: 'This is one example. An Ahsan site is designed around you.',
        ms: 'Ini satu contoh. Laman Ahsan direka mengikut anda.',
      },
    },
    swatches: ['#F3F5F1', '#232A6B', '#7B2D7E', '#2F6B4A'],
    fonts: 'Kufam & Gantari',
    preview: '/previews/anjung-telang.jpg',
    pages: ['', '/menu', '/book', '/gatherings', '/gallery', '/journal', '/story', '/visit', '/privacy', '/behind'],
  },
  {
    slug: 'tiga-tangkai',
    name: 'Tiga Tangkai',
    kind: 'A grower and miller that sells to other companies',
    description:
      'What a fully custom company site can look like. Pick rice, corn or pepper, and scrolling mills it from the stalk to the sack. Buyers check a specification, trace a lot and ask for a price, in English and Malay.',
    features: [
      'Home page where a crop is milled as you scroll',
      'Nine product grades with specifications and an enquiry form',
      'Lot tracing from the number printed on a sack',
      'Harvest calendar, estates map, news, careers and a PDPA notice',
    ],
    categories: ['Corporate'],
    field: 'Agriculture',
    package: {
      name: 'Ahsan',
      note: {
        en: 'This is one example. An Ahsan site is designed around you, and linking lot tracing to your own stock records is quoted separately.',
        ms: 'Ini satu contoh. Laman Ahsan direka mengikut anda, dan sambungan jejak lot kepada rekod stok anda disebut harga berasingan.',
      },
    },
    swatches: ['#187A56', '#3A64E2', '#C04A2C', '#F7BE2E'],
    fonts: 'Vollkorn & Asap',
    preview: '/previews/tiga-tangkai.jpg',
    pages: ['', '/crops', '/crops/padi', '/crops/jagung', '/crops/lada', '/estates', '/quality', '/trace', '/company', '/news', '/careers', '/enquire', '/privacy', '/behind'],
  },
];

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug);
}
