import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { MenuBrowser } from '@/components/menu/MenuBrowser';
import { ButtonLink } from '@/components/ui/Button';
import { site } from '@/data/site';
import { menuCategories, menuItems, isPriceOnRequest } from '@/data/menu';
import { JsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Menu',
  description:
    `Coffee, tea, all-day breakfast, sandwiches, bowls, pasta, fresh pastries and cakes — the full menu at ${site.name}.`,
  alternates: { canonical: '/menu' },
  openGraph: {
    title: `Menu · ${site.name}`,
    description: 'Everything we make, bake and serve — from the first espresso to the last slice of cake.',
    url: `${site.url}/menu`,
  },
};

function menuSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${site.name} Menu`,
    url: `${site.url}/menu`,
    hasMenuSection: menuCategories.map((category) => ({
      '@type': 'MenuSection',
      name: category.name,
      description: category.blurb,
      hasMenuItem: menuItems
        .filter((item) => item.category === category.id)
        .map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          // Items priced on the day (the cake counter) get no Offer.
          ...(isPriceOnRequest(item)
            ? {}
            : {
                offers: {
                  '@type': 'Offer',
                  price: item.price,
                  priceCurrency: site.currency,
                },
              }),
        })),
    })),
  };
}

export default function MenuPage() {
  return (
    <>
      <PageHeader
        label="Made fresh daily"
        title="The menu, top to bottom"
        intro="Baked here, cooked here, served here. Tap anything to see the whole story — and tell us about allergies, the kitchen is used to it."
        motif="mug"
      >
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/reservations">Book an event</ButtonLink>
        </div>
      </PageHeader>

      <div className="shell py-14">
        <MenuBrowser />
      </div>

      <JsonLd data={menuSchema()} />
    </>
  );
}
