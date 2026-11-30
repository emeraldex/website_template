import { Fraunces, Inter } from 'next/font/google';

const display = Fraunces({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const body = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-body' });

/** The template picker's own look: neutral, so each template's preview stands out. */
export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${body.variable} min-h-dvh bg-stone-50 font-sans text-stone-900`}>
      {children}
    </div>
  );
}
