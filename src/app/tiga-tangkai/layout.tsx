import type { Viewport } from 'next';
import { Asap, Vollkorn } from 'next/font/google';
import '@/templates/tiga-tangkai/theme.css';

// Vollkorn is German for wholegrain: a sturdy bread-and-butter book face for the
// headings. Asap, plain and open, carries the text and the figures.
const vollkorn = Vollkorn({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const asap = Asap({ subsets: ['latin'], display: 'swap', variable: '--font-body' });

export const viewport: Viewport = { themeColor: '#0A523C', colorScheme: 'light' };

/** Fonts and theme only. Each language's own layout adds the header and footer. */
export default function TigaTangkaiLayout({ children }: { children: React.ReactNode }) {
  return <div className={`tpl-tiga-tangkai ${vollkorn.variable} ${asap.variable} min-h-dvh`}>{children}</div>;
}
