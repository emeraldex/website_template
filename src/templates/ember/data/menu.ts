/**
 * The bar menu, and the options a drink can be built with.
 *
 * TEMPLATE: demo menu and prices, pitched at Kuala Lumpur specialty-cafe
 * levels. Prices are in sen (1400 = RM 14.00) so the cart maths stays exact. An item's `options` lists the option groups it offers,
 * in the order the drink builder shows them.
 */

export type OptionChoice = { id: string; label: string; /** Added to the price, in sen. */ delta: number };

export type OptionGroup = {
  id: OptionGroupId;
  label: string;
  /** `single`: pick exactly one (a radio group). `multi`: any number (checkboxes). */
  type: 'single' | 'multi';
  choices: OptionChoice[];
  /** The pre-selected choice for a `single` group. */
  defaultChoice?: string;
};

export type OptionGroupId = 'size' | 'milk' | 'extras' | 'origin' | 'temp';

export const optionGroups: Record<OptionGroupId, OptionGroup> = {
  size: {
    id: 'size',
    label: 'Size',
    type: 'single',
    defaultChoice: 'regular',
    choices: [
      { id: 'small', label: 'Small · 6oz', delta: -100 },
      { id: 'regular', label: 'Regular · 8oz', delta: 0 },
      { id: 'large', label: 'Large · 12oz', delta: 200 },
    ],
  },
  milk: {
    id: 'milk',
    label: 'Milk',
    type: 'single',
    defaultChoice: 'full',
    choices: [
      { id: 'full', label: 'Full cream', delta: 0 },
      { id: 'skim', label: 'Skim', delta: 0 },
      { id: 'lactose-free', label: 'Lactose-free', delta: 100 },
      { id: 'oat', label: 'Oat', delta: 200 },
      { id: 'almond', label: 'Almond', delta: 200 },
    ],
  },
  extras: {
    id: 'extras',
    label: 'Extras',
    type: 'multi',
    choices: [
      { id: 'extra-shot', label: 'Extra shot', delta: 200 },
      { id: 'decaf', label: 'Make it decaf', delta: 100 },
      { id: 'vanilla', label: 'Vanilla bean syrup', delta: 200 },
    ],
  },
  temp: {
    id: 'temp',
    label: 'Serve',
    type: 'single',
    defaultChoice: 'hot',
    choices: [
      { id: 'hot', label: 'Hot', delta: 0 },
      { id: 'iced', label: 'Iced', delta: 100 },
    ],
  },
  origin: {
    id: 'origin',
    label: 'Single origin',
    type: 'single',
    defaultChoice: 'guji',
    choices: [
      { id: 'guji', label: 'Ethiopia · Guji', delta: 0 },
      { id: 'nyeri', label: 'Kenya · Nyeri', delta: 200 },
      { id: 'huila', label: 'Colombia · Huila', delta: 0 },
    ],
  },
};

export type MenuCategoryId = 'espresso' | 'slow' | 'after-dark' | 'counter';

export type MenuCategory = { id: MenuCategoryId; name: string; blurb: string; image: string; imageAlt: string };

export const menuCategories: MenuCategory[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    blurb: 'Night Shift blend on the main grinder; a guest single origin on the second.',
    image: '/images/ember/menu-espresso.svg',
    imageAlt: 'Illustration: an espresso cup on a saucer, glowing orange, on a black counter.',
  },
  {
    id: 'slow',
    name: 'Filter & slow',
    blurb: 'Brewed to order, weighed to the gram. Ask what’s on the pour-over today.',
    image: '/images/ember/menu-slow.svg',
    imageAlt: 'Illustration: a V60 dripper over a glass carafe with a gooseneck kettle beside it.',
  },
  {
    id: 'after-dark',
    name: 'After dark',
    blurb: 'Served all day, best after 9pm. No alcohol, plenty of character.',
    image: '/images/ember/menu-after-dark.svg',
    imageAlt: 'Illustration: a tall iced latte with a straw, coffee swirling into milk over ice, lit orange from behind.',
  },
  {
    id: 'counter',
    name: 'Counter',
    blurb: 'Baked down the road each morning, until they run out.',
    image: '/images/ember/menu-counter.svg',
    imageAlt: 'Illustration: canelés and a cookie on a small black plate.',
  },
];

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategoryId;
  /** Base price in cents, before options. */
  price: number;
  description: string;
  options: OptionGroupId[];
  tags?: ('vegan' | 'gluten-free' | 'house' | 'late')[];
};

export const menuItems: MenuItem[] = [
  // Espresso
  { id: 'espresso', name: 'Espresso', category: 'espresso', price: 1000, description: 'A double ristretto of Night Shift. Dark cherry, cocoa, a long finish.', options: ['extras'] },
  { id: 'long-black', name: 'Long black', category: 'espresso', price: 1100, description: 'Double shot over hot water, crema intact.', options: ['size', 'temp', 'extras'] },
  { id: 'flat-white', name: 'Flat white', category: 'espresso', price: 1400, description: 'Velvet-textured milk, thin and glossy, over a double shot.', options: ['size', 'milk', 'temp', 'extras'], tags: ['house'] },
  { id: 'latte', name: 'Latte', category: 'espresso', price: 1400, description: 'A little more milk, a little more foam.', options: ['size', 'milk', 'temp', 'extras'] },
  { id: 'cappuccino', name: 'Cappuccino', category: 'espresso', price: 1400, description: 'Deep foam, cocoa dusting on request.', options: ['size', 'milk', 'extras'] },
  { id: 'cortado', name: 'Cortado', category: 'espresso', price: 1300, description: 'Equal parts espresso and steamed milk, in a glass.', options: ['milk', 'extras'] },
  { id: 'gula-melaka', name: 'Gula Melaka latte', category: 'espresso', price: 1600, description: 'Palm-sugar syrup made in house, a double shot and silky milk. Best iced.', options: ['size', 'milk', 'temp', 'extras'], tags: ['house'] },
  { id: 'mocha', name: 'Mocha', category: 'espresso', price: 1600, description: '70% single-origin chocolate melted into a latte.', options: ['size', 'milk', 'temp', 'extras'] },

  // Filter & slow
  { id: 'batch', name: 'Batch brew', category: 'slow', price: 1500, description: 'Today’s filter roast, brewed in small batches every half hour.', options: ['size'] },
  { id: 'pour-over', name: 'Pour-over', category: 'slow', price: 1800, description: 'Your pick of the single origins, brewed on a V60 at the bar.', options: ['origin'], tags: ['house'] },
  { id: 'cold-brew', name: 'Cold brew', category: 'slow', price: 1500, description: '18-hour steep, served over a single clear ice cube.', options: ['milk'] },

  // After dark
  { id: 'espresso-tonic', name: 'Espresso tonic', category: 'after-dark', price: 1500, description: 'Sparkling tonic water over ice, orange peel, a double shot floated on top. Alcohol-free.', options: ['extras'], tags: ['late'] },
  { id: 'affogato', name: 'Affogato', category: 'after-dark', price: 1600, description: 'Vanilla bean gelato drowned in a double shot.', options: ['extras'], tags: ['late', 'gluten-free'] },
  { id: 'midnight', name: 'Midnight oat latte', category: 'after-dark', price: 1700, description: 'Iced oat latte with brown-butter syrup and sea salt.', options: ['extras'], tags: ['late', 'vegan'] },
  { id: 'hot-chocolate', name: 'Hot chocolate', category: 'after-dark', price: 1400, description: 'Single-origin 70% dark, steamed thick.', options: ['size', 'milk'] },

  // Counter
  { id: 'canele', name: 'Canelé', category: 'counter', price: 900, description: 'Burnt-caramel crust, custard middle, Madagascan vanilla bean.', options: [] },
  { id: 'cookie', name: 'Brown butter cookie', category: 'counter', price: 800, description: 'Dark chocolate, flaky salt, chewy centre.', options: [] },
  { id: 'cardamom-bun', name: 'Cardamom bun', category: 'counter', price: 1100, description: 'Knotted, glazed, warm by 8am.', options: [], tags: ['vegan'] },
  { id: 'basque', name: 'Burnt Basque cheesecake', category: 'counter', price: 1400, description: 'A thick slice with a scorched top.', options: [], tags: ['gluten-free'] },
  { id: 'toastie', name: 'Smoked chicken toastie', category: 'counter', price: 1800, description: 'Smoked chicken, cheddar and sourdough, mustard butter, pressed to order.', options: [] },
];

/** The "now brewing" ticker on the home page. TEMPLATE: what's on the bar today. */
export const nowBrewing = [
  'Ethiopia Guji “Wildflower” on V60',
  'Night Shift espresso on the main grinder',
  'Kenya Nyeri “Blackcurrant Hill” as the guest shot',
  'Cold brew: 18 hours, ready at 4pm',
  'Brazil Cerrado “Low Light” in the batch brewer',
  'Late nights: espresso tonics and affogato until 1am Fri & Sat',
];
