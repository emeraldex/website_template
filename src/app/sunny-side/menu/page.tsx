import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { art } from '@/templates/sunny-side/data/art';
import { menuCategories, menuItems } from '@/templates/sunny-side/data/menu';
import { route, site } from '@/templates/sunny-side/data/site';
import { MenuBrowser } from '@/templates/sunny-side/components/menu/MenuBrowser';
import { PageHero } from '@/templates/sunny-side/components/ui/bits';

export const metadata: Metadata = {
  title: 'Menu',
  description: `Pancakes and waffles, eggs every way, smoothie bowls, cakes, donuts and iced drinks at ${site.name}. Filter by vegan, vegetarian, gluten-free, no nuts or spicy.`,
  alternates: { canonical: route('/menu') },
  openGraph: {
    title: `Menu · ${site.name}`,
    description: 'Brunch and dessert all day, with dietary filters and emoji badges.',
    url: route('/menu'),
  },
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
          offers: { '@type': 'Offer', price: item.price, priceCurrency: site.currency },
        })),
    })),
  };
}

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Served 8am till close"
        tone="coral"
        title={
          <>
            The <span className="ss-highlight" style={{ ['--ss-hl' as string]: 'var(--secondary)' }}>yummy</span> list
          </>
        }
        intro="Everything we make, from first flat white to last donut. Tap a section, filter by what you eat, and look out for the stickers."
        art={
          <Image
            src={art.donuts.src}
            alt=""
            width={art.donuts.width}
            height={art.donuts.height}
            priority
            sizes="400px"
            className="ss-wobble mx-auto w-full max-w-sm rounded-[2rem] border-[3px] border-ink shadow-[6px_6px_0_rgb(var(--ink))]"
          />
        }
      >
        <Link href={route('/build')} className="ss-btn ss-btn-paper">
          Or build your own stack →
        </Link>
      </PageHero>

      <div className="ss-shell pt-4">
        <MenuBrowser />
        {/* TEMPLATE: if you charge SST or a service charge, say so here (e.g. "Prices exclude 6% SST"). */}
        <p className="mt-10 max-w-2xl text-sm text-ink-soft">
          Badges are a guide, not a guarantee: our kitchen handles nuts, gluten, dairy and eggs. Tell us about
          allergies when you order. Prices in Malaysian ringgit (RM).
        </p>
      </div>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema()).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
