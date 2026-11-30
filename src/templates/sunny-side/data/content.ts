/**
 * Reviews, FAQ and the marquee words.
 *
 * TEMPLATE: the reviews below are invented placeholders, not real customer
 * quotes. Replace them with real reviews (with permission) before launch, or
 * remove the reviews tile. Never publish made-up reviews as genuine.
 */

export type Review = { quote: string; name: string; context: string; stars: 1 | 2 | 3 | 4 | 5 };

export const reviews: Review[] = [
  {
    quote: 'The kids built their own pancake stacks and talked about it for a week. We will be back on Saturday.',
    name: 'Demo reviewer',
    context: 'Family of four',
    stars: 5,
  },
  {
    quote: 'Best iced strawberry matcha in the neighbourhood, and the patio is the sunniest spot on the street.',
    name: 'Demo reviewer',
    context: 'Weekend regular',
    stars: 5,
  },
  {
    quote: 'Booked a table for ten for a birthday brunch in two minutes. They even had two high chairs ready.',
    name: 'Demo reviewer',
    context: 'Birthday brunch',
    stars: 5,
  },
  {
    quote: 'Gluten-free buckwheat stack with salted caramel. Finally, pancakes I can actually eat.',
    name: 'Demo reviewer',
    context: 'Coeliac and happy',
    stars: 5,
  },
];

export type Faq = { id: string; question: string; answer: string };

export const faqs: Faq[] = [
  {
    id: 'kids',
    question: 'Are kids welcome?',
    answer:
      'Always. We have high chairs, a kids menu with mini stacks and babyccinos, crayons at the counter and room for prams. Tick "high chair needed" when you book and we will have one waiting.',
  },
  {
    id: 'dogs',
    question: 'Can I bring my dog?',
    answer:
      'Well-behaved dogs are very welcome on the patio, with a water bowl and a free puppuccino. Inside is for assistance dogs only.',
  },
  {
    id: 'wifi',
    question: 'Do you have Wi-Fi?',
    answer:
      'Yes, free Wi-Fi. The password is on the menu board. On weekends between 9am and 1pm we ask laptop users to keep it to an hour so everyone gets a table.',
  },
  {
    id: 'parking',
    question: 'Where can I park?',
    answer:
      'There is two-hour street parking on Sample Lane and a public car park around the corner. We have bike racks out front, and the tram stops a short walk away.',
  },
  {
    id: 'walk-ins',
    question: 'Do I need to book?',
    answer:
      'Walk-ins are welcome every day. Weekend mornings get busy, so booking is the easiest way to skip the queue, especially for groups and high chairs.',
  },
  {
    id: 'allergies',
    question: 'Can you handle allergies?',
    answer:
      'Tell us when you order. Our menu marks vegan, vegetarian, gluten-free and nut-containing dishes, but our kitchen handles nuts, gluten, dairy and eggs, so we cannot promise any dish is completely free of traces.',
  },
];

export const marqueeWords = [
  'Pancakes all day',
  'Build your own stack',
  'Smoothie bowls',
  'Iced matcha',
  'Kids welcome',
  'Dogs on the patio',
  'Cake for breakfast',
  'Eggs every way',
];
