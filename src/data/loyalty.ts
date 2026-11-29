/** The loyalty programme (named in `site.brand.loyaltyName`) — points, tiers and the little perks that come with them. */

export type LoyaltyTier = {
  id: 'bronze' | 'silver' | 'gold';
  name: string;
  threshold: number;
  tagline: string;
  perks: string[];
  /** Tailwind-friendly accent used on cards and the dashboard ring. */
  accent: 'secondary' | 'primary' | 'ink';
};

export const POINTS_PER_RINGGIT = 1;
export const POINTS_PER_VISIT_BONUS = 20;

export const tiers: LoyaltyTier[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    threshold: 0,
    tagline: 'Welcome in. Every visit counts from today.',
    accent: 'secondary',
    perks: [
      '1 point for every RM1 spent, plus 20 points each visit',
      'A free pastry in your birthday month',
      'First look at new seasonal menus',
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    threshold: 1500,
    tagline: 'A regular now. We know your order.',
    accent: 'primary',
    perks: [
      'Everything in Bronze, plus 1.25 points per RM1',
      'A free coffee upgrade with any breakfast, weekdays',
      'Early booking for events',
      '10% off workshop tickets',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    threshold: 4000,
    tagline: 'Part of the furniture. Thank you for being here.',
    accent: 'ink',
    perks: [
      'Everything in Silver, plus 1.5 points per RM1',
      'A free drink every month, any size',
      'Two guest passes to every seasonal launch',
      'A whole cake on your birthday, not just a slice',
      'Your favourite table held for you, when you ask ahead',
    ],
  },
];

export const rewards = [
  { points: 300, label: 'Any coffee or tea' },
  { points: 600, label: 'A pastry and a coffee' },
  { points: 1200, label: 'Any slice from the cake counter' },
  { points: 2500, label: 'Breakfast for one' },
  { points: 5000, label: 'Lunch for two, with drinks' },
];

export function tierForPoints(points: number): LoyaltyTier {
  return [...tiers].reverse().find((tier) => points >= tier.threshold) ?? tiers[0];
}

export function nextTier(points: number): LoyaltyTier | null {
  return tiers.find((tier) => tier.threshold > points) ?? null;
}
