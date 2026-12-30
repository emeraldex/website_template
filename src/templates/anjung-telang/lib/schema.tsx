import { week } from '@/templates/anjung-telang/data/hours';
import type { Post } from '@/templates/anjung-telang/data/journal';
import { directionsUrl, route, site } from '@/templates/anjung-telang/data/site';
import { picture } from '@/templates/anjung-telang/lib/format';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

/** Data for search engines, built from the same lists the pages show. */
export function cafeSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: site.name,
    description: site.description[lang],
    url: `${site.url}${route('/', lang)}`,
    telephone: site.contact.phone.display,
    email: site.contact.email,
    priceRange: site.priceRange,
    servesCuisine: 'Malay',
    acceptsReservations: true,
    menu: `${site.url}${route('/menu', lang)}`,
    hasMap: directionsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.street,
      addressLocality: site.contact.suburb,
      addressRegion: site.contact.region,
      postalCode: site.contact.postcode,
      addressCountry: site.contact.country,
    },
    openingHoursSpecification: week.flatMap((day) =>
      day.blocks.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: day.day.en, opens, closes })),
    ),
  };
}

export function postSchema(post: Post, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title[lang],
    description: post.summary[lang],
    datePublished: post.date,
    inLanguage: lang,
    image: `${site.url}${picture(post.image)}`,
    publisher: { '@type': 'Organization', name: site.name },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
