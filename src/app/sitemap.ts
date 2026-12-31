import type { MetadataRoute } from 'next';
import { gallery, templates } from '@/templates/registry';
import { route, site } from '@/templates/corner-house/data/site';
import { upcomingEvents } from '@/templates/corner-house/data/events';
import { cafePath, cafes } from '@/templates/corner-house/data/cafes';
import { posts } from '@/templates/anjung-telang/data/journal';
import { pages as anjungPages, route as anjungRoute } from '@/templates/anjung-telang/data/site';
import { posts as tangkaiPosts } from '@/templates/tiga-tangkai/data/news';
import { pages as tangkaiPages, route as tangkaiRoute } from '@/templates/tiga-tangkai/data/site';
import { cafeToday } from '@/templates/corner-house/lib/format';

/** Lists only upcoming Corner House events, so it must refresh as dates pass. */
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number) => ({
    url: `${gallery.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority,
  });

  // Every template's static pages, minus Corner House sections that are switched off.
  const hidden = new Set<string>([
    ...(site.features.events ? [] : [route('/events')]),
    ...(site.features.loyalty ? [] : [route('/loyalty')]),
  ]);
  const staticPages = templates.flatMap((template) =>
    template.pages
      .map((page) => `/${template.slug}${page}`)
      .filter((path) => !hidden.has(path))
      .map((path, index) => entry(path, index === 0 ? 0.9 : 0.7)),
  );

  const eventPages = site.features.events ? upcomingEvents(cafeToday()) : [];

  return [
    entry('', 1),
    ...staticPages,
    ...cafes.map((cafe) => entry(cafePath(cafe), 0.7)),
    // Anjung Telang is in two languages: its Malay pages, then every article in both.
    ...anjungPages.map((page) => entry(anjungRoute(page, 'ms'), 0.7)),
    ...posts.flatMap((post) => [entry(anjungRoute(`/journal/${post.slug}`), 0.6), entry(anjungRoute(`/journal/${post.slug}`, 'ms'), 0.6)]),
    // Tiga Tangkai, the same way.
    ...tangkaiPages.map((page) => entry(tangkaiRoute(page, 'ms'), 0.7)),
    ...tangkaiPosts.flatMap((post) => [entry(tangkaiRoute(`/news/${post.slug}`), 0.6), entry(tangkaiRoute(`/news/${post.slug}`, 'ms'), 0.6)]),
    ...eventPages.map((event) => entry(route(`/events/${event.slug}`), 0.6)),
  ];
}
