/**
 * Upcoming events — TEMPLATE demo content: titles, dates, prices and copy are
 * invented. Dates are fixed ISO strings so the calendar renders the same
 * on every build; a CMS would supply these verbatim.
 */
export type CafeEvent = {
  slug: string;
  title: string;
  /** Local date, YYYY-MM-DD. */
  date: string;
  startTime: string;
  endTime: string;
  kind: 'Afternoon Tea' | 'Workshop' | 'Celebration' | 'Seasonal Menu' | 'Live & Cosy';
  summary: string;
  body: string[];
  image: string;
  capacity: number;
  spotsLeft: number;
  pricePerPerson: number;
  includes: string[];
};

export const events: CafeEvent[] = [
  {
    slug: 'rose-garden-afternoon-tea',
    title: 'Rose Garden Afternoon Tea',
    date: '2027-02-06',
    startTime: '14:00',
    endTime: '16:30',
    kind: 'Afternoon Tea',
    summary:
      'Our three-tier stand goes pink for a fortnight in February: rose scones, lychee éclairs and a pot of first-flush darjeeling.',
    body: [
      'Every February we clear the top shelf, bring out the rose-patterned china and let the pastry kitchen run a little romantic.',
      'You will be seated for two and a half unhurried hours with a three-tier stand, endless tea top-ups and a small posy to take home.',
      'Vegetarian stands are ready by default; tell us about allergies when you book and the kitchen will plan around them.',
    ],
    image: '/images/event-1.svg',
    capacity: 24,
    spotsLeft: 6,
    pricePerPerson: 88,
    includes: ['Three-tier stand for one', 'Bottomless pot of tea', 'A rose posy to take home'],
  },
  {
    slug: 'scone-making-morning',
    title: 'Scone-Making Morning with Aunty Mei',
    date: '2027-02-14',
    startTime: '09:30',
    endTime: '12:00',
    kind: 'Workshop',
    summary:
      'Flour on your apron, buttermilk on your hands. Learn the house scone recipe from the baker who has made them since day one.',
    body: [
      'Aunty Mei has baked our scones every morning since 2014, and she has strong opinions about over-kneading.',
      'You will mix, cut and bake your own batch, then eat two warm with clotted cream while the rest go home in a box.',
      'Aprons, ingredients and a printed recipe card are all provided. Suitable for ages 12 and up.',
    ],
    image: '/images/event-2.svg',
    capacity: 12,
    spotsLeft: 3,
    pricePerPerson: 145,
    includes: ['All ingredients & apron', 'A box of six scones to take home', 'Recipe card', 'Pot of tea'],
  },
  {
    slug: 'birthday-teapot-package',
    title: 'The Teapot Birthday Package',
    date: '2027-02-20',
    startTime: '11:00',
    endTime: '20:00',
    kind: 'Celebration',
    summary:
      'A reserved corner, a cake of your choosing, floral styling and a candle we will absolutely sing beside.',
    body: [
      'Book any slot on this date and the back corner — the one with the window and the yellow teapots — becomes yours for two hours.',
      'We handle the styling: dried florals, mismatched china, a hand-lettered name card and a cake stand ready for your cake, or ours.',
      'For parties of eight or more, tell us in the notes and we will hold the whole nook.',
    ],
    image: '/images/event-3.svg',
    capacity: 20,
    spotsLeft: 11,
    pricePerPerson: 68,
    includes: ['Two-hour reserved corner', 'Floral styling & name cards', 'Six-inch cake', 'Photos by our team'],
  },
  {
    slug: 'spiced-tea-menu-launch',
    title: 'Spiced Tea Menu Launch',
    date: '2027-03-06',
    startTime: '10:00',
    endTime: '18:00',
    kind: 'Seasonal Menu',
    summary:
      'Chai-poached pear, brown butter madeleines and a spiced milk tea that tastes like a cardigan feels.',
    body: [
      'On the first Saturday of March, the whole menu shifts a shade warmer for the new season.',
      'Come early for the tasting flight: three spiced teas, three small bites, one very content afternoon.',
      'No ticket required for the menu itself — the flight is limited to forty servings.',
    ],
    image: '/images/event-4.svg',
    capacity: 40,
    spotsLeft: 28,
    pricePerPerson: 55,
    includes: ['Three-tea tasting flight', 'Three seasonal bites', '10% off the new menu that day'],
  },
  {
    slug: 'sunday-string-quartet',
    title: 'Sunday Strings & Scones',
    date: '2027-03-14',
    startTime: '15:00',
    endTime: '17:00',
    kind: 'Live & Cosy',
    summary:
      'A student quartet from the conservatory plays softly by the window while the trolley goes round twice.',
    body: [
      'Nothing loud, nothing amplified — just four musicians, the afternoon light and the clink of cups.',
      'Your ticket holds a table for two hours and includes a scone and a pot of tea each.',
      'Seats by the window go first; the standing counter is free to anyone passing by.',
    ],
    image: '/images/event-5.svg',
    capacity: 30,
    spotsLeft: 17,
    pricePerPerson: 62,
    includes: ['Reserved table for two hours', 'Scone & clotted cream', 'Pot of tea'],
  },
  {
    slug: 'teapot-painting-evening',
    title: 'Paint-Your-Own Teapot Evening',
    date: '2027-04-03',
    startTime: '18:30',
    endTime: '21:00',
    kind: 'Workshop',
    summary:
      'Ceramic paints, a blank white teapot and a glass of elderflower fizz. Yours goes on our shelf for a month before it goes home.',
    body: [
      'Every teapot on our shelves has a story. On this evening, one of them becomes yours.',
      'We will fire your finished pot and display it in the cafe for four weeks — then it is yours to collect and pour from.',
      'All materials, one drink and a lot of gentle encouragement included.',
    ],
    image: '/images/event-6.svg',
    capacity: 16,
    spotsLeft: 9,
    pricePerPerson: 168,
    includes: ['Blank ceramic teapot & paints', 'Firing & one month on our shelf', 'Elderflower fizz', 'Cheese board to share'],
  },
];

export function getEvent(slug: string) {
  return events.find((event) => event.slug === slug);
}

/** Events on or after `today` (ISO date, cafe time), soonest first. */
export function upcomingEvents(today: string) {
  return [...events]
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** True once the event's day has gone by in the cafe's timezone. */
export function isPastEvent(event: CafeEvent, today: string) {
  return event.date < today;
}
