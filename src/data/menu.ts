/**
 * The menu — TEMPLATE demo content: a short sample menu for the fictional
 * Willow Lane. Replace the categories and items with the real card.
 *
 * Shaped like a CMS response so components never hard-code content — replace
 * these exports with a fetch when the CMS lands. Prices are in `site.currency`.
 * A price of 0 shows as "price on request".
 */

import { cafes, type CafeId } from '@/data/cafes';
import { site } from '@/data/site';

export type MenuTag = 'recommended' | 'vegetarian' | 'chicken' | 'beef' | 'seafood' | 'spicy';

export const tagLabels: Record<MenuTag, string> = {
  recommended: `${site.name} pick`,
  vegetarian: 'Vegetarian',
  chicken: 'Chicken',
  beef: 'Beef',
  seafood: 'Fish & seafood',
  spicy: 'Spicy',
};

export type CategoryId =
  | 'tea'
  | 'coffee'
  | 'chocolate'
  | 'matcha'
  | 'soda'
  | 'soup'
  | 'snacks'
  | 'sandwiches'
  | 'mains'
  | 'sides'
  | 'sweets';

export type MenuCategory = {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
};

export type MenuItem = {
  id: string;
  name: string;
  /** Short description; optional. */
  description?: string;
  price: number;
  category: CategoryId;
  tags: MenuTag[];
  image: string;
  /** Extra detail shown in the item modal. */
  note?: string;
  featured?: boolean;
  /**
   * The cafes that serve this item. Leave it out when both cafes do; set it
   * only for items served at one, e.g. `availableAt: ['tearoom']`.
   */
  availableAt?: CafeId[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'tea',
    name: 'Tea',
    blurb: 'Loose-leaf blends, hot by the pot or over ice.',
    image: '/images/menu-tea.svg',
  },
  {
    id: 'coffee',
    name: 'Coffee',
    blurb: 'Pulled at the counter. Oat milk on request.',
    image: '/images/menu-coffee.svg',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    blurb: 'Thick, warm and unhurried.',
    image: '/images/menu-chocolate.svg',
  },
  {
    id: 'matcha',
    name: 'Matcha',
    blurb: 'Whisked to order, from grassy to honey-sweet.',
    image: '/images/menu-matcha.svg',
  },
  {
    id: 'soda',
    name: 'Iced Soda',
    blurb: 'Long, cold and fruit-forward.',
    image: '/images/menu-soda.svg',
  },
  {
    id: 'soup',
    name: 'Soup',
    blurb: 'A warm bowl and garlic bread. Comfort, plainly.',
    image: '/images/menu-soup.svg',
  },
  {
    id: 'snacks',
    name: 'Snacks, Bread & Pies',
    blurb: 'Homemade pastry, and something to pick at.',
    image: '/images/menu-snacks.svg',
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    blurb: 'On homemade wholemeal, with green salad and chips.',
    image: '/images/menu-sandwiches.svg',
  },
  {
    id: 'mains',
    name: 'Mains',
    blurb: 'Pasta, pies and platters — the heart of the kitchen.',
    image: '/images/menu-mains.svg',
  },
  {
    id: 'sides',
    name: 'Sides',
    blurb: 'The small things that finish a table.',
    image: '/images/menu-sides.svg',
  },
  {
    id: 'sweets',
    name: 'Cakes, Cream Tea & Afternoon Tea',
    blurb: 'From the cake counter, and the three-tier stand.',
    image: '/images/menu-sweets.svg',
  },
];

export const menuItems: MenuItem[] = [
  // --------------------------------------------------------- tea
  {
    id: 'tea-english-breakfast',
    name: 'English Breakfast',
    description: 'A rich, smooth black tea that holds its own all day.',
    price: 12,
    category: 'tea',
    tags: [],
    image: '/images/menu-tea.svg',
  },
  {
    id: 'tea-earl-grey',
    name: 'Earl Grey',
    description: 'Black tea scented with bergamot. The classic.',
    price: 12,
    category: 'tea',
    tags: [],
    image: '/images/menu-tea.svg',
  },
  {
    id: 'tea-rose',
    name: 'English Rose',
    description: 'Black tea with rose petals. Made for scones and jam.',
    price: 13,
    category: 'tea',
    tags: ['recommended'],
    image: '/images/menu-tea.svg',
  },
  {
    id: 'tea-peppermint',
    name: 'Peppermint',
    description: 'Cool, clean and caffeine-free.',
    price: 13,
    category: 'tea',
    tags: [],
    image: '/images/menu-tea.svg',
  },
  // ------------------------------------------------------ coffee
  {
    id: 'coffee-latte',
    name: 'Latte',
    description: 'Double shot, steamed milk.',
    price: 13,
    category: 'coffee',
    tags: [],
    image: '/images/menu-coffee.svg',
  },
  {
    id: 'coffee-flat-white',
    name: 'Flat White',
    description: 'Stronger and smaller, with velvety milk.',
    price: 12,
    category: 'coffee',
    tags: [],
    image: '/images/menu-coffee.svg',
  },
  {
    id: 'coffee-rose-latte',
    name: 'Rose Latte',
    description: 'A latte with a little rose syrup and dried petals.',
    price: 15,
    category: 'coffee',
    tags: ['recommended'],
    image: '/images/menu-coffee.svg',
    featured: true,
  },
  // --------------------------------------------------- chocolate
  {
    id: 'choc-classic',
    name: 'Hot Chocolate',
    description: 'Proper melted chocolate, not powder.',
    price: 14,
    category: 'chocolate',
    tags: [],
    image: '/images/menu-chocolate.svg',
  },
  {
    id: 'choc-marshmallow',
    name: 'Marshmallow Hot Chocolate',
    description: 'Piled high with toasted marshmallows.',
    price: 16,
    category: 'chocolate',
    tags: ['recommended'],
    image: '/images/menu-chocolate.svg',
  },
  // ------------------------------------------------------ matcha
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    description: 'Ceremonial-grade matcha with steamed milk.',
    price: 15,
    category: 'matcha',
    tags: [],
    image: '/images/menu-matcha.svg',
  },
  {
    id: 'matcha-honey',
    name: 'Honey Matcha',
    description: 'Matcha with a spoon of wildflower honey, hot or iced.',
    price: 16,
    category: 'matcha',
    tags: ['recommended'],
    image: '/images/menu-matcha.svg',
    featured: true,
  },
  // -------------------------------------------------------- soda
  {
    id: 'soda-lychee',
    name: 'Lychee Rose Soda',
    description: 'Lychee, rose and sparkling water over ice.',
    price: 12,
    category: 'soda',
    tags: [],
    image: '/images/menu-soda.svg',
  },
  {
    id: 'soda-passionfruit',
    name: 'Passionfruit Soda',
    description: 'Tart, bright and very cold.',
    price: 12,
    category: 'soda',
    tags: [],
    image: '/images/menu-soda.svg',
  },
  // -------------------------------------------------------- soup
  {
    id: 'soup-mushroom',
    name: 'Mushroom Soup',
    description: 'Creamy wild mushroom with garlic bread.',
    price: 16,
    category: 'soup',
    tags: ['vegetarian'],
    image: '/images/menu-soup.svg',
  },
  {
    id: 'soup-tomato',
    name: 'Roast Tomato Soup',
    description: 'Slow-roasted tomatoes and basil, with garlic bread.',
    price: 15,
    category: 'soup',
    tags: ['vegetarian'],
    image: '/images/menu-soup.svg',
  },
  // ------------------------------------------------------ snacks
  {
    id: 'snack-scones',
    name: 'Two Scones',
    description: 'Plain or fruit, with butter and jam.',
    price: 12,
    category: 'snacks',
    tags: ['vegetarian'],
    image: '/images/menu-snacks.svg',
  },
  {
    id: 'snack-quiche',
    name: 'Mushroom Quiche',
    description: 'Homemade pastry, salad and crisps.',
    price: 18,
    category: 'snacks',
    tags: ['vegetarian'],
    image: '/images/menu-snacks.svg',
  },
  {
    id: 'snack-chicken-pie',
    name: 'Chicken Pie',
    description: 'Under a golden crust, with salad and crisps.',
    price: 22,
    category: 'snacks',
    tags: ['chicken', 'recommended'],
    image: '/images/menu-snacks.svg',
    featured: true,
  },
  // -------------------------------------------------- sandwiches
  {
    id: 'sandwich-egg-cress',
    name: 'Egg & Cress',
    description: 'Free-range egg mayonnaise and peppery cress.',
    price: 18,
    category: 'sandwiches',
    tags: ['vegetarian'],
    image: '/images/menu-sandwiches.svg',
  },
  {
    id: 'sandwich-tuna',
    name: 'Tuna Mayo',
    description: 'With sweetcorn and crisp lettuce.',
    price: 19,
    category: 'sandwiches',
    tags: ['seafood'],
    image: '/images/menu-sandwiches.svg',
  },
  {
    id: 'sandwich-chicken',
    name: 'Roast Chicken',
    description: 'With tomato, lettuce and herb mayonnaise.',
    price: 20,
    category: 'sandwiches',
    tags: ['chicken'],
    image: '/images/menu-sandwiches.svg',
  },
  // ------------------------------------------------------- mains
  {
    id: 'main-lasagna',
    name: 'Beef Lasagna',
    description: 'Baked to order, with salad.',
    price: 32,
    category: 'mains',
    tags: ['beef', 'recommended'],
    image: '/images/menu-mains.svg',
    featured: true,
  },
  {
    id: 'main-fish-chips',
    name: 'Fish & Chips',
    description: 'Battered fish, chips, tartar sauce and coleslaw.',
    price: 34,
    category: 'mains',
    tags: ['seafood'],
    image: '/images/menu-mains.svg',
  },
  {
    id: 'main-carbonara',
    name: 'Herb Carbonara',
    description: 'Linguine in a creamy sauce with fresh herbs.',
    price: 28,
    category: 'mains',
    tags: [],
    image: '/images/menu-mains.svg',
  },
  {
    id: 'main-chilli-pasta',
    name: 'Chilli Prawn Pasta',
    description: 'Spaghetti with prawns, garlic and chilli.',
    price: 30,
    category: 'mains',
    tags: ['seafood', 'spicy'],
    image: '/images/menu-mains.svg',
  },
  // ------------------------------------------------------- sides
  {
    id: 'side-fries',
    name: 'French Fries',
    description: 'Skin-on, salted.',
    price: 10,
    category: 'sides',
    tags: ['vegetarian'],
    image: '/images/menu-sides.svg',
  },
  {
    id: 'side-garlic-bread',
    name: 'Garlic Bread',
    description: 'Toasted, buttery, a little herby.',
    price: 9,
    category: 'sides',
    tags: ['vegetarian'],
    image: '/images/menu-sides.svg',
  },
  {
    id: 'side-salad',
    name: 'Garden Salad',
    description: 'Leaves, cucumber and a mustard dressing.',
    price: 10,
    category: 'sides',
    tags: ['vegetarian'],
    image: '/images/menu-sides.svg',
  },
  // ------------------------------------------------------ sweets
  {
    id: 'sweet-cakes-and-desserts',
    name: 'Cakes & Desserts',
    description: 'From the cake counter. Flavours vary daily, prices as displayed.',
    price: 0,
    category: 'sweets',
    tags: [],
    image: '/images/menu-sweets.svg',
    note: 'Ask at the counter what came out of the oven this morning.',
  },
  {
    id: 'sweet-cream-tea',
    name: 'Cream Tea',
    description: 'Two homemade scones with clotted cream and jam, served with tea or coffee.',
    price: 24,
    category: 'sweets',
    tags: ['vegetarian', 'recommended'],
    image: '/images/menu-sweets.svg',
    featured: true,
  },
  {
    id: 'sweet-victoria-sponge',
    name: 'Victoria Sponge',
    description: 'A slice of jam and cream sponge.',
    price: 16,
    category: 'sweets',
    tags: ['vegetarian'],
    image: '/images/menu-sweets.svg',
    featured: true,
  },
  {
    id: 'sweet-afternoon-tea',
    name: 'Afternoon Tea',
    description: 'Three tiers of sandwiches, scones and sweets. Served daily.',
    price: 0,
    category: 'sweets',
    tags: [],
    image: '/images/menu-sweets.svg',
    note: 'Please check today’s set and price with our team.',
  },
];

export const featuredItems = menuItems.filter((item) => item.featured);

export function getMenuItem(id: string) {
  return menuItems.find((item) => item.id === id);
}

export function itemsByCategory(category: CategoryId) {
  return menuItems.filter((item) => item.category === category);
}

/** Cakes and afternoon tea are priced on the day, not on the card. */
/** The cafes that serve an item — both, unless `availableAt` narrows it. */
export function servedAt(item: MenuItem): CafeId[] {
  return item.availableAt ?? cafes.map((cafe) => cafe.id);
}

export function isPriceOnRequest(item: MenuItem) {
  return item.price === 0;
}
