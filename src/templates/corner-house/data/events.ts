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
  kind: 'Tasting' | 'Workshop' | 'Celebration' | 'Seasonal Menu' | 'Live Music';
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
    spotsLeft: 4,
    pricePerPerson: 120,
    includes: ['Hands-on time on the espresso machine', 'All the coffee you can pour', 'A bag of our house beans to take home'],
  },
  {
    slug: 'weekend-baking-class',
    title: 'Weekend Baking Class',
    date: '2027-02-14',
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
    spotsLeft: 3,
    pricePerPerson: 145,
    includes: ['All ingredients and an apron', 'A box of buns to take home', 'Recipe card', 'Coffee or tea'],
  },
  {
    slug: 'birthday-party-package',
    title: 'Birthday Party Package',
    date: '2027-02-20',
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
    spotsLeft: 11,
    pricePerPerson: 60,
    includes: ['Two-hour reserved table', 'Table decorations and name cards', 'Six-inch celebration cake', 'A drink for every guest'],
  },
  {
    slug: 'spring-menu-launch',
    title: 'Spring Menu Launch',
    date: '2027-03-06',
    startTime: '10:00',
    endTime: '18:00',
    kind: 'Seasonal Menu',
    summary:
      'Our new seasonal menu arrives. Come early for a tasting plate of the new dishes and drinks before anyone else.',
    body: [
      'On the first Saturday of March, the menu changes for the new season.',
      'The tasting plate gives you small portions of three new dishes and a new drink, so you can find your favourite.',
      'No ticket is needed for the menu itself. The tasting plate is limited to forty servings.',
    ],
    image: '/images/corner-house/event-4.svg',
    capacity: 40,
    spotsLeft: 28,
    pricePerPerson: 50,
    includes: ['A tasting plate of three new dishes', 'One new seasonal drink', '10% off the new menu that day'],
  },
  {
    slug: 'acoustic-sunday',
    title: 'Acoustic Sunday',
    date: '2027-03-14',
    startTime: '15:00',
    endTime: '17:00',
    kind: 'Live Music',
    summary:
      'Local musicians play a relaxed acoustic set while you settle in with coffee and cake.',
    body: [
      'Nothing loud and nothing amplified: just a couple of local musicians, a cosy corner and a slow Sunday afternoon.',
      'Your ticket holds a table for two hours and includes a drink and a slice of cake each.',
      'The best seats go first, and anyone passing by is welcome at the counter.',
    ],
    image: '/images/corner-house/event-5.svg',
    capacity: 30,
    spotsLeft: 17,
    pricePerPerson: 45,
    includes: ['Reserved table for two hours', 'A slice of cake', 'A coffee, tea or soft drink'],
  },
  {
    slug: 'supper-club',
    title: 'Supper Club Night',
    date: '2027-04-03',
    startTime: '19:00',
    endTime: '21:30',
    kind: 'Tasting',
    summary:
      'One long table, a set menu of sharing plates and a room full of new friends. Our kitchen after hours.',
    body: [
      'Once a season we stay open late, push the tables together and cook a set menu just for the evening.',
      'Expect four courses of sharing plates, from small bites to dessert, with a welcome drink on arrival.',
      'Tell us about allergies or dietary needs when you book and the kitchen will plan around them.',
    ],
    image: '/images/corner-house/event-6.svg',
    capacity: 24,
    spotsLeft: 9,
    pricePerPerson: 150,
    includes: ['Four-course sharing menu', 'A welcome drink', 'Coffee or tea to finish'],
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
