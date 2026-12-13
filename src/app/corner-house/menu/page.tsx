import type { Metadata } from 'next';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { MenuBrowser } from '@/templates/corner-house/components/menu/MenuBrowser';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { halalLabel, site, route } from '@/templates/corner-house/data/site';
import { menuCategories, menuItems, isPriceOnRequest } from '@/templates/corner-house/data/menu';
import { JsonLd } from '@/templates/corner-house/lib/schema';

export const metadata: Metadata = {
  title: 'Menu',
  description:
    `Coffee, tea, all-day breakfast, sandwiches, bowls, pasta, fresh pastries and cakes — the full menu at ${site.name}.`,
  alternates: { canonical: route('/menu') },
  openGraph: {
    title: `Menu · ${site.name}`,
    description: 'Everything we make, bake and serve — from the first espresso to the last slice of cake.',
    url: `${site.url}${route('/menu')}`,
  },
};

function menuSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${site.name} Menu`,
    url: `${site.url}${route('/menu')}`,
    hasMenuSection: menuCategories.map((category) => ({
      '@type': 'MenuSection',
      name: category.name,
      description: category.blurb,
      hasMenuItem: menuItems
        .filter((item) => item.category === category.id)
        .map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          // Search engines read this as a halal claim, so it is only added for a certified cafe.
          ...(site.halalCertificate ? { suitableForDiet: 'https://schema.org/HalalDiet' } : {}),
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
          <ButtonLink href={route('/reservations')}>Book an event</ButtonLink>
        </div>
        <p className="mx-auto mt-6 max-w-md text-[0.88rem] text-ink-soft">
          <span className="font-bold text-ink">{halalLabel()}.</span> {site.halal}
          {site.halalCertificate ? ` ${site.halalCertificate}.` : null}
        </p>
      </PageHeader>

      <div className="shell py-14">
        <MenuBrowser />
      </div>

      <JsonLd data={menuSchema()} />
    </>
  );
}
