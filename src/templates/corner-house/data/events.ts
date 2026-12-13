/**
 * Upcoming events — TEMPLATE demo content: titles, dates, prices and copy are
 * invented. The Ramadan and Hari Raya dates are estimates for 2027: confirm
 * them against the official announcement before publishing. Dates are fixed
 * ISO strings so the calendar renders the same on every build; a CMS would
 * supply these verbatim.
 */
export type CafeEvent = {
  slug: string;
  title: string;
  /** Local date, YYYY-MM-DD. */
  date: string;
  startTime: string;
  endTime: string;
  kind: 'Tasting' | 'Workshop' | 'Celebration' | 'Seasonal Menu' | 'Nasyid & Poetry';
  summary: string;
  body: string[];
  image: string;
  capacity: number;
  /**
   * Seats still free. Leave it out unless a booking system keeps it up to date:
   * a fixed number would keep telling guests that places are running out when
   * they are not. Without it, the pages show the event's capacity instead.
   */
  spotsLeft?: number;
  pricePerPerson: number;
  includes: string[];
};

export const events: CafeEvent[] = [
  {
    slug: 'latte-art-workshop',
    title: 'Latte Art Workshop',
    date: '2027-02-06',
    startTime: '10:00',
    endTime: '12:00',
    kind: 'Workshop',
    summary:
      'Learn to steam milk properly and pour your first hearts and rosettas, with our baristas at your elbow.',
    body: [
      'Our baristas take you behind the counter for two hands-on hours on the espresso machine.',
      'You will learn how to dial in a shot, steam silky milk and pour the basic patterns, with plenty of cups to practise on.',
      'All equipment is provided. Suitable for complete beginners and home baristas alike.',
    ],
    image: '/images/corner-house/event-1.svg',
    capacity: 10,
    pricePerPerson: 120,
    includes: ['Hands-on time on the espresso machine', 'All the coffee you can pour', 'A bag of our house beans to take home'],
  },
  {
    slug: 'ramadan-iftar-long-table',
    title: 'Ramadan Iftar Long Table',
    date: '2027-02-20',
    startTime: '19:00',
    endTime: '21:30',
    kind: 'Seasonal Menu',
    summary:
      'Break your fast with us at one long table: dates and air bandung at Maghrib, then a shared iftar spread from our kitchen.',
    body: [
      'During Ramadan we set one long table in the kitchen and serve iftar together, just as the call to Maghrib sounds.',
      'We start with dates, soup and cold air bandung, then bring out sharing plates of rice, grilled chicken, vegetables and something sweet to finish.',
      'Nothing on our menu has pork or alcohol, and our meat comes from halal-certified suppliers. There is space nearby to pray before the main course; ask our team and we will point the way.',
    ],
    image: '/images/corner-house/event-6.svg',
    capacity: 30,
    pricePerPerson: 68,
    includes: ['Dates, soup and air bandung to break the fast', 'Shared iftar spread', 'Dessert and teh tarik'],
  },
  {
    slug: 'hari-raya-open-house',
    title: 'Hari Raya Open House',
    date: '2027-03-13',
    startTime: '11:00',
    endTime: '17:00',
    kind: 'Seasonal Menu',
    summary:
      'Selamat Hari Raya! Join our open house for festive favourites, kuih raya and plenty of teh tarik, with the whole family welcome.',
    body: [
      'Hari Raya is about open doors, so for one Saturday after Raya we open ours to everyone.',
      'Expect festive dishes alongside our usual bakes, a table of kuih raya and cookies, and a corner for the kids.',
      'Your ticket covers the buffet and drinks. Children under six eat free.',
    ],
    image: '/images/corner-house/event-4.svg',
    capacity: 40,
    pricePerPerson: 45,
    includes: ['Festive buffet', 'Kuih raya and cookies', 'Teh tarik, coffee and cold drinks', 'Free for children under six'],
  },
  {
    slug: 'nasyid-poetry-afternoon',
    title: 'Nasyid & Poetry Afternoon',
    date: '2027-03-14',
    startTime: '15:00',
    endTime: '17:00',
    kind: 'Nasyid & Poetry',
    summary:
      'Voices only: a local nasyid group and an open mic for sajak and pantun while you settle in with coffee and cake.',
    body: [
      'A slow Sunday afternoon of voices and words. A local nasyid group sings unaccompanied, with no instruments, and the open mic is yours for a sajak or a pantun.',
      'Your ticket holds a table for two hours and includes a drink and a slice of cake each.',
      'We pause for Asar, and anyone passing by is welcome at the counter.',
    ],
    image: '/images/corner-house/event-5.svg',
    capacity: 30,
    pricePerPerson: 45,
    includes: ['Reserved table for two hours', 'A slice of cake', 'A coffee, tea or soft drink'],
  },
  {
    slug: 'birthday-party-package',
    title: 'Birthday Party Package',
    date: '2027-03-27',
    startTime: '11:00',
    endTime: '19:00',
    kind: 'Celebration',
    summary:
      'A reserved table, a cake of your choosing and simple decorations. Book any slot on this date and we take care of the rest.',
    body: [
      'Book any two-hour slot on this date and a reserved table becomes yours for the celebration.',
      'We handle the setting: table decorations, name cards and a cake from our counter, or bring your own.',
      'For parties of eight or more, tell us in the notes and we will set aside a larger area.',
    ],
    image: '/images/corner-house/event-3.svg',
    capacity: 20,
    pricePerPerson: 60,
    includes: ['Two-hour reserved table', 'Table decorations and name cards', 'Six-inch celebration cake', 'A drink for every guest'],
  },
  {
    slug: 'weekend-baking-class',
    title: 'Weekend Baking Class',
    date: '2027-04-10',
    startTime: '09:30',
    endTime: '12:30',
    kind: 'Workshop',
    summary:
      'Flour on your apron and butter on your hands. Learn to make our cinnamon buns from scratch with the bakery team.',
    body: [
      'Our bakers walk you through the whole process, from mixing and proving the dough to rolling, shaping and baking.',
      'You will bake your own tray to share at the end of the class, and take the rest home in a box.',
      'Aprons, ingredients and a printed recipe card are all provided. Suitable for ages 12 and up.',
    ],
    image: '/images/corner-house/event-2.svg',
    capacity: 12,
    pricePerPerson: 145,
    includes: ['All ingredients and an apron', 'A box of buns to take home', 'Recipe card', 'Coffee or tea'],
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

/** The seats line for an event: what is left when a real count is kept, otherwise its capacity. */
export function seatsLabel(event: CafeEvent): string {
  return event.spotsLeft === undefined
    ? `Up to ${event.capacity} guests`
    : `${event.spotsLeft} of ${event.capacity} seats left`;
}
