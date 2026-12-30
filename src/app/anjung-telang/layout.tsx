import type { Viewport } from 'next';
import { Gantari, Kufam } from 'next/font/google';
import '@/templates/anjung-telang/theme.css';

// Kufam's letters are cut from early Kufic inscriptions, so headings look
// carved like the panels of the house. Gantari carries the reading text.
const kufam = Kufam({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const gantari = Gantari({ subsets: ['latin'], display: 'swap', variable: '--font-body' });

export const viewport: Viewport = { themeColor: '#232A6B', colorScheme: 'light' };

/** Fonts and theme only. Each language's own layout adds the header and footer. */
export default function AnjungTelangLayout({ children }: { children: React.ReactNode }) {
  return <div className={`tpl-anjung-telang ${kufam.variable} ${gantari.variable} min-h-dvh`}>{children}</div>;
}
