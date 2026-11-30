/**
 * The cafes in the business. Shown on /cafes, each cafe's own page
 * (/cafes/<id>), Visit Us, the home page and the footer, and used for the
 * structured data search engines read.
 *
 * TEMPLATE: two fictional venues, a bakery and a kitchen. Names, phones,
 * addresses, hours, copy and gallery are all demo content. Add or remove a
 * cafe by editing this list and the `CafeId` union below.
 */
import type { HoursEntry } from '@/templates/corner-house/lib/hours';
import { route } from '@/templates/corner-house/data/site';

export type CafeId = 'bakery' | 'kitchen';

/** Monday first. Both demo cafes rest on Mondays. */
function week(open: string, close: string): HoursEntry[] {
  return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) =>
    day === 'Monday' ? { day, open: null, close: null, note: 'Closed' } : { day, open, close },
  );
}

export type Cafe = {
  id: CafeId;
  name: string;
  /** Used on menu labels, e.g. "Kitchen only". */
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  /** One line under the name on the cafe's page. */
  tagline: string;
  /** Paragraphs for the cafe's page. */
  story: string[];
  /** Three short "what to expect" points. */
  highlights: { title: string; body: string }[];
  /** Photos for the gallery; the first is also the page's hero image. */
  gallery: { src: string; alt: string }[];
  /** `display` as people write it; `href` in international form for tel: links. */
  phone: { display: string; href: string };
  /** Opening hours, Monday first. The booking form's time slots follow these. */
  hours: HoursEntry[];
  address: {
    street: string[];
    area: string;
    postcode: string;
    city: string;
    state: string;
  };
};

export const cafes: Cafe[] = [
  {
    id: 'bakery',
    name: 'Corner House Bakery',
    shortName: 'Bakery',
    description:
      'Coffee, fresh pastries and an easy breakfast from early morning. Grab something on the way to work, or stay a while with a flat white and a cinnamon bun.',
    image: '/images/corner-house/bakery-1.svg',
    imageAlt: 'Croissants and a latte on a table',
    tagline: 'Good coffee and something fresh from the oven.',
    story: [
      'Corner House Bakery opens early. The first trays of croissants, buns and loaves come out of the oven before the doors open, and the coffee machine is warm by the time the first regulars arrive.',
      'Come in for a quick coffee and a pastry, a slice of cake in the afternoon, or a loaf to take home. There is a simple breakfast menu too, served until the kitchen next door takes over.',
    ],
    highlights: [
      { title: 'Baked every morning', body: 'Croissants, buns, cookies and loaves, made here each day.' },
      { title: 'Coffee done properly', body: 'Espresso drinks, filter coffee and teas, with plant milks on request.' },
      { title: 'The cake counter', body: 'Layer cakes, tarts and slices that change with the week.' },
    ],
    gallery: [
      { src: '/images/corner-house/bakery-1.svg', alt: 'Croissants and a latte on a table' },
      { src: '/images/corner-house/bakery-2.svg', alt: 'The pastry counter with rows of pastries and cakes' },
      { src: '/images/corner-house/bakery-3.svg', alt: 'A slice of layer cake on a plate' },
      { src: '/images/corner-house/bakery-4.svg', alt: 'A loaf of sourdough with a few slices cut' },
      { src: '/images/corner-house/bakery-5.svg', alt: 'A flat white and a cinnamon bun' },
      { src: '/images/corner-house/bakery-6.svg', alt: 'Cookies and muffins on a tray' },
    ],
    phone: { display: '03-0000 0001', href: '+60300000001' }, // placeholder
    hours: week('08:00', '19:00'),
    address: {
      street: ['1, Jalan Contoh'], // placeholder
      area: 'Old Town',
      postcode: '50000',
      city: 'Kuala Lumpur',
      state: 'Wilayah Persekutuan Kuala Lumpur',
    },
  },
  {
    id: 'kitchen',
    name: 'Corner House Kitchen',
    shortName: 'Kitchen',
    description:
      'Relaxed, all-day plates from lunchtime on: big breakfasts, bowls, sandwiches and pasta, with a full drinks list. Good for a quick lunch or a long catch-up.',
    image: '/images/corner-house/kitchen-1.svg',
    imageAlt: 'A breakfast plate with a cup of coffee',
    tagline: 'Generous plates and a table for everyone.',
    story: [
      'Corner House Kitchen is where we cook. Breakfast plates that run all day, fresh bowls and salads, sandwiches on good bread, a couple of pastas and a soup that changes with the season.',
      'The tables are big enough for friends, families and laptops alike, and the drinks list covers everything from coffee and tea to iced drinks and fresh juice.',
    ],
    highlights: [
      { title: 'All-day breakfast', body: 'Eggs, toast and the works, served until closing.' },
      { title: 'Fresh and filling', body: 'Grain bowls, salads, soups and sandwiches for lighter appetites.' },
      { title: 'Plenty to drink', body: 'Coffee, tea, iced drinks, sodas and fresh juice.' },
    ],
    gallery: [
      { src: '/images/corner-house/kitchen-1.svg', alt: 'A breakfast plate with a cup of coffee' },
      { src: '/images/corner-house/kitchen-2.svg', alt: 'A bowl of pasta' },
      { src: '/images/corner-house/kitchen-3.svg', alt: 'A grain bowl with vegetables' },
      { src: '/images/corner-house/kitchen-4.svg', alt: 'A sandwich with fries' },
      { src: '/images/corner-house/kitchen-5.svg', alt: 'A bowl of soup with bread' },
      { src: '/images/corner-house/kitchen-6.svg', alt: 'Iced drinks in tall glasses' },
    ],
    phone: { display: '03-0000 0002', href: '+60300000002' }, // placeholder
    hours: week('11:00', '19:00'),
    address: {
      street: ['2, Jalan Contoh'], // placeholder
      area: 'Old Town',
      postcode: '50000',
      city: 'Kuala Lumpur',
      state: 'Wilayah Persekutuan Kuala Lumpur',
    },
  },
];

export function getCafe(id: string) {
  return cafes.find((cafe) => cafe.id === id);
}

/** The cafe's own page. */
export function cafePath(cafe: Cafe) {
  return route(`/cafes/${cafe.id}`);
}

/** The address as display lines, e.g. for an <address> block. */
export function addressLines(cafe: Cafe) {
  const { street, area, postcode, city, state } = cafe.address;
  return [...street, area, `${postcode} ${city}`, state];
}

/** The address on one line. */
export function fullAddress(cafe: Cafe) {
  return addressLines(cafe).join(', ');
}

/** Google Maps search for the cafe — opens directions on a phone. */
export function mapLink(cafe: Cafe) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${cafe.name}, ${fullAddress(cafe)}`,
  )}`;
}

/** Embeddable Google Map centred on the cafe. */
export function mapEmbed(cafe: Cafe) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress(cafe))}&z=16&output=embed`;
}
