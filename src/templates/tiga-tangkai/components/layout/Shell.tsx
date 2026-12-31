import { Footer } from '@/templates/tiga-tangkai/components/layout/Footer';
import { Header } from '@/templates/tiga-tangkai/components/layout/Header';
import { common } from '@/templates/tiga-tangkai/data/copy';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';
import { companySchema, JsonLd } from '@/templates/tiga-tangkai/lib/schema';

/** Header, footer and page language. Each language's layout.tsx renders one of these. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div lang={lang}>
      <a href="#main" className="tt-btn sr-only focus:not-sr-only focus:!fixed focus:left-4 focus:top-4 focus:z-[90]">
        {common.skip[lang]}
      </a>
      <Header lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} />
      <JsonLd data={companySchema(lang)} />
    </div>
  );
}
