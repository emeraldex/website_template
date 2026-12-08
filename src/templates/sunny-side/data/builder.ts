/**
 * Options and prices for the build-your-own pancake stack (/build).
 *
 * TEMPLATE: demo options and prices in `site.currency` (MYR). Every topping
 * here must be halal: the beef bacon and egg assume halal suppliers, and the
 * mochi stands in for marshmallows, which usually contain pork gelatine.
 * The colours only drive the live SVG preview; change them if you change what something is.
 * The price maths lives in lib/builder.ts and is covered by tests.
 */

export type BaseOption = {
  id: string;
  name: string;
  blurb: string;
  /** Added to the stack price. */
  surcharge: number;
  /** Pancake face and darker edge colour in the preview. */
  colour: string;
  edge: string;
  note?: string;
};

export type ToppingKind = 'berries' | 'banana' | 'cream' | 'sprinkles' | 'crumb' | 'coconut' | 'beef-bacon' | 'egg' | 'mochi';

export type AddOn = { id: string; name: string; price: number; isNew?: boolean };
export type Topping = AddOn & { kind: ToppingKind };
export type Sauce = Omit<AddOn, 'price'> & { colour: string };
export type Side = AddOn & { kind: 'none' | 'fruit' | 'hashbrown' | 'babyccino' | 'iced-latte' };

export const stackPricing = {
  /** Price of the smallest stack, in buttermilk. */
  basePrice: 22,
  minHeight: 2,
  maxHeight: 5,
  /** Each pancake above `minHeight`. */
  extraPancake: 3,
};

export const bases: BaseOption[] = [
  {
    id: 'buttermilk',
    name: 'Classic buttermilk',
    blurb: 'Golden, fluffy, the one that started it all.',
    surcharge: 0,
    colour: '#F6C26B',
    edge: '#C98A2E',
  },
  {
    id: 'matcha',
    name: 'Matcha',
    blurb: 'Earthy green tea, gently sweet.',
    surcharge: 2.5,
    colour: '#A8C66C',
    edge: '#6F8F3A',
  },
  {
    id: 'chocolate',
    name: 'Double chocolate',
    blurb: 'Cocoa batter with melty chocolate chips.',
    surcharge: 2,
    colour: '#8A5A3C',
    edge: '#5C3820',
  },
  {
    id: 'red-velvet',
    name: 'Red velvet',
    blurb: 'A hint of cocoa and a lot of pink.',
    surcharge: 2.5,
    colour: '#E2667A',
    edge: '#A8384C',
    note: 'NEW!',
  },
  {
    id: 'buckwheat',
    name: 'Buckwheat (gluten-free)',
    blurb: 'Nutty and naturally gluten-free.',
    surcharge: 3.5,
    colour: '#C9A27A',
    edge: '#8E6A45',
  },
];

/** Up to this many toppings per stack. */
export const MAX_TOPPINGS = 4;

export const toppings: Topping[] = [
  { id: 'berries', name: 'Mixed berries', price: 4.5, kind: 'berries' },
  { id: 'banana', name: 'Banana coins', price: 2.5, kind: 'banana' },
  { id: 'cream', name: 'Whipped cream', price: 3, kind: 'cream' },
  { id: 'sprinkles', name: 'Rainbow sprinkles', price: 2, kind: 'sprinkles' },
  { id: 'biscoff', name: 'Biscoff crumb', price: 3.5, kind: 'crumb', isNew: true },
  { id: 'coconut', name: 'Toasted coconut', price: 2.5, kind: 'coconut' },
  { id: 'mochi', name: 'Mini mochi', price: 4, kind: 'mochi' },
  { id: 'beef-bacon', name: 'Crispy beef bacon', price: 7.5, kind: 'beef-bacon' },
  { id: 'egg', name: 'Sunny-side egg', price: 3.5, kind: 'egg' },
];

/** Up to this many sauces. The first is included; each extra costs `extraSauce`. */
export const MAX_SAUCES = 2;
export const extraSauce = 2;

export const sauces: Sauce[] = [
  { id: 'maple', name: 'Maple syrup', colour: '#C7772A' },
  { id: 'fudge', name: 'Chocolate fudge', colour: '#5A3220' },
  { id: 'caramel', name: 'Salted caramel', colour: '#E0A030' },
  { id: 'berry', name: 'Berry coulis', colour: '#D23A5E' },
  { id: 'gula-melaka', name: 'Gula melaka syrup', colour: '#8A4B1F' },
];

export const sides: Side[] = [
  { id: 'none', name: 'No side', price: 0, kind: 'none' },
  { id: 'fruit', name: 'Fruit cup', price: 7, kind: 'fruit' },
  { id: 'hashbrown', name: 'Hash browns', price: 6, kind: 'hashbrown' },
  { id: 'babyccino', name: 'Babyccino', price: 5, kind: 'babyccino' },
  // Add-on price with a stack; the iced latte on its own costs more on the menu.
  { id: 'iced-latte', name: 'Iced latte', price: 8, kind: 'iced-latte' },
];

/** What a fresh builder starts with. */
export const defaultStack = {
  base: 'buttermilk',
  height: 3,
  toppings: ['berries', 'cream'],
  sauces: ['maple'],
  side: 'none',
};
