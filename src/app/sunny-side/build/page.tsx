import type { Metadata } from 'next';
import { route, site } from '@/templates/sunny-side/data/site';
import { startingPrice } from '@/templates/sunny-side/lib/builder';
import { PancakeBuilder } from '@/templates/sunny-side/components/build/PancakeBuilder';
import { PageHero } from '@/templates/sunny-side/components/ui/bits';

export const metadata: Metadata = {
  title: 'Build your own pancake stack',
  description: `Pick your batter, stack height, toppings, sauces and a side, and watch your pancake stack come together with a live price. From ${startingPrice()} at ${site.name}.`,
  alternates: { canonical: route('/build') },
  openGraph: {
    title: `Build your own stack · ${site.name}`,
    description: 'A step-by-step pancake customiser with a live preview and price.',
    url: route('/build'),
  },
};

export default function BuildPage() {
  return (
    <>
      <PageHero
        eyebrow="Build your own"
        tone="lilac"
        title={
          <>
            Stack it <span className="ss-highlight" style={{ ['--ss-hl' as string]: 'var(--secondary)' }}>your</span> way
          </>
        }
        intro={`Five steps, one very tall breakfast. The picture and the price update as you go. Stacks start at ${startingPrice()}.`}
      />
      <div className="ss-shell pt-2">
        <PancakeBuilder />
      </div>
    </>
  );
}
