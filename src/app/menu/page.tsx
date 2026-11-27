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
    `Loose-leaf teas, coffee, matcha, soups, sandwiches, pasta, pies, fish and chips and cream tea — the full menu at ${site.name}.`,
  alternates: { canonical: '/menu' },
  openGraph: {
    title: `Menu · ${site.name}`,
    description: 'Everything we pour, bake and plate — from English Breakfast to afternoon tea.',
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
          // Cakes and afternoon tea are priced on the day, so no Offer.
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
        label="Steeped with care"
        title="The menu, top to bottom"
        intro="Baked here, brewed here, plated here. Tap anything to see the whole story — and tell us about allergies, the kitchen is used to it."
        motif="teacup"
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
