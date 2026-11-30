import type { Metadata, Viewport } from 'next';
import { Anton, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import '@/templates/ember/theme.css';
import { mapUrl, route, site } from '@/templates/ember/data/site';
import { hours } from '@/templates/ember/data/hours';
import { CartProvider } from '@/templates/ember/components/cart/CartProvider';
import { CartDrawer, FloatingCart } from '@/templates/ember/components/cart/CartDrawer';
import { Header } from '@/templates/ember/components/layout/Header';
import { Footer } from '@/templates/ember/components/layout/Footer';

// Condensed display face for headlines, a grotesk for reading, and a mono for
// prices, labels and timers. Tailwind's font-serif / font-sans read the first two.
const display = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-display',
});

const body = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

const title = `${site.name}: ${site.tagline}`;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s · ${site.shortName} Coffee Roasters`,
  },
  description: site.description,
  keywords: [...site.keywords, site.name, `coffee ${site.address.area}`, `coffee ${site.address.city}`],
  openGraph: {
    type: 'website',
    locale: 'en_MY',
    url: route(),
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', title, description: site.description },
  robots: { index: true, follow: true },
  alternates: { canonical: route() },
};

export const viewport: Viewport = {
  themeColor: '#14110F',
  colorScheme: 'dark',
};

const DAY_CODES = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

/** CafeOrCoffeeShop structured data, built from the same data as the pages. */
function schema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: site.name,
    description: site.description,
    url: `${site.url}${route()}`,
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: site.priceRange,
    servesCuisine: 'Coffee',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: `${site.address.area}, ${site.address.city}`,
      addressRegion: site.address.state,
      postalCode: site.address.postcode,
      addressCountry: site.address.countryCode,
    },
    openingHours: hours
      .map((h, i) => (h.open && h.close ? `${DAY_CODES[i]} ${h.open}-${h.close}` : null))
      .filter(Boolean),
    hasMap: mapUrl,
  };
}

export default function EmberLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`tpl-ember em-grain ${display.variable} ${body.variable} ${mono.variable} min-h-dvh`}>
      <CartProvider>
        <Header />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <FloatingCart />
      </CartProvider>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
