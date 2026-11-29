import type { Metadata, Viewport } from 'next';
import { Lato, Playfair_Display } from 'next/font/google';
import './globals.css';
import { site } from '@/data/site';
import { cafes } from '@/data/cafes';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { JsonLd, restaurantSchema } from '@/lib/schema';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-lato',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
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
    url: site.url,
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
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#F5F0E8',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-MY" className={`${playfair.variable} ${lato.variable}`}>
      <body className="min-h-dvh">
        <Nav />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <JsonLd data={restaurantSchema()} />
      </body>
    </html>
  );
}
