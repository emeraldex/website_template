import type { Metadata } from 'next';
import { basePath, route, site } from '@/templates/anjung-telang/data/site';
import type { Bi, Lang } from '@/templates/anjung-telang/lib/i18n';

/** Title, description and language links for a page that exists in both languages. */
export function pageMeta(path: string, lang: Lang, title: Bi | null, description: Bi): Metadata {
  const full = title ? `${title[lang]} · ${site.name}` : `${site.name} · ${site.tagline[lang]}`;
  const images = [{ url: `${basePath}/opengraph-image`, width: 1200, height: 630 }];
  return {
    title: { absolute: full },
    description: description[lang],
    alternates: { canonical: route(path, lang), languages: { en: route(path, 'en'), ms: route(path, 'ms') } },
    openGraph: { type: 'website', siteName: site.name, title: full, description: description[lang], url: route(path, lang), locale: lang === 'ms' ? 'ms_MY' : 'en_MY', images },
    twitter: { card: 'summary_large_image', title: full, description: description[lang], images },
  };
}
