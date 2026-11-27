import type { CafeId } from '@/data/cafes';

/**
 * Private events at each cafe, shown on /events.
 *
 * TEMPLATE: every price, guest number, duration and service below is a
 * sample for layout only. Replace them with the owner's real packages before
 * relying on them — guests will read these as offers.
 */
export type EventPackage = {
  cafeId: CafeId;
  /** One or two sentences on what an event here feels like. */
  intro: string;
  /** Standard price per person, in MYR. */
  pricePerPax: number;
  minPax: number;
  maxPax: number;
  /** How long the booking runs, e.g. "3 hours". */
  duration: string;
  /** What the standard price includes. */
  services: string[];
  /** Available at extra cost. */
  extras: string[];
  gallery: { src: string; alt: string }[];
};

export const eventPackages: EventPackage[] = [
  {
    cafeId: 'kitchen',
    intro:
      'Birthdays, team lunches and family get-togethers over hearty plates. We set the tables, keep the teapots coming and look after the details.',
    pricePerPax: 45, // placeholder
    minPax: 10, // placeholder
    maxPax: 30, // placeholder
    duration: '3 hours', // placeholder
    services: [
      'Reserved tables for your group',
      'Set lunch: soup, a main and a drink each',
      'Free-flow tea and coffee',
      'Simple table decoration',
      'A host from our team throughout',
    ],
    extras: ['Celebration cake', 'Extra mains or sharing platters', 'Iced soda jugs'],
    gallery: [
      { src: '/images/kitchen-1.svg', alt: 'A pot of tea poured into a floral cup' },
      { src: '/images/kitchen-2.svg', alt: 'A plate of fish and chips with a teapot behind' },
      { src: '/images/kitchen-3.svg', alt: 'A slice of lasagna with salad' },
      { src: '/images/kitchen-4.svg', alt: 'Hot chocolate topped with marshmallows' },
      { src: '/images/kitchen-5.svg', alt: 'A golden chicken pie with salad' },
      { src: '/images/kitchen-6.svg', alt: 'A bowl of stew with garlic bread' },
    ],
  },
  {
    cafeId: 'tearoom',
    intro:
      'Bridal showers, birthdays and quiet celebrations around a proper afternoon tea, with floral china and cakes from our counter.',
    pricePerPax: 65, // placeholder
    minPax: 8, // placeholder
    maxPax: 20, // placeholder
    duration: '2½ hours', // placeholder
    services: [
      'Reserved tables for your group',
      'Three-tier afternoon tea for each guest',
      'Free-flow loose-leaf tea',
      'Floral china and table setting',
      'A host from our team throughout',
    ],
    extras: ['Whole cake from our counter', 'Personalised cake message', 'Mini pavlovas for the table'],
    gallery: [
      { src: '/images/tearoom-1.svg', alt: 'Cream tea: two scones with clotted cream and jam beside a teapot' },
      { src: '/images/tearoom-2.svg', alt: 'The cake counter with labelled cakes on tiered trays' },
      { src: '/images/tearoom-3.svg', alt: 'A layered honey cake with a slice served beside it' },
      { src: '/images/tearoom-4.svg', alt: 'Mini pavlovas topped with cream and berries' },
      { src: '/images/tearoom-5.svg', alt: 'A bowl of pasta with a pot of tea' },
      { src: '/images/tearoom-6.svg', alt: 'A three-tier afternoon tea stand' },
    ],
  },
];
