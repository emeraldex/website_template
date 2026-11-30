/**
 * The bean shop.
 *
 * TEMPLATE: demo coffees. Regions are real coffee regions; the lot names,
 * producers' details and prices are invented. Prices are in sen (ringgit cents). Each coffee
 * has a bag illustration at /images/ember/bean-<id>.svg (scripts/placeholders-ember.mjs).
 */

export type RoastLevel = 1 | 2 | 3 | 4 | 5;

/** The shop's roast filter groups each level into one of three bands. */
export type RoastBand = 'light' | 'medium' | 'dark';

export const roastLabels: Record<RoastLevel, string> = {
  1: 'Light',
  2: 'Medium-light',
  3: 'Medium',
  4: 'Medium-dark',
  5: 'Dark',
};

export function roastBand(level: RoastLevel): RoastBand {
  if (level <= 2) return 'light';
  if (level === 3) return 'medium';
  return 'dark';
}

export const roastBands: { id: RoastBand | 'all'; label: string }[] = [
  { id: 'all', label: 'All roasts' },
  { id: 'light', label: 'Light' },
  { id: 'medium', label: 'Medium' },
  { id: 'dark', label: 'Dark' },
];

export type Bean = {
  id: string;
  name: string;
  kind: 'Single origin' | 'Blend' | 'Decaf';
  origin: string;
  region: string;
  process: 'Washed' | 'Natural' | 'Honey' | 'Anaerobic natural' | 'Sugarcane EA decaf' | 'Mixed';
  variety: string;
  altitude: string;
  roast: RoastLevel;
  notes: string[];
  description: string;
  /** Recommended brew method, shown on the card. */
  bestFor: string;
  /** Price per bag, in sen (7200 = RM 72.00). */
  prices: { '250g': number; '1kg': number };
  image: string;
  imageAlt: string;
};

export const bagSizes = ['250g', '1kg'] as const;
export type BagSize = (typeof bagSizes)[number];

export const grindOptions = [
  { id: 'whole', label: 'Whole bean' },
  { id: 'espresso', label: 'Espresso' },
  { id: 'aeropress', label: 'AeroPress' },
  { id: 'filter', label: 'Filter / V60' },
  { id: 'french-press', label: 'French press' },
] as const;
export type GrindId = (typeof grindOptions)[number]['id'];

const bagAlt = (name: string, colour: string) =>
  `Illustration: a matte black coffee bag with a ${colour} label reading “${name}”.`;

export const beans: Bean[] = [
  {
    id: 'guji',
    name: 'Wildflower',
    kind: 'Single origin',
    origin: 'Ethiopia',
    region: 'Guji',
    process: 'Washed',
    variety: 'Heirloom',
    altitude: '2,100 m',
    roast: 1,
    notes: ['Jasmine', 'Bergamot', 'White peach'],
    description: 'Floral and tea-like. The one we reach for on the V60 at 11pm.',
    bestFor: 'Filter',
    prices: { '250g': 7200, '1kg': 24000 },
    image: '/images/ember/bean-guji.svg',
    imageAlt: bagAlt('Wildflower', 'pale gold'),
  },
  {
    id: 'nyeri',
    name: 'Blackcurrant Hill',
    kind: 'Single origin',
    origin: 'Kenya',
    region: 'Nyeri',
    process: 'Washed',
    variety: 'SL28, SL34',
    altitude: '1,850 m',
    roast: 2,
    notes: ['Blackcurrant', 'Pink grapefruit', 'Cane sugar'],
    description: 'Juicy and bright, with a savoury-sweet tomato-leaf edge.',
    bestFor: 'Filter or AeroPress',
    prices: { '250g': 8800, '1kg': 30000 },
    image: '/images/ember/bean-nyeri.svg',
    imageAlt: bagAlt('Blackcurrant Hill', 'deep purple'),
  },
  {
    id: 'huila',
    name: 'El Mirador',
    kind: 'Single origin',
    origin: 'Colombia',
    region: 'Huila',
    process: 'Honey',
    variety: 'Caturra, Castillo',
    altitude: '1,750 m',
    roast: 2,
    notes: ['Red apple', 'Caramel', 'Cacao nib'],
    description: 'Round and sweet. Good black, very good with milk.',
    bestFor: 'Filter or espresso',
    prices: { '250g': 6800, '1kg': 23000 },
    image: '/images/ember/bean-huila.svg',
    imageAlt: bagAlt('El Mirador', 'red'),
  },
  {
    id: 'huehue',
    name: 'Volcán',
    kind: 'Single origin',
    origin: 'Guatemala',
    region: 'Huehuetenango',
    process: 'Washed',
    variety: 'Bourbon, Caturra',
    altitude: '1,900 m',
    roast: 3,
    notes: ['Milk chocolate', 'Hazelnut', 'Blood orange'],
    description: 'Balanced, nutty, endlessly drinkable. A Sunday coffee.',
    bestFor: 'Espresso or French press',
    prices: { '250g': 6500, '1kg': 22000 },
    image: '/images/ember/bean-huehue.svg',
    imageAlt: bagAlt('Volcán', 'teal'),
  },
  {
    id: 'cerrado',
    name: 'Low Light',
    kind: 'Single origin',
    origin: 'Brazil',
    region: 'Cerrado Mineiro',
    process: 'Natural',
    variety: 'Yellow Catuaí',
    altitude: '1,150 m',
    roast: 4,
    notes: ['Roasted peanut', 'Dark chocolate', 'Molasses'],
    description: 'Heavy body, low acidity, built for milk and late nights.',
    bestFor: 'Espresso or French press',
    prices: { '250g': 5800, '1kg': 19500 },
    image: '/images/ember/bean-cerrado.svg',
    imageAlt: bagAlt('Low Light', 'brass'),
  },
  {
    id: 'night-shift',
    name: 'Night Shift',
    kind: 'Blend',
    origin: 'Brazil · Colombia · Ethiopia',
    region: 'House espresso',
    process: 'Mixed',
    variety: 'Seasonal components',
    altitude: '1,150–2,100 m',
    roast: 4,
    notes: ['Dark cherry', 'Cocoa', 'Brown sugar'],
    description: 'Our house espresso. Syrupy on its own, loud through milk.',
    bestFor: 'Espresso',
    prices: { '250g': 6000, '1kg': 20000 },
    image: '/images/ember/bean-night-shift.svg',
    imageAlt: bagAlt('Night Shift', 'ember orange'),
  },
  {
    id: 'furnace',
    name: 'Furnace',
    kind: 'Blend',
    origin: 'Brazil · Sumatra',
    region: 'Dark roast',
    process: 'Mixed',
    variety: 'Seasonal components',
    altitude: '1,100–1,500 m',
    roast: 5,
    notes: ['Bittersweet cocoa', 'Smoke', 'Toffee'],
    description: 'Our darkest roast, for moka pots and stovetop loyalists.',
    bestFor: 'Moka pot or French press',
    prices: { '250g': 5500, '1kg': 18500 },
    image: '/images/ember/bean-furnace.svg',
    imageAlt: bagAlt('Furnace', 'charcoal and orange'),
  },
  {
    id: 'afterglow',
    name: 'Afterglow',
    kind: 'Decaf',
    origin: 'Colombia',
    region: 'Tolima',
    process: 'Sugarcane EA decaf',
    variety: 'Castillo',
    altitude: '1,700 m',
    roast: 3,
    notes: ['Toffee', 'Stone fruit', 'Panela'],
    description: 'A decaf that tastes like coffee. For the 1am espresso.',
    bestFor: 'Espresso or filter',
    prices: { '250g': 6800, '1kg': 23000 },
    image: '/images/ember/bean-afterglow.svg',
    imageAlt: bagAlt('Afterglow', 'pink'),
  },
];

export function getBean(id: string) {
  return beans.find((bean) => bean.id === id);
}
