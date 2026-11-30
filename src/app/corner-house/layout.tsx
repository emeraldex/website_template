import type { Metadata, Viewport } from 'next';
import { Lato, Playfair_Display } from 'next/font/google';
import { route, site } from '@/templates/corner-house/data/site';
import { cafes } from '@/templates/corner-house/data/cafes';
import { Nav } from '@/templates/corner-house/components/layout/Nav';
import { Footer } from '@/templates/corner-house/components/layout/Footer';
import { PageTransition } from '@/templates/corner-house/components/layout/PageTransition';
import { JsonLd, restaurantSchema } from '@/templates/corner-house/lib/schema';

// Each template loads its own fonts into --font-display / --font-body on its
// wrapper, so the Tailwind `font-serif` / `font-sans` classes follow the template.
const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-body',
});

export const metadata: Metadata = {
  // `absolute` keeps the gallery's title suffix off this template's pages.
  title: {
    absolute: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    ...site.brand.keywords,
    `cafe ${site.contact.city}`,
    site.name,
    ...cafes.map((cafe) => cafe.name),
  ],
  openGraph: {
    type: 'website',
    locale: 'en_MY',
    url: route(),
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: route() },
};

export const viewport: Viewport = {
  themeColor: '#F5F0E8',
  colorScheme: 'light',
};

export default function CornerHouseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`tpl-corner-house ${playfair.variable} ${lato.variable} min-h-dvh`}>
      <Nav />
      <main id="main">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <JsonLd data={restaurantSchema()} />
    </div>
  );
}
