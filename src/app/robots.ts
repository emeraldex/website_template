import type { MetadataRoute } from 'next';
import { gallery } from '@/templates/registry';
import { route } from '@/templates/corner-house/data/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Confirmation screens are personal and worthless to a crawler.
      disallow: [route('/reservations/confirmation'), route('/loyalty/dashboard')],
    },
    sitemap: `${gallery.url}/sitemap.xml`,
  };
}
