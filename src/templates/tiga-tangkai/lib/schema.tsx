import type { Post } from '@/templates/tiga-tangkai/data/news';
import { route, site } from '@/templates/tiga-tangkai/data/site';
import { picture } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

/** Data for search engines, built from the same lists the pages show. */
export function companySchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    description: site.description[lang],
    url: `${site.url}${route('/', lang)}`,
    telephone: site.contact.phone.display,
    email: site.contact.email,
    address: { '@type': 'PostalAddress', streetAddress: site.contact.street, addressLocality: site.contact.city, addressRegion: site.contact.region, postalCode: site.contact.postcode, addressCountry: site.contact.country },
  };
}

export function postSchema(post: Post, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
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
