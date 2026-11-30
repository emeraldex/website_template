import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/templates/sunny-side/theme.css';
import { fullAddress, route, site } from '@/templates/sunny-side/data/site';
import { weekHours } from '@/templates/sunny-side/data/hours';
import { Nav } from '@/templates/sunny-side/components/layout/Nav';
import { Footer } from '@/templates/sunny-side/components/layout/Footer';
import { MotionRoot } from '@/templates/sunny-side/components/ui/motion';

// Fonts land in --font-display / --font-body on the wrapper, so Tailwind's
// `font-serif` (the display face, despite the name) and `font-sans` follow.
// Both are variable fonts shipped in src/templates/sunny-side/fonts (SIL Open
// Font License), so the build never depends on fetching from Google Fonts.
const fredoka = localFont({
  src: '../../templates/sunny-side/fonts/fredoka-latin.woff2',
  weight: '300 700',
  display: 'swap',
  variable: '--font-display',
});

const nunito = localFont({
  src: '../../templates/sunny-side/fonts/nunito-latin.woff2',
  weight: '200 1000',
  display: 'swap',
  variable: '--font-body',
});

const title = `${site.name} · ${site.tagline}`;

export const metadata: Metadata = {
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  keywords: ['brunch', 'pancakes', 'dessert cafe', 'family friendly cafe', 'Muslim-friendly cafe', 'smoothie bowls', site.contact.suburb, site.contact.suburbShort, site.contact.city],
  alternates: { canonical: route() },
  openGraph: {
    type: 'website',
    locale: 'en_MY',
    url: route(),
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: '#FFD23F',
  colorScheme: 'light',
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function cafeSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: site.name,
    description: site.description,
    url: `${site.url}${route()}`,
    telephone: site.contact.phone.display,
    priceRange: site.priceRange,
    servesCuisine: ['Brunch', 'Desserts', 'Coffee'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.street,
      addressLocality: site.contact.suburb,
      addressRegion: site.contact.region,
      postalCode: site.contact.postcode,
      addressCountry: site.contact.country,
    },
    openingHoursSpecification: weekHours
      .map((d, i) => ({ ...d, dayOfWeek: days[i] }))
      .filter((d) => d.open && d.close)
      .map((d) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: d.dayOfWeek, opens: d.open, closes: d.close })),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  };
}

export default function SunnySideLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`tpl-sunny-side ${fredoka.variable} ${nunito.variable} min-h-dvh`}>
      <MotionRoot>
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </MotionRoot>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeSchema()).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
