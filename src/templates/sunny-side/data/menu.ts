import type { ArtKey } from '@/templates/sunny-side/data/art';
import { CupSoda, Donut, Egg, EggFried, Flame, Nut, NutOff, Salad, Vegan, WheatOff, type LucideIcon } from 'lucide-react';
import { Pancakes } from '@/templates/sunny-side/components/ui/pancakes-icon';

/**
 * The menu: categories, items, dietary tags and the filters built on them.
 *
 * TEMPLATE: every dish, description and price here is demo content. Prices
 * are in `site.currency` (MYR), set at typical Klang Valley brunch-cafe
 * levels. Keep each item's `tags` honest: they drive the emoji badges and the
 * dietary filters guests rely on. Keep the menu halal: no pork or lard, no
 * alcohol (including in desserts and sauces), and no gelatine unless it is
 * certified halal. Meat such as the beef bacon and chicken must come from
 * halal-certified suppliers.
 */

export type DietTag = 'vegan' | 'vegetarian' | 'spicy' | 'nuts' | 'gluten-free';

/** Badge shown on a card. `label` is what screen readers hear alongside the emoji. */
export const dietTags: Record<DietTag, { icon: LucideIcon; label: string; short: string }> = {
  vegan: { icon: Vegan, label: 'Vegan', short: 'VG' },
  vegetarian: { icon: Egg, label: 'Vegetarian', short: 'V' },
  spicy: { icon: Flame, label: 'Spicy', short: 'Hot' },
  nuts: { icon: Nut, label: 'Contains nuts', short: 'Nuts' },
  'gluten-free': { icon: WheatOff, label: 'Gluten-free', short: 'GF' },
};

export type Sticker = 'new' | 'fave';

export const stickers: Record<Sticker, string> = {
  new: 'NEW!',
  fave: "Chef's fave",
};

export type CategoryId = 'stacks' | 'eggs' | 'bowls' | 'sweets' | 'drinks';

export type MenuCategory = { id: CategoryId; name: string; icon: LucideIcon; blurb: string };

export const menuCategories: MenuCategory[] = [
  { id: 'stacks', name: 'Pancakes & waffles', icon: Pancakes, blurb: 'Fluffy, golden and stacked high. Or build your own.' },
  { id: 'eggs', name: 'Eggs & savoury', icon: EggFried, blurb: 'Eggs every way, all day long.' },
  { id: 'bowls', name: 'Bowls & toasts', icon: Salad, blurb: 'Bright, fresh and loaded with good stuff.' },
  { id: 'sweets', name: 'Cakes & donuts', icon: Donut, blurb: 'From the dessert counter, baked this morning.' },
  { id: 'drinks', name: 'Drinks & shakes', icon: CupSoda, blurb: 'Coffee, iced things, shakes and juice.' },
];

export type MenuItem = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  tags: DietTag[];
  sticker?: Sticker;
  art: ArtKey;
};

export const menuItems: MenuItem[] = [
  // Pancakes & waffles
  {
    id: 'sunny-stack',
    name: 'The Sunny Stack',
    category: 'stacks',
    description: 'Three buttermilk pancakes, lemon curd, whipped butter, fresh blueberries and a jug of maple.',
    price: 26,
    tags: ['vegetarian'],
    sticker: 'fave',
    art: 'pancakes',
  },
  {
    id: 'matcha-cloud',
    name: 'Matcha Cloud Pancakes',
    category: 'stacks',
    description: 'Soufflé-style matcha pancakes with white-chocolate cream and strawberries.',
    price: 29,
    tags: ['vegetarian'],
    sticker: 'new',
    art: 'pancakes',
  },
  {
    id: 'choc-hazelnut-waffle',
    name: 'Choc-Hazelnut Waffle',
    category: 'stacks',
    description: 'Crisp Belgian waffle, chocolate-hazelnut spread, whipped cream and a strawberry on top.',
    price: 24,
    tags: ['vegetarian', 'nuts'],
    art: 'waffles',
  },
  {
    id: 'banana-pancakes',
    name: 'Vegan Banana Pancakes',
    category: 'stacks',
    description: 'Oat-milk banana pancakes with coconut yoghurt, berries and maple syrup.',
    price: 24,
    tags: ['vegan'],
    art: 'pancakes',
  },
  {
    id: 'hot-honey-waffle',
    name: 'Hot Honey Chicken Waffle',
    category: 'stacks',
    description: 'Buttermilk fried chicken on a waffle with chilli honey, slaw and pickles.',
    price: 28,
    tags: ['spicy'],
    art: 'waffles',
  },
  {
    id: 'pandan-stack',
    name: 'Pandan Gula Melaka Stack',
    category: 'stacks',
    description: 'Fluffy pandan pancakes with gula melaka syrup, toasted coconut and a scoop of coconut ice cream.',
    price: 27,
    tags: ['vegetarian'],
    sticker: 'new',
    art: 'pancakes',
  },

  // Eggs & savoury
  {
    id: 'sunny-side-up',
    name: 'The Sunny Side Up',
    category: 'eggs',
    description: 'Two fried eggs, thick sourdough toast, grilled chicken sausages and our tomato relish.',
    price: 22,
    tags: [],
    sticker: 'fave',
    art: 'eggPlate',
  },
  {
    id: 'shakshuka',
    name: 'Shakshuka Skillet',
    category: 'eggs',
    description: 'Eggs baked in smoky spiced tomato and pepper sauce, feta, herbs and grilled flatbread.',
    price: 26,
    tags: ['vegetarian', 'spicy'],
    art: 'shakshuka',
  },
  {
    id: 'breakfast-burrito',
    name: 'Breakfast Burrito',
    category: 'eggs',
    description: 'Scrambled eggs, black beans, cheddar, potato and chipotle salsa in a toasted tortilla.',
    price: 24,
    tags: ['vegetarian', 'spicy'],
    sticker: 'new',
    art: 'burrito',
  },
  {
    id: 'big-plate',
    name: 'The Big Plate (GF)',
    category: 'eggs',
    description: 'Eggs your way, beef bacon, chicken sausage, hash browns, mushrooms and spinach on gluten-free toast.',
    price: 32,
    tags: ['gluten-free'],
    art: 'eggPlate',
  },

  // Bowls & toasts
  {
    id: 'avocado-toast',
    name: 'Smashed Avocado Toast',
    category: 'bowls',
    description: 'Smashed avocado, lime, chilli flakes and seeds on sourdough. Add a poached egg for RM 3.50.',
    price: 22,
    tags: ['vegan'],
    art: 'avoToast',
  },
  {
    id: 'dragon-bowl',
    name: 'Pink Dragon Bowl',
    category: 'bowls',
    description: 'Dragonfruit and berry smoothie bowl with banana, kiwi and almond granola.',
    price: 22,
    tags: ['vegan', 'gluten-free', 'nuts'],
    sticker: 'new',
    art: 'smoothieBowl',
  },
  {
    id: 'sunshine-bowl',
    name: 'Sunshine Bowl',
    category: 'bowls',
    description: 'Mango and passionfruit smoothie bowl, coconut, banana and toasted seeds. No nuts.',
    price: 22,
    tags: ['vegan', 'gluten-free'],
    art: 'smoothieBowl',
  },

  // Cakes & donuts
  {
    id: 'funfetti-cake',
    name: 'Funfetti Party Cake',
    category: 'sweets',
    description: 'Vanilla sponge, buttercream and a lot of sprinkles. Every day is a birthday.',
    price: 16,
    tags: ['vegetarian'],
    sticker: 'fave',
    art: 'cakeSlice',
  },
  {
    id: 'donut-trio',
    name: 'Glazed Donut Trio',
    category: 'sweets',
    description: 'Strawberry, lemon and chocolate glazed donuts, made fresh each morning.',
    price: 18,
    tags: ['vegetarian'],
    sticker: 'new',
    art: 'donuts',
  },
  {
    id: 'pb-brownie',
    name: 'Peanut Butter Brownie',
    category: 'sweets',
    description: 'Fudgy, gluten-free and vegan, swirled with peanut butter and topped with peanuts.',
    price: 12,
    tags: ['vegan', 'gluten-free', 'nuts'],
    art: 'brownie',
  },

  // Drinks & shakes
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'drinks',
    description: 'Double shot, silky milk. Oat, soy and almond available.',
    price: 12,
    tags: ['vegetarian', 'gluten-free'],
    art: 'latte',
  },
  {
    id: 'strawberry-matcha',
    name: 'Iced Strawberry Matcha',
    category: 'drinks',
    description: 'Strawberry purée, milk and ceremonial matcha over ice. Very photogenic.',
    price: 16,
    tags: ['vegetarian', 'gluten-free'],
    sticker: 'new',
    art: 'icedMatcha',
  },
  {
    id: 'teh-tarik',
    name: 'Teh Tarik',
    category: 'drinks',
    description: 'Strong black tea pulled with condensed milk until frothy. Hot, or iced on a hot afternoon.',
    price: 10,
    tags: ['vegetarian', 'gluten-free'],
    art: 'latte',
  },
  {
    id: 'biscoff-shake',
    name: 'Biscoff Milkshake',
    category: 'drinks',
    description: 'Thick vanilla ice-cream shake, Biscoff spread and crumb, whipped cream and a cherry.',
    price: 18,
    tags: ['vegetarian'],
    sticker: 'fave',
    art: 'milkshake',
  },
  {
    id: 'sunrise-juice',
    name: 'Sunrise Juice',
    category: 'drinks',
    description: 'Fresh orange, carrot, ginger and a little turmeric.',
    price: 14,
    tags: ['vegan', 'gluten-free'],
    art: 'juice',
  },
  {
    id: 'babyccino',
    name: 'Babyccino',
    category: 'drinks',
    description: 'Frothy warm milk with a dusting of chocolate and a mini mochi on the side. For small people.',
    price: 5,
    tags: ['vegetarian', 'gluten-free'],
    art: 'latte',
  },
];

export type DietFilterId = 'vegan' | 'vegetarian' | 'gluten-free' | 'nut-free' | 'spicy';

/**
 * The dietary filters on the menu page. Selected filters combine with AND:
 * an item shows only if it passes every selected filter.
 */
export const dietFilters: { id: DietFilterId; icon: LucideIcon; label: string; test: (item: MenuItem) => boolean }[] = [
  { id: 'vegan', icon: Vegan, label: 'Vegan', test: (item) => item.tags.includes('vegan') },
  {
    id: 'vegetarian',
    icon: Egg,
    label: 'Vegetarian',
    // Everything vegan is vegetarian too.
    test: (item) => item.tags.includes('vegetarian') || item.tags.includes('vegan'),
  },
  { id: 'gluten-free', icon: WheatOff, label: 'Gluten-free', test: (item) => item.tags.includes('gluten-free') },
  { id: 'nut-free', icon: NutOff, label: 'No nuts', test: (item) => !item.tags.includes('nuts') },
  { id: 'spicy', icon: Flame, label: 'Spicy', test: (item) => item.tags.includes('spicy') },
];

/** Items in `category` (or all, for 'all') that pass every selected filter, in menu order. */
export function filterMenu(
  items: readonly MenuItem[],
  category: CategoryId | 'all',
  selected: readonly DietFilterId[],
): MenuItem[] {
  const tests = dietFilters.filter((f) => selected.includes(f.id)).map((f) => f.test);
  return items.filter(
    (item) => (category === 'all' || item.category === category) && tests.every((test) => test(item)),
  );
}

/** The dish on the home page's "today's special" tile. TEMPLATE: swap for your own. */
export const featuredSpecial = {
  itemId: 'matcha-cloud',
  headline: 'Matcha Cloud Pancakes',
  note: 'Wobbly, soufflé-style and only here while the matcha lasts.',
};
