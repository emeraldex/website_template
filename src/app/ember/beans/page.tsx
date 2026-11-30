import type { Metadata } from 'next';
import { route, site } from '@/templates/ember/data/site';
import { beans } from '@/templates/ember/data/beans';
import { PageIntro } from '@/templates/ember/components/PageIntro';
import { BeanShop } from '@/templates/ember/components/beans/BeanShop';
import { BrewGuides } from '@/templates/ember/components/beans/BrewGuides';

const description = `Single-origin coffees and house blends roasted in ${site.address.area}, ${site.address.city}: roast levels, tasting notes and grind options, plus V60, AeroPress and French press brew guides with a step timer.`;

export const metadata: Metadata = {
  title: 'Beans & brew guides',
  description,
  alternates: { canonical: route('/beans') },
  openGraph: { title: `Beans & brew guides · ${site.name}`, description, url: route('/beans') },
};

function productsSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: beans.map((bean, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: `${bean.name} (${bean.origin})`,
        description: `${bean.description} Tasting notes: ${bean.notes.join(', ')}.`,
        brand: { '@type': 'Brand', name: site.name },
        offers: {
          '@type': 'Offer',
          price: (bean.prices['250g'] / 100).toFixed(2),
          priceCurrency: site.currency,
          availability: 'https://schema.org/InStoreOnly',
        },
      },
    })),
  };
}

export default function BeansPage() {
  return (
    <>
      <PageIntro index="02" label="Roasted in-house" title="Beans" accent="& brew guides">
        Single origins and blends, roasted on our 12kg drum every Tuesday and Friday. Filter by roast,
        pick a grind, and collect your bag with your coffee.
      </PageIntro>
      <BeanShop />
      <BrewGuides />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema()).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
