/**
 * Reviews, FAQ and the marquee words.
 *
 * TEMPLATE: the reviews below are invented placeholders, not real customer
 * quotes. Replace them with real reviews (with permission) before launch, or
 * remove the reviews tile. Never publish made-up reviews as genuine.
 */
import { site } from '@/templates/sunny-side/data/site';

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
      'Always. We have high chairs, a kids menu with mini stacks and babyccinos, crayons at the counter and room for strollers. Tick "high chair needed" when you book and we will have one waiting.',
  },
  {
    // TEMPLATE: demo answer built from `site.halal`. Keep it only if it is
    // true for your kitchen. If you are halal-certified (e.g. by JAKIM), say
    // so here and show the real certificate at the counter.
    id: 'halal',
    question: 'Is your food halal?',
    answer: `${site.halal} Our chicken and beef bacon come from halal-certified suppliers, and our cakes, desserts and sauces are made without alcohol. Ask at the counter if you would like to see our suppliers' certificates.`,
  },
  {
    // TEMPLATE: demo answer. Replace with where your nearest surau or mosque
    // actually is, or say plainly if there is none nearby.
    id: 'surau',
    question: 'Is there a prayer room (surau)?',
    answer:
      'We do not have a prayer room inside the cafe, but there is a surau a short walk away. Ask us and we will point the way, and we are happy to hold your table while you pray.',
  },
  {
    id: 'pets',
    question: 'Can I bring my pet?',
    answer:
      'We are a pet-free cafe, inside and on the patio, so everyone can relax and eat comfortably. Assistance animals are always welcome.',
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
      'There is metered street parking along Jalan Contoh (pay with the council parking app) and a covered car park around the corner. Weekend mornings fill up fast, so a Grab drop-off is often easiest.',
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
  'Muslim-friendly',
  'Cake for breakfast',
  'Eggs every way',
];
