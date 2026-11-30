import type { Metadata } from 'next';
import './globals.css';
import { gallery } from '@/templates/registry';
import { TemplateSwitcher } from '@/templates/gallery/TemplateSwitcher';

/**
 * The shell every page shares. It stays neutral: each template's own layout
 * (src/app/<slug>/layout.tsx) brings its fonts, theme, navigation and footer.
 */
export const metadata: Metadata = {
  metadataBase: new URL(gallery.url),
  title: {
    default: gallery.name,
    template: `%s · ${gallery.name}`,
  },
  description: gallery.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        {children}
        <TemplateSwitcher />
      </body>
    </html>
  );
}
