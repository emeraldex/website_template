/** The loyalty programme (named in `site.brand.loyaltyName`) — points, tiers and the little perks that come with them. */

export type LoyaltyTier = {
  id: 'sprout' | 'bloom' | 'bouquet';
  name: string;
  threshold: number;
  tagline: string;
  perks: string[];
  /** Tailwind-friendly accent used on cards and the dashboard ring. */
  accent: 'sage' | 'jade' | 'ink';
};

export const POINTS_PER_RINGGIT = 1;
export const POINTS_PER_VISIT_BONUS = 20;

export const tiers: LoyaltyTier[] = [
  {
    id: 'sprout',
    name: 'Sprout',
    threshold: 0,
    tagline: 'You have found us. Welcome in.',
    accent: 'sage',
    perks: [
      '1 point for every RM1 spent, plus 20 points each visit',
      'A complimentary scone on your birthday month',
      'First look at new seasonal menus',
    ],
  },
  {
    id: 'bloom',
    name: 'Bloom',
    threshold: 1500,
    tagline: 'A regular now. We know your order.',
    accent: 'jade',
    perks: [
      'Everything in Sprout, plus 1.25 points per RM1',
      'Free pot of house blend with any brunch, weekdays',
      'Priority booking on afternoon tea events',
      '10% off workshop tickets',
    ],
  },
  {
    id: 'bouquet',
    name: 'Bouquet',
    threshold: 4000,
    tagline: 'Practically family. There is a cup with your name on it.',
    accent: 'ink',
    perks: [
      'Everything in Bloom, plus 1.5 points per RM1',
      'Your own teapot on the shelf, kept for you',
      'Two guest passes to every seasonal launch',
      'Complimentary cake on your birthday, whole not slice',
      'The window table held for you, if you ask nicely',
    ],
  },
];

export const rewards = [
  { points: 300, label: 'A pot of any house tea' },
  { points: 600, label: 'Scones with clotted cream' },
  { points: 1200, label: 'Any slice from the cake trolley' },
  { points: 2500, label: 'Afternoon tea for one' },
  { points: 5000, label: 'Afternoon tea for two, with fizz' },
];

export function tierForPoints(points: number): LoyaltyTier {
  return [...tiers].reverse().find((tier) => points >= tier.threshold) ?? tiers[0];
}

export function nextTier(points: number): LoyaltyTier | null {
  return tiers.find((tier) => tier.threshold > points) ?? null;
}
