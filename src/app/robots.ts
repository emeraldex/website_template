import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Confirmation screens are personal and worthless to a crawler.
      disallow: ['/reservations/confirmation', '/loyalty/dashboard'],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
