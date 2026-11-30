import type { MetadataRoute } from 'next';
import { gallery, templates } from '@/templates/registry';
import { route, site } from '@/templates/corner-house/data/site';
import { upcomingEvents } from '@/templates/corner-house/data/events';
import { cafePath, cafes } from '@/templates/corner-house/data/cafes';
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
    ...eventPages.map((event) => entry(route(`/events/${event.slug}`), 0.6)),
  ];
}
