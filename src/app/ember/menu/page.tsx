import type { Metadata } from 'next';
import { route, site } from '@/templates/ember/data/site';
import { menuCategories, menuItems } from '@/templates/ember/data/menu';
import { PageIntro } from '@/templates/ember/components/PageIntro';
import { MenuBoard } from '@/templates/ember/components/menu/MenuBoard';
import { OpenStatus } from '@/templates/ember/components/OpenStatus';

const description = `Espresso, pour-over, late-night specials and pastries at ${site.name}. Build your drink and order ahead for pickup.`;

export const metadata: Metadata = {
  title: 'Menu & order ahead',
  description,
  alternates: { canonical: route('/menu') },
  openGraph: { title: `Menu & order ahead · ${site.name}`, description, url: route('/menu') },
};

function menuSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${site.name} menu`,
    url: `${site.url}${route('/menu')}`,
    hasMenuSection: menuCategories.map((category) => ({
      '@type': 'MenuSection',
      name: category.name,
      hasMenuItem: menuItems
        .filter((item) => item.category === category.id)
        .map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          offers: { '@type': 'Offer', price: (item.price / 100).toFixed(2), priceCurrency: site.currency },
        })),
    })),
  };
}

export default function MenuPage() {
  return (
    <>
      <PageIntro
        index="01"
        label="The board"
        title="Order"
        accent="ahead"
        aside={
          <div className="mt-6 space-y-3">
            <OpenStatus />
            <p className="rounded-lg border border-secondary/40 bg-secondary-soft px-4 py-3 text-[0.9rem] leading-snug text-ink">
              <span className="em-label mr-2">Demo</span>
              Ordering here is a demo: nothing is sent to the bar and no payment is taken. You’d pay in
              store when you collect.
            </p>
          </div>
        }
      >
        Tap any drink to build it your way, with the price updating as you go. Add a few, choose a
        pickup time, and collect from the shelf by the door.
      </PageIntro>

      <div className="em-shell pb-24">
        <MenuBoard />
        <p className="mt-16 max-w-2xl text-sm text-ink-soft">
          VG vegan · GF gluten-free. Oat, almond and lactose-free milk available. Our kitchen handles
          nuts, gluten and dairy; tell the bar about allergies. {site.halal} Prices in Malaysian ringgit (RM).
          {/* TEMPLATE: if the business charges SST or a service charge, say so here. */}
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema()).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
