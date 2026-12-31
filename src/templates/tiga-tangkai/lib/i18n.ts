/** The site is written in two languages. English sits at the root, Malay under /ms. */
export const langs = ['en', 'ms'] as const;
export type Lang = (typeof langs)[number];

/** A line of copy in both languages. Every visible string on the site is one of these. */
export type Bi = Readonly<Record<Lang, string>>;

/** Short for writing a line in English, then Malay. */
export const b = (en: string, ms: string): Bi => ({ en, ms });

export const langNames: Record<Lang, string> = { en: 'English', ms: 'Bahasa Melayu' };

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'ms' : 'en');
