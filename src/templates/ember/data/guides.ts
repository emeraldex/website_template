/**
 * Brew guides, each with timed steps for the interactive timer.
 *
 * TEMPLATE: demo recipes. A step's `seconds` is how long it lasts; the timer
 * runs through them in order, so the total is the sum of every step.
 */

export type BrewStep = {
  title: string;
  /** What to do, in one or two short sentences. */
  detail: string;
  seconds: number;
  /** Running scale target at the end of the step, e.g. "50 g". */
  target?: string;
};

export type BrewGuide = {
  id: string;
  name: string;
  summary: string;
  dose: string;
  water: string;
  ratio: string;
  grind: string;
  temperature: string;
  /** A coffee from the shop that suits this method (a bean id). */
  suggestedBean: string;
  image: string;
  imageAlt: string;
  steps: BrewStep[];
};

export const guides: BrewGuide[] = [
  {
    id: 'v60',
    name: 'V60',
    summary: 'Clean, bright and aromatic. The best way to taste a light roast.',
    dose: '15 g',
    water: '250 g',
    ratio: '1 : 16.7',
    grind: 'Medium-fine, like table salt',
    temperature: '94 °C',
    suggestedBean: 'guji',
    image: '/images/ember/brew-v60.svg',
    imageAlt: 'Illustration: a gooseneck kettle pouring into a V60 dripper on a glass server.',
    steps: [
      { title: 'Bloom', detail: 'Pour 45 g of water in a slow spiral to wet every ground. Give it a gentle swirl.', seconds: 40, target: '45 g' },
      { title: 'First pour', detail: 'Pour steadily in small circles, avoiding the paper edge.', seconds: 30, target: '150 g' },
      { title: 'Second pour', detail: 'Keep the bed level as you pour to the full weight.', seconds: 30, target: '250 g' },
      { title: 'Swirl & draw down', detail: 'One gentle swirl to flatten the bed, then let it drain.', seconds: 80 },
    ],
  },
  {
    id: 'aeropress',
    name: 'AeroPress',
    summary: 'Forgiving, fast and full-bodied. Brilliant for one cup on the go.',
    dose: '15 g',
    water: '220 g',
    ratio: '1 : 14.7',
    grind: 'Medium, like coarse sand',
    temperature: '90 °C',
    suggestedBean: 'nyeri',
    image: '/images/ember/brew-aeropress.svg',
    imageAlt: 'Illustration: an AeroPress standing on a mug, with a stirring paddle beside it.',
    steps: [
      { title: 'Add water', detail: 'Pour all 220 g of water over the grounds, quickly.', seconds: 15, target: '220 g' },
      { title: 'Stir', detail: 'Stir three times, front to back. Insert the plunger to hold the vacuum.', seconds: 15 },
      { title: 'Steep', detail: 'Leave it alone. This is where the sweetness comes from.', seconds: 90 },
      { title: 'Swirl', detail: 'Lift the brewer and give it a gentle swirl.', seconds: 10 },
      { title: 'Press', detail: 'Press slowly and evenly. Stop at the hiss.', seconds: 30 },
    ],
  },
  {
    id: 'french-press',
    name: 'French press',
    summary: 'Rich, heavy and low-effort. Makes enough for two.',
    dose: '30 g',
    water: '500 g',
    ratio: '1 : 16.7',
    grind: 'Coarse, like raw sugar',
    temperature: '95 °C',
    suggestedBean: 'huehue',
    image: '/images/ember/brew-french-press.svg',
    imageAlt: 'Illustration: a glass French press full of dark coffee, the plunger raised.',
    steps: [
      { title: 'Pour', detail: 'Add all 500 g of water, making sure every ground is wet.', seconds: 20, target: '500 g' },
      { title: 'Steep', detail: 'Lid on, plunger up. Let it sit.', seconds: 220 },
      { title: 'Break the crust', detail: 'Stir the crust on top with a spoon; most grounds will sink.', seconds: 20 },
      { title: 'Skim', detail: 'Spoon off the foam and floating bits for a cleaner cup.', seconds: 30 },
      { title: 'Settle', detail: 'Wait for the fines to drop. Patience pays here.', seconds: 180 },
      { title: 'Plunge & pour', detail: 'Press the plunger just below the surface and pour gently.', seconds: 20 },
    ],
  },
];

export const totalSeconds = (guide: BrewGuide) => guide.steps.reduce((sum, step) => sum + step.seconds, 0);
