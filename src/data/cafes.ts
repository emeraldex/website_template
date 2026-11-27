/**
 * The cafes in the business. Shown on /cafes, each cafe's own page
 * (/cafes/<id>), Visit Us, the home page and the footer, and used for the
 * structured data search engines read.
 *
 * TEMPLATE: two fictional venues. Names, phones, addresses, hours, copy and
 * gallery are all demo content. Add or remove a cafe by editing this list and
 * the `CafeId` union below.
 */
import type { HoursEntry } from '@/lib/hours';

export type CafeId = 'kitchen' | 'tearoom';

/** Monday first. Both demo cafes rest on Mondays. */
function week(open: string, close: string): HoursEntry[] {
  return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) =>
    day === 'Monday' ? { day, open: null, close: null, note: 'Closed' } : { day, open, close },
  );
}

export type Cafe = {
  id: CafeId;
  name: string;
  /** Used on menu labels, e.g. "Tea Room only". */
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
    id: 'kitchen',
    name: 'Willow Lane Kitchen',
    shortName: 'Kitchen',
    description:
      'Easy, all-day comfort food and a pot of something hot. Come for soups, pies, pasta and fish and chips, and stay for an iced soda or a matcha latte with friends.',
    image: '/images/kitchen-1.svg',
    imageAlt: 'A pot of tea poured into a floral cup',
    tagline: 'Hearty lunches and a long list of drinks.',
    story: [
      'Willow Lane Kitchen is where we go for a proper lunch. Lasagna straight from the oven, chicken pie under a golden crust, fish and chips with tartar sauce, and a bowl of stew on a rainy afternoon.',
      'There is always a teapot on the go, and a long list of drinks for anyone just popping in: loose-leaf teas, lattes, hot chocolate piled with marshmallows, matcha and iced sodas.',
    ],
    highlights: [
      { title: 'Hearty mains', body: 'Lasagna, pies, stew and fish and chips from our kitchen.' },
      { title: 'Lighter bites', body: 'Sandwiches, quiche, soup and garlic bread for smaller appetites.' },
      { title: 'Something to sip', body: 'Loose-leaf teas, coffee, matcha, hot chocolate and iced sodas.' },
    ],
    gallery: [
      { src: '/images/kitchen-1.svg', alt: 'A pot of tea poured into a floral cup' },
      { src: '/images/kitchen-2.svg', alt: 'A plate of fish and chips with a teapot behind' },
      { src: '/images/kitchen-3.svg', alt: 'A slice of lasagna with salad' },
      { src: '/images/kitchen-4.svg', alt: 'Hot chocolate topped with marshmallows' },
      { src: '/images/kitchen-5.svg', alt: 'A golden chicken pie with salad' },
      { src: '/images/kitchen-6.svg', alt: 'A bowl of stew with garlic bread' },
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
    id: 'tearoom',
    name: 'Willow Lane Tea Room',
    shortName: 'Tea Room',
    description:
      'Our English tea room, with mismatched teapots on the shelves. Settle in for warm scones with clotted cream, a slice of cake and a proper afternoon tea.',
    image: '/images/tearoom-1.svg',
    imageAlt: 'Cream tea: two scones with clotted cream and jam beside a teapot',
    tagline: 'Floral china and a cake counter worth the trip.',
    story: [
      'Willow Lane Tea Room is our English tea room: floral china, mismatched teapots on the shelves and a cake counter that is hard to walk past.',
      'Come for a cream tea of warm scones with clotted cream and jam, pick something from the cake counter, or settle in with a slice of honey cake. There is lunch too, like our herb carbonara.',
    ],
    highlights: [
      { title: 'Cream tea', body: 'Two homemade scones with clotted cream and jam, and a pot of tea.' },
      { title: 'The cake counter', body: 'Small cakes, pavlovas and whole cakes by the slice.' },
      { title: 'Afternoon tea', body: 'Tiers of sandwiches, scones and sweets. Ask us about the day’s set.' },
    ],
    gallery: [
      { src: '/images/tearoom-1.svg', alt: 'Cream tea: two scones with clotted cream and jam beside a teapot' },
      { src: '/images/tearoom-2.svg', alt: 'The cake counter with labelled cakes on tiered trays' },
      { src: '/images/tearoom-3.svg', alt: 'A layered honey cake with a slice served beside it' },
      { src: '/images/tearoom-4.svg', alt: 'Mini pavlovas topped with cream and berries' },
      { src: '/images/tearoom-5.svg', alt: 'A bowl of pasta with a pot of tea' },
      { src: '/images/tearoom-6.svg', alt: 'A three-tier afternoon tea stand' },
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
  return `/cafes/${cafe.id}`;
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
