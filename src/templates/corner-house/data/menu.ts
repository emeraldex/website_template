/**
 * The menu — TEMPLATE demo content: a short sample menu for the fictional
 * Corner House. Replace the categories and items with the real card.
 *
 * Shaped like a CMS response so components never hard-code content — replace
 * these exports with a fetch when the CMS lands. Prices are in `site.currency`.
 * A price of 0 shows as "price on request".
 */

import { cafes, type CafeId } from '@/templates/corner-house/data/cafes';
import { site } from '@/templates/corner-house/data/site';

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
  | 'coffee'
  | 'tea'
  | 'cold'
  | 'breakfast'
  | 'sandwiches'
  | 'bowls'
  | 'mains'
  | 'sides'
  | 'bakes'
  | 'desserts';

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
   * only for items served at one, e.g. `availableAt: ['kitchen']`.
   */
  availableAt?: CafeId[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'coffee',
    name: 'Coffee',
    blurb: 'Espresso drinks and filter, with plant milks on request.',
    image: '/images/corner-house/menu-coffee.svg',
  },
  {
    id: 'tea',
    name: 'Tea & Hot Drinks',
    blurb: 'Loose-leaf teas, hot chocolate and matcha.',
    image: '/images/corner-house/menu-tea.svg',
  },
  {
    id: 'cold',
    name: 'Cold Drinks',
    blurb: 'Iced coffee, sodas and fresh juice.',
    image: '/images/corner-house/menu-cold.svg',
  },
  {
    id: 'breakfast',
    name: 'All-Day Breakfast',
    blurb: 'Served from opening until close.',
    image: '/images/corner-house/menu-breakfast.svg',
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    blurb: 'On fresh bread, with a side salad.',
    image: '/images/corner-house/menu-sandwiches.svg',
  },
  {
    id: 'bowls',
    name: 'Bowls, Salads & Soup',
    blurb: 'Fresh, filling and good for you.',
    image: '/images/corner-house/menu-bowls.svg',
  },
  {
    id: 'mains',
    name: 'Mains',
    blurb: 'Pasta and heartier plates from the kitchen.',
    image: '/images/corner-house/menu-mains.svg',
  },
  {
    id: 'sides',
    name: 'Sides',
    blurb: 'Something extra for the table.',
    image: '/images/corner-house/menu-sides.svg',
  },
  {
    id: 'bakes',
    name: 'Pastries & Bread',
    blurb: 'Baked here every morning.',
    image: '/images/corner-house/menu-bakes.svg',
  },
  {
    id: 'desserts',
    name: 'Cakes & Desserts',
    blurb: 'From the cake counter. Flavours change through the week.',
    image: '/images/corner-house/menu-desserts.svg',
  },
];

export const menuItems: MenuItem[] = [
  // ---------------------------------------------------- coffee
  {
    id: 'coffee-espresso',
    name: 'Espresso',
    description: 'A double shot, short and strong.',
    price: 8,
    category: 'coffee',
    tags: [],
    image: '/images/corner-house/menu-coffee.svg',
  },
  {
    id: 'coffee-flat-white',
    name: 'Flat White',
    description: 'Double shot with silky steamed milk.',
    price: 12,
    category: 'coffee',
    tags: [],
    image: '/images/corner-house/menu-coffee.svg',
  },
  {
    id: 'coffee-latte',
    name: 'Latte',
    description: 'Double shot and plenty of steamed milk.',
    price: 13,
    category: 'coffee',
    tags: [],
    image: '/images/corner-house/menu-coffee.svg',
  },
  {
    id: 'coffee-house-latte',
    name: 'House Latte',
    description: 'Our latte with brown sugar syrup and a pinch of sea salt.',
    price: 15,
    category: 'coffee',
    tags: ['recommended'],
    image: '/images/corner-house/menu-coffee.svg',
    featured: true,
  },
  {
    id: 'coffee-filter',
    name: 'Filter Coffee',
    description: 'A single-origin pour-over. Ask what we are brewing today.',
    price: 14,
    category: 'coffee',
    tags: [],
    image: '/images/corner-house/menu-coffee.svg',
  },
  // ------------------------------------------------------- tea
  {
    id: 'tea-black',
    name: 'Breakfast Tea',
    description: 'A strong, smooth black tea.',
    price: 10,
    category: 'tea',
    tags: [],
    image: '/images/corner-house/menu-tea.svg',
  },
  {
    id: 'tea-green',
    name: 'Jasmine Green',
    description: 'Light and fragrant.',
    price: 10,
    category: 'tea',
    tags: [],
    image: '/images/corner-house/menu-tea.svg',
  },
  {
    id: 'tea-hot-chocolate',
    name: 'Hot Chocolate',
    description: 'Rich, dark and not too sweet.',
    price: 13,
    category: 'tea',
    tags: [],
    image: '/images/corner-house/menu-tea.svg',
  },
  {
    id: 'tea-matcha-latte',
    name: 'Matcha Latte',
    description: 'Whisked to order with steamed milk.',
    price: 15,
    category: 'tea',
    tags: ['recommended'],
    image: '/images/corner-house/menu-tea.svg',
  },
  // ------------------------------------------------------ cold
  {
    id: 'cold-iced-latte',
    name: 'Iced Latte',
    description: 'Double shot over ice and cold milk.',
    price: 14,
    category: 'cold',
    tags: [],
    image: '/images/corner-house/menu-cold.svg',
  },
  {
    id: 'cold-cold-brew',
    name: 'Cold Brew',
    description: 'Steeped for eighteen hours. Smooth and clean.',
    price: 14,
    category: 'cold',
    tags: [],
    image: '/images/corner-house/menu-cold.svg',
  },
  {
    id: 'cold-yuzu-soda',
    name: 'Yuzu Soda',
    description: 'Sparkling, citrusy and refreshing.',
    price: 13,
    category: 'cold',
    tags: [],
    image: '/images/corner-house/menu-cold.svg',
  },
  {
    id: 'cold-orange-juice',
    name: 'Fresh Orange Juice',
    description: 'Squeezed to order.',
    price: 14,
    category: 'cold',
    tags: [],
    image: '/images/corner-house/menu-cold.svg',
  },
  // ------------------------------------------------- breakfast
  {
    id: 'breakfast-big',
    name: 'The Big Breakfast',
    description: 'Eggs your way, chicken sausage, beef bacon, mushrooms, tomato and toast.',
    price: 32,
    category: 'breakfast',
    tags: ['beef', 'chicken', 'recommended'],
    image: '/images/corner-house/menu-breakfast.svg',
    featured: true,
  },
  {
    id: 'breakfast-avocado-toast',
    name: 'Avocado Toast',
    description: 'Smashed avocado, poached eggs and chilli on sourdough.',
    price: 26,
    category: 'breakfast',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-breakfast.svg',
  },
  {
    id: 'breakfast-granola',
    name: 'Granola Bowl',
    description: 'House granola, yoghurt, honey and fresh fruit.',
    price: 18,
    category: 'breakfast',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-breakfast.svg',
  },
  {
    id: 'breakfast-pancakes',
    name: 'Buttermilk Pancakes',
    description: 'A stack of three with berries and maple syrup.',
    price: 22,
    category: 'breakfast',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-breakfast.svg',
  },
  // ------------------------------------------------ sandwiches
  {
    id: 'sandwich-chicken',
    name: 'Chicken Club',
    description: 'Roast chicken, beef bacon, lettuce, tomato and mayo.',
    price: 24,
    category: 'sandwiches',
    tags: ['chicken', 'beef'],
    image: '/images/corner-house/menu-sandwiches.svg',
  },
  {
    id: 'sandwich-tuna-melt',
    name: 'Tuna Melt',
    description: 'Tuna, cheddar and red onion, toasted.',
    price: 22,
    category: 'sandwiches',
    tags: ['seafood'],
    image: '/images/corner-house/menu-sandwiches.svg',
  },
  {
    id: 'sandwich-grilled-cheese',
    name: 'Grilled Cheese',
    description: 'Three cheeses on sourdough, with tomato chutney.',
    price: 19,
    category: 'sandwiches',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-sandwiches.svg',
  },
  // ----------------------------------------------------- bowls
  {
    id: 'bowl-grain',
    name: 'Grain Bowl',
    description: 'Brown rice, roast vegetables, greens, egg and sesame dressing.',
    price: 24,
    category: 'bowls',
    tags: ['vegetarian', 'recommended'],
    image: '/images/corner-house/menu-bowls.svg',
    featured: true,
    availableAt: ['kitchen'],
  },
  {
    id: 'bowl-caesar',
    name: 'Chicken Caesar',
    description: 'Grilled chicken, cos lettuce, croutons and parmesan.',
    price: 25,
    category: 'bowls',
    tags: ['chicken'],
    image: '/images/corner-house/menu-bowls.svg',
    availableAt: ['kitchen'],
  },
  {
    id: 'bowl-soup',
    name: 'Soup of the Day',
    description: 'Served with buttered bread. Ask what is on today.',
    price: 16,
    category: 'bowls',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-bowls.svg',
  },
  // ----------------------------------------------------- mains
  {
    id: 'main-bolognese',
    name: 'Spaghetti Bolognese',
    description: 'Slow-cooked beef ragù and parmesan.',
    price: 28,
    category: 'mains',
    tags: ['beef'],
    image: '/images/corner-house/menu-mains.svg',
    availableAt: ['kitchen'],
  },
  {
    id: 'main-chilli-prawn',
    name: 'Chilli Prawn Linguine',
    description: 'Prawns, garlic, chilli and lemon.',
    price: 32,
    category: 'mains',
    tags: ['seafood', 'spicy'],
    image: '/images/corner-house/menu-mains.svg',
    availableAt: ['kitchen'],
  },
  {
    id: 'main-pesto',
    name: 'Pesto Penne',
    description: 'Basil pesto, cherry tomatoes and toasted pine nuts.',
    price: 26,
    category: 'mains',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-mains.svg',
    availableAt: ['kitchen'],
  },
  {
    id: 'main-fish-chips',
    name: 'Fish & Chips',
    description: 'Crispy battered fish, fries and tartar sauce.',
    price: 30,
    category: 'mains',
    tags: ['seafood'],
    image: '/images/corner-house/menu-mains.svg',
    availableAt: ['kitchen'],
  },
  // ----------------------------------------------------- sides
  {
    id: 'side-fries',
    name: 'Fries',
    description: 'Crisp, salted and served with ketchup.',
    price: 10,
    category: 'sides',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-sides.svg',
  },
  {
    id: 'side-garlic-bread',
    name: 'Garlic Bread',
    description: 'Toasted with garlic butter and herbs.',
    price: 9,
    category: 'sides',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-sides.svg',
  },
  {
    id: 'side-salad',
    name: 'Side Salad',
    description: 'Mixed leaves with a lemon dressing.',
    price: 9,
    category: 'sides',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-sides.svg',
  },
  // ----------------------------------------------------- bakes
  {
    id: 'bake-croissant',
    name: 'Butter Croissant',
    description: 'Flaky, golden and baked this morning.',
    price: 8,
    category: 'bakes',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-bakes.svg',
    availableAt: ['bakery'],
  },
  {
    id: 'bake-cinnamon-bun',
    name: 'Cinnamon Bun',
    description: 'Soft, sticky and finished with a light glaze.',
    price: 10,
    category: 'bakes',
    tags: ['vegetarian', 'recommended'],
    image: '/images/corner-house/menu-bakes.svg',
    featured: true,
    availableAt: ['bakery'],
  },
  {
    id: 'bake-banana-bread',
    name: 'Banana Bread',
    description: 'A thick slice, toasted with butter.',
    price: 9,
    category: 'bakes',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-bakes.svg',
  },
  {
    id: 'bake-sourdough',
    name: 'Sourdough Loaf',
    description: 'A whole loaf to take home.',
    price: 18,
    category: 'bakes',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-bakes.svg',
    availableAt: ['bakery'],
  },
  // -------------------------------------------------- desserts
  {
    id: 'dessert-cake-counter',
    name: 'Cake Counter',
    description: 'Whole cakes and slices from the counter. Flavours vary, prices as displayed.',
    price: 0,
    category: 'desserts',
    tags: [],
    image: '/images/corner-house/menu-desserts.svg',
    note: 'Ask at the counter what came out of the oven this morning.',
  },
  {
    id: 'dessert-chocolate-cake',
    name: 'Chocolate Layer Cake',
    description: 'A slice of dark chocolate cake with ganache.',
    price: 16,
    category: 'desserts',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-desserts.svg',
    featured: true,
  },
  {
    id: 'dessert-cheesecake',
    name: 'Baked Cheesecake',
    description: 'Creamy and light, with a buttery biscuit base.',
    price: 16,
    category: 'desserts',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-desserts.svg',
  },
  {
    id: 'dessert-cookie',
    name: 'Chocolate Chip Cookie',
    description: 'Chewy in the middle, crisp at the edges.',
    price: 7,
    category: 'desserts',
    tags: ['vegetarian'],
    image: '/images/corner-house/menu-desserts.svg',
  },
];

export const featuredItems = menuItems.filter((item) => item.featured);

export function getMenuItem(id: string) {
  return menuItems.find((item) => item.id === id);
}

export function itemsByCategory(category: CategoryId) {
  return menuItems.filter((item) => item.category === category);
}

/** The cafes that serve an item — both, unless `availableAt` narrows it. */
export function servedAt(item: MenuItem): CafeId[] {
  return item.availableAt ?? cafes.map((cafe) => cafe.id);
}

export function isPriceOnRequest(item: MenuItem) {
  return item.price === 0;
}
