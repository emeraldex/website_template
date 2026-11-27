import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { upcomingEvents } from '@/data/events';
import { cafePath, cafes } from '@/data/cafes';
import { cafeToday } from '@/lib/format';

/** Lists only upcoming events, so it must refresh as dates pass. */
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; priority: number; feature?: keyof typeof site.features }[] = [
    { path: '', priority: 1 },
    { path: '/menu', priority: 0.9 },
    { path: '/cafes', priority: 0.8 },
    { path: '/reservations', priority: 0.9 },
    { path: '/events', priority: 0.8, feature: 'events' },
    { path: '/loyalty', priority: 0.7, feature: 'loyalty' },
    { path: '/about', priority: 0.6 },
    { path: '/contact', priority: 0.7 },
  ];

  const eventPages = site.features.events ? upcomingEvents(cafeToday()) : [];

  return [
    ...staticPaths
      .filter(({ feature }) => !feature || site.features[feature])
      .map(({ path, priority }) => ({
        url: `${site.url}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority,
      })),
    ...cafes.map((cafe) => ({
      url: `${site.url}${cafePath(cafe)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...eventPages.map((event) => ({
      url: `${site.url}/events/${event.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
  ];
}
