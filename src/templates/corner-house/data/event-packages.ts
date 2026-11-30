import { getCafe, type CafeId } from '@/templates/corner-house/data/cafes';

/** A package shows the same photos as its cafe's page. */
const galleryOf = (id: CafeId) => getCafe(id)?.gallery ?? [];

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
    cafeId: 'bakery',
    intro:
      'Birthdays, baby showers and coffee mornings with pastries, cake and good coffee. We set the tables, keep the drinks coming and look after the details.',
    pricePerPax: 40, // placeholder
    minPax: 8, // placeholder
    maxPax: 20, // placeholder
    duration: '2 hours', // placeholder
    services: [
      'Reserved tables for your group',
      'A pastry and sandwich platter to share',
      'Free-flow coffee and tea',
      'Simple table decoration',
      'A host from our team throughout',
    ],
    extras: ['Celebration cake from our counter', 'Personalised cake message', 'Take-home boxes of cookies'],
    gallery: galleryOf('bakery'),
  },
  {
    cafeId: 'kitchen',
    intro:
      'Team lunches, birthdays and family get-togethers over generous plates. Tell us about your group and we will plan the menu with you.',
    pricePerPax: 55, // placeholder
    minPax: 10, // placeholder
    maxPax: 30, // placeholder
    duration: '3 hours', // placeholder
    services: [
      'Reserved tables for your group',
      'Set menu: a starter, a main and a drink each',
      'Free-flow coffee, tea and iced water',
      'Simple table decoration',
      'A host from our team throughout',
    ],
    extras: ['Celebration cake', 'Extra sharing platters', 'Jugs of iced drinks or juice'],
    gallery: galleryOf('kitchen'),
  },
];
